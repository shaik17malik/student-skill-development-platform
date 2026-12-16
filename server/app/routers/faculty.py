"""Faculty Portal Management Router and faculty-owned assessment authoring."""
import base64
import json
import os
import re
from datetime import datetime, timezone
from typing import Literal

from fastapi import APIRouter, Depends, File, Form, Response, UploadFile, status
from pydantic import BaseModel, ConfigDict, Field, ValidationError
from motor.motor_asyncio import AsyncIOMotorDatabase
from app.core.config import get_settings
from app.core.database import get_db
from app.core.deps import require_roles
from app.core.errors import AppException
from app.utils.object_id import validate_object_id
from app.utils.serializers import clean_mongo_doc, format_response

router = APIRouter(prefix="/faculty", tags=["Faculty Management"])


@router.get("/dashboard")
async def get_faculty_dashboard(
    current_user: dict = Depends(require_roles("faculty", "admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Retrieve faculty dashboard overview widgets and assigned student metrics."""
    faculty_id = current_user["_id"]

    # 1. Assigned students
    assignments = await db.faculty_assignments.find({"faculty_id": faculty_id}).to_list(500)
    assigned_student_ids = [a["student_id"] for a in assignments]

    # 2. Pending submissions from assigned students
    pending_count = await db.activity_submissions.count_documents({
        "student_id": {"$in": assigned_student_ids},
        "status": {"$in": ["submitted", "under_review"]},
    })

    # 3. Reviewed submissions
    reviewed_count = await db.activity_submissions.count_documents({
        "student_id": {"$in": assigned_student_ids},
        "status": "reviewed",
    })

    # 4. Average progress of assigned students
    profiles = await db.student_profiles.find(
        {"user_id": {"$in": assigned_student_ids}}
    ).to_list(500)

    avg_skill_score = 0.0
    if profiles:
        total = sum(p.get("overall_skill_score", 0.0) for p in profiles)
        avg_skill_score = round(total / len(profiles), 1)

    # 5. Recent submissions
    recent_submissions = await db.activity_submissions.find(
        {"student_id": {"$in": assigned_student_ids}}
    ).sort("updated_at", -1).limit(5).to_list(5)

    return format_response({
        "assigned_students_count": len(assigned_student_ids),
        "pending_submissions_count": pending_count,
        "reviewed_submissions_count": reviewed_count,
        "average_skill_score": avg_skill_score,
        "recent_submissions": clean_mongo_doc(recent_submissions),
    })


@router.get("/students")
async def get_assigned_students(
    search: str | None = None,
    branch: str | None = None,
    current_user: dict = Depends(require_roles("faculty", "admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """List students assigned to this faculty member with skill profiles."""
    faculty_id = current_user["_id"]
    assignments = await db.faculty_assignments.find({"faculty_id": faculty_id}).to_list(500)
    assigned_student_ids = [a["student_id"] for a in assignments]

    query = {"_id": {"$in": assigned_student_ids}}
    if search:
        query["$or"] = [
            {"full_name": {"$regex": search, "$options": "i"}},
            {"student_id": {"$regex": search, "$options": "i"}},
        ]

    students = await db.users.find(query).to_list(200)

    result = []
    for s in students:
        profile = await db.student_profiles.find_one({"user_id": s["_id"]})
        if branch and profile and profile.get("branch") != branch:
            continue
        item = clean_mongo_doc(s)
        item["profile"] = clean_mongo_doc(profile)
        result.append(item)

    return format_response(result)


@router.get("/students/{student_id}")
async def get_student_detail(
    student_id: str,
    current_user: dict = Depends(require_roles("faculty", "admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """View full profile, assessment attempts, and activity history for an assigned student."""
    st_id = validate_object_id(student_id, "student_id")

    # Verify assignment for faculty
    if current_user.get("role") == "faculty":
        is_assigned = await db.faculty_assignments.find_one({
            "faculty_id": current_user["_id"],
            "student_id": st_id,
        })
        if not is_assigned:
            raise AppException(403, "FORBIDDEN", "You are not assigned to this student.")

    student = await db.users.find_one({"_id": st_id})
    if not student:
        raise AppException(404, "NOT_FOUND", "Student not found.")

    profile = await db.student_profiles.find_one({"user_id": st_id})
    attempts = await db.assessment_attempts.find({"student_id": st_id}).sort("completed_at", -1).to_list(20)
    submissions = await db.activity_submissions.find({"student_id": st_id}).sort("updated_at", -1).to_list(20)

    return format_response({
        "student": clean_mongo_doc(student),
        "profile": clean_mongo_doc(profile),
        "assessment_attempts": clean_mongo_doc(attempts),
        "submissions": clean_mongo_doc(submissions),
    })


@router.get("/reports")
async def get_faculty_cohort_report(
    current_user: dict = Depends(require_roles("faculty", "admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Aggregate cohort analytics for faculty's assigned students."""
    faculty_id = current_user["_id"]
    assignments = await db.faculty_assignments.find({"faculty_id": faculty_id}).to_list(500)
    assigned_student_ids = [a["student_id"] for a in assignments]

    profiles = await db.student_profiles.find({"user_id": {"$in": assigned_student_ids}}).to_list(500)
    
    # Calculate distributions
    score_distribution = [
        {"range": "0-40%", "count": sum(1 for p in profiles if p.get("overall_skill_score", 0) < 40)},
        {"range": "40-60%", "count": sum(1 for p in profiles if 40 <= p.get("overall_skill_score", 0) < 60)},
        {"range": "60-80%", "count": sum(1 for p in profiles if 60 <= p.get("overall_skill_score", 0) < 80)},
        {"range": "80-100%", "count": sum(1 for p in profiles if p.get("overall_skill_score", 0) >= 80)},
    ]

    total_submissions = await db.activity_submissions.count_documents({"student_id": {"$in": assigned_student_ids}})
    reviewed_submissions = await db.activity_submissions.count_documents({
        "student_id": {"$in": assigned_student_ids},
        "status": "reviewed",
    })

    return format_response({
        "cohort_size": len(assigned_student_ids),
        "score_distribution": score_distribution,
        "total_submissions": total_submissions,
        "reviewed_submissions": reviewed_submissions,
        "pending_reviews": total_submissions - reviewed_submissions,
    })



# ── Faculty-authored assessments with PDF/photo source material ───────────────

class FacultyAssessmentRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    title: str = Field(..., min_length=5, max_length=150)
    description: str = Field(..., min_length=10, max_length=2000)
    category_slug: str = Field(default="general", min_length=2, max_length=80)
    difficulty: Literal["easy", "medium", "hard"] = "medium"
    estimated_minutes: int = Field(default=20, ge=5, le=180)
    passing_score: int = Field(default=60, ge=0, le=100)
    questions: list[dict] = Field(..., min_length=1, max_length=100)
    status: Literal["draft", "published"] = "draft"


def _validate_faculty_questions(questions: list[dict]) -> None:
    for index, question in enumerate(questions):
        if not isinstance(question, dict) or not str(question.get("question", "")).strip():
            raise AppException(422, "INVALID_QUESTION", f"Question {index + 1} needs question text.")
        options = question.get("options")
        if not isinstance(options, list) or len(options) != 4 or any(not str(value).strip() for value in options):
            raise AppException(422, "INVALID_OPTIONS", f"Question {index + 1} must have four non-empty options.")
        correct = question.get("correct_index")
        if not isinstance(correct, int) or correct < 0 or correct >= len(options):
            raise AppException(422, "INVALID_CORRECT_OPTION", f"Question {index + 1} has an invalid correct answer.")
        question_difficulty = question.get("difficulty", "medium")
        if question_difficulty not in ("easy", "medium", "hard"):
            raise AppException(422, "INVALID_DIFFICULTY", f"Question {index + 1} difficulty must be easy, medium, or hard.")
        question["difficulty"] = question_difficulty


def _parse_faculty_assessment(payload: FacultyAssessmentRequest) -> dict:
    _validate_faculty_questions(payload.questions)
    return payload.model_dump()


@router.get("/assessments")
async def list_faculty_assessments(
    current_user: dict = Depends(require_roles("faculty")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    items = await db.assessments.find(
        {"created_by": current_user["_id"], "is_personalized": {"$ne": True}}
    ).sort("updated_at", -1).to_list(200)
    return format_response([clean_mongo_doc(item) for item in items])


@router.post("/assessments", status_code=status.HTTP_201_CREATED)
async def create_faculty_assessment(
    title: str = Form(...),
    description: str = Form(...),
    category_slug: str = Form("general"),
    difficulty: str = Form("medium"),
    estimated_minutes: int = Form(20),
    passing_score: int = Form(60),
    status_value: str = Form("draft", alias="status"),
    questions: str = Form(...),
    source_file: UploadFile = File(...),
    current_user: dict = Depends(require_roles("faculty")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    try:
        parsed_questions = json.loads(questions)
        payload = FacultyAssessmentRequest(
            title=title,
            description=description,
            category_slug=category_slug,
            difficulty=difficulty,
            estimated_minutes=estimated_minutes,
            passing_score=passing_score,
            questions=parsed_questions,
            status=status_value,
        )
    except (ValueError, ValidationError) as exc:
        raise AppException(422, "INVALID_ASSESSMENT", "Check the assessment details and question format.") from exc

    assessment_data = _parse_faculty_assessment(payload)
    file_bytes = await source_file.read(get_settings().MAX_UPLOAD_MB * 1024 * 1024 + 1)
    max_bytes = get_settings().MAX_UPLOAD_MB * 1024 * 1024
    if not file_bytes or len(file_bytes) > max_bytes:
        raise AppException(413, "SOURCE_FILE_TOO_LARGE", f"Upload a non-empty PDF or image up to {get_settings().MAX_UPLOAD_MB} MB.")

    signature_types = {
        ".pdf": (b"%PDF", "application/pdf"),
        ".png": (b"\x89PNG\r\n\x1a\n", "image/png"),
        ".jpg": (b"\xff\xd8\xff", "image/jpeg"),
        ".jpeg": (b"\xff\xd8\xff", "image/jpeg"),
        ".webp": (b"RIFF", "image/webp"),
    }
    filename = os.path.basename(source_file.filename or "assessment-source")
    extension = os.path.splitext(filename)[1].lower()
    signature = signature_types.get(extension)
    valid_signature = bool(signature and file_bytes.startswith(signature[0]))
    if extension == ".webp":
        valid_signature = valid_signature and file_bytes[8:12] == b"WEBP"
    if not valid_signature:
        raise AppException(415, "UNSUPPORTED_SOURCE_FILE", "Only valid PDF, JPG, PNG, or WEBP files are accepted.")

    now = datetime.now(timezone.utc)
    assessment_doc = {
        **assessment_data,
        "type": "practice",
        "is_initial": False,
        "is_personalized": False,
        "review_status": "verified",
        "created_by": current_user["_id"],
        "has_source_file": True,
        "source_filename": filename[:180],
        "source_content_type": signature[1],
        "source_file_size": len(file_bytes),
        "created_at": now,
        "updated_at": now,
    }
    inserted = await db.assessments.insert_one(assessment_doc)
    assessment_doc["_id"] = inserted.inserted_id
    await db.assessment_sources.insert_one({
        "assessment_id": inserted.inserted_id,
        "filename": filename[:180],
        "content_type": signature[1],
        "file_base64": base64.b64encode(file_bytes).decode("ascii"),
        "created_by": current_user["_id"],
        "created_at": now,
    })
    await db.audit_logs.insert_one({
        "user_id": current_user["_id"],
        "action": "FACULTY_ASSESSMENT_CREATED",
        "details": {"assessment_id": str(inserted.inserted_id), "title": payload.title, "source_filename": filename[:180]},
        "created_at": now,
    })
    return format_response(clean_mongo_doc(assessment_doc))


@router.put("/assessments/{assessment_id}")
async def update_faculty_assessment(
    assessment_id: str,
    payload: FacultyAssessmentRequest,
    current_user: dict = Depends(require_roles("faculty")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    _parse_faculty_assessment(payload)
    asm_id = validate_object_id(assessment_id, "assessment_id")
    existing = await db.assessments.find_one({
        "_id": asm_id,
        "created_by": current_user["_id"],
        "is_personalized": {"$ne": True},
    })
    if not existing:
        raise AppException(404, "ASSESSMENT_NOT_FOUND", "Assessment not found.")
    update = payload.model_dump()
    update["updated_at"] = datetime.now(timezone.utc)
    await db.assessments.update_one({"_id": asm_id}, {"$set": update})
    await db.audit_logs.insert_one({
        "user_id": current_user["_id"],
        "action": "FACULTY_ASSESSMENT_UPDATED",
        "details": {"assessment_id": assessment_id, "title": payload.title},
        "created_at": datetime.now(timezone.utc),
    })
    return format_response(clean_mongo_doc(await db.assessments.find_one({"_id": asm_id})))


@router.get("/assessments/{assessment_id}/source")
async def download_faculty_assessment_source(
    assessment_id: str,
    current_user: dict = Depends(require_roles("faculty", "admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    asm_id = validate_object_id(assessment_id, "assessment_id")
    query = {"_id": asm_id}
    if current_user.get("role") == "faculty":
        query["created_by"] = current_user["_id"]
    assessment = await db.assessments.find_one(query)
    if not assessment:
        raise AppException(404, "ASSESSMENT_NOT_FOUND", "Assessment not found.")
    source = await db.assessment_sources.find_one({"assessment_id": asm_id})
    if not source:
        raise AppException(404, "SOURCE_FILE_NOT_FOUND", "The original source file is not available.")
    filename = re.sub(r'[\r\n"\\]', "_", source.get("filename", "assessment-source"))
    content = base64.b64decode(source["file_base64"])
    return Response(
        content=content,
        media_type=source.get("content_type", "application/octet-stream"),
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "X-Content-Type-Options": "nosniff",
            "Cache-Control": "private, no-store",
        },
    )
