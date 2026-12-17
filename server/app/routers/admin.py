"""Admin Portal Management Router."""
from datetime import datetime, timedelta, timezone
from typing import Literal
import io
import re
from fastapi import APIRouter, Depends, Query, status, UploadFile, File
from motor.motor_asyncio import AsyncIOMotorDatabase
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from pymongo import DESCENDING

from app.core.database import get_db
from app.core.deps import require_roles
from app.core.errors import AppException
from app.core.security import hash_password
from app.utils.object_id import validate_object_id
from app.utils.serializers import clean_mongo_doc, format_response

router = APIRouter(prefix="/admin", tags=["Admin Portal"])


class CreateFacultyRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    full_name: str = Field(..., min_length=2)
    email: EmailStr
    department: str = Field(..., min_length=2)
    password: str = Field(..., min_length=8, max_length=72)


class AssignFacultyRequest(BaseModel):
    faculty_id: str
    student_ids: list[str] = Field(..., min_length=1)


class UpdateUserStatusRequest(BaseModel):
    is_active: bool


@router.get("/analytics")
async def get_platform_analytics(
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Platform-wide system metrics for administrative overview."""
    total_students = await db.users.count_documents({"role": "student"})
    total_faculty = await db.users.count_documents({"role": "faculty"})
    published_modules = await db.learning_modules.count_documents({"status": "published"})
    total_assessments = await db.assessment_attempts.count_documents({})
    pending_reviews = await db.activity_submissions.count_documents({"status": {"$in": ["submitted", "under_review"]}})
    active_students = await db.users.count_documents({"role": "student", "is_active": True})

    # Build the most recent four weekly periods from persisted activity records.
    now = datetime.now(timezone.utc)
    weekly_engagement = []
    four_weeks_ago = now - timedelta(days=28)
    for week_index in range(4):
        period_start = four_weeks_ago + timedelta(days=7 * week_index)
        period_end = period_start + timedelta(days=7)
        completions = await db.learning_progress.count_documents({
            "status": "completed",
            "updated_at": {"$gte": period_start, "$lt": period_end},
        })
        submissions = await db.activity_submissions.count_documents({
            "created_at": {"$gte": period_start, "$lt": period_end},
        })
        weekly_engagement.append({
            "week": f"Week {week_index + 1}",
            "completions": completions,
            "submissions": submissions,
        })

    return format_response({
        "total_students": total_students,
        "total_faculty": total_faculty,
        "published_modules": published_modules,
        "total_assessments_taken": total_assessments,
        "pending_reviews": pending_reviews,
        "active_students": active_students,
        "weekly_engagement": weekly_engagement,
    })


@router.get("/users")
async def list_users(
    role: str | None = None,
    search: str | None = None,
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=100),
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Search and filter all registered users with profiles."""
    query = {}
    if role and role != "all":
        query["role"] = role
    if search:
        query["$or"] = [
            {"full_name": {"$regex": search, "$options": "i"}},
            {"email": {"$regex": search, "$options": "i"}},
            {"student_id": {"$regex": search, "$options": "i"}},
        ]

    total = await db.users.count_documents(query)
    skip = (page - 1) * limit
    users = await db.users.find(query).sort("created_at", DESCENDING).skip(skip).limit(limit).to_list(limit)

    result = []
    for u in users:
        item = clean_mongo_doc(u)
        if u.get("role") == "student":
            item["profile"] = clean_mongo_doc(await db.student_profiles.find_one({"user_id": u["_id"]}))
        elif u.get("role") == "faculty":
            item["profile"] = clean_mongo_doc(await db.faculty_profiles.find_one({"user_id": u["_id"]}))
        result.append(item)

    return format_response(result, meta={"total": total, "page": page, "limit": limit})


@router.post("/faculty", status_code=status.HTTP_201_CREATED)
async def create_faculty_member(
    payload: CreateFacultyRequest,
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Create a new faculty account."""
    existing = await db.users.find_one({"email": payload.email.lower()})
    if existing:
        raise AppException(409, "EMAIL_EXISTS", f"User with email '{payload.email}' already exists.")

    hashed = await hash_password(payload.password)
    now = datetime.now(timezone.utc)

    user_doc = {
        "email": payload.email.lower(),
        "password_hash": hashed,
        "full_name": payload.full_name,
        "role": "faculty",
        "is_active": True,
        "created_at": now,
        "updated_at": now,
    }
    res = await db.users.insert_one(user_doc)
    user_doc["_id"] = res.inserted_id

    await db.faculty_profiles.insert_one({
        "user_id": res.inserted_id,
        "department": payload.department,
        "title": "Faculty Mentor",
        "created_at": now,
        "updated_at": now,
    })

    await db.audit_logs.insert_one({
        "user_id": current_user["_id"],
        "action": "FACULTY_CREATED",
        "details": {"faculty_email": payload.email},
        "created_at": now,
    })

    return format_response(user_doc)


@router.patch("/users/{user_id}/status")
async def update_user_status(
    user_id: str,
    payload: UpdateUserStatusRequest,
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Activate or deactivate a user account."""
    u_id = validate_object_id(user_id, "user_id")
    if str(u_id) == str(current_user["_id"]):
        raise AppException(400, "CANNOT_DEACTIVATE_SELF", "You cannot modify your own administrative status.")

    now = datetime.now(timezone.utc)
    res = await db.users.update_one(
        {"_id": u_id},
        {"$set": {"is_active": payload.is_active, "updated_at": now}},
    )
    if res.matched_count == 0:
        raise AppException(404, "USER_NOT_FOUND", "User not found.")

    await db.audit_logs.insert_one({
        "user_id": current_user["_id"],
        "action": "USER_STATUS_UPDATED",
        "details": {"target_user_id": user_id, "is_active": payload.is_active},
        "created_at": now,
    })

    return format_response({"message": f"User status set to {'Active' if payload.is_active else 'Deactivated'}."})


@router.post("/assignments")
async def assign_faculty_to_students(
    payload: AssignFacultyRequest,
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Assign a faculty member to one or more students."""
    fac_id = validate_object_id(payload.faculty_id, "faculty_id")
    faculty = await db.users.find_one({"_id": fac_id, "role": "faculty"})
    if not faculty:
        raise AppException(404, "FACULTY_NOT_FOUND", "Faculty member not found.")

    now = datetime.now(timezone.utc)
    assigned_count = 0

    for st_id_str in payload.student_ids:
        st_id = validate_object_id(st_id_str, "student_id")
        await db.faculty_assignments.update_one(
            {"student_id": st_id},
            {"$set": {"faculty_id": fac_id, "assigned_at": now}},
            upsert=True,
        )
        assigned_count += 1

    await db.audit_logs.insert_one({
        "user_id": current_user["_id"],
        "action": "FACULTY_STUDENTS_ASSIGNED",
        "details": {"faculty_id": payload.faculty_id, "student_count": assigned_count},
        "created_at": now,
    })

    return format_response({"message": f"Successfully assigned {assigned_count} students to {faculty.get('full_name')}."})


@router.get("/audit-logs")
async def get_audit_logs(
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """View recent administrative and security audit events."""
    logs = await db.audit_logs.find().sort("created_at", DESCENDING).limit(50).to_list(50)
    return format_response(logs)


class AssessmentAdminRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    title: str = Field(..., min_length=5, max_length=150)
    description: str = Field(..., min_length=10, max_length=2000)
    category_slug: str = Field(default="general", min_length=2, max_length=80)
    difficulty: Literal["easy", "medium", "hard"] = "medium"
    estimated_minutes: int = Field(default=20, ge=5, le=180)
    passing_score: int = Field(default=60, ge=0, le=100)
    questions: list[dict] = Field(..., min_length=1, max_length=100)
    status: Literal["draft", "published"] = "draft"


def validate_assessment_questions(questions: list[dict]) -> None:
    for index, question in enumerate(questions):
        if not str(question.get("question", "")).strip():
            raise AppException(422, "INVALID_QUESTION", f"Question {index + 1} needs question text.")
        options = question.get("options")
        if not isinstance(options, list) or len(options) < 2:
            raise AppException(422, "INVALID_OPTIONS", f"Question {index + 1} needs at least two options.")
        correct = question.get("correct_index")
        if not isinstance(correct, int) or correct < 0 or correct >= len(options):
            raise AppException(422, "INVALID_CORRECT_OPTION", f"Question {index + 1} has an invalid correct_index.")
        if len(options) != 4 or any(not str(option).strip() for option in options):
            raise AppException(422, "INVALID_OPTIONS", f"Question {index + 1} must have four non-empty options.")
        question["difficulty"] = question.get("difficulty", "medium")
        if question["difficulty"] not in ("easy", "medium", "hard"):
            raise AppException(422, "INVALID_DIFFICULTY", f"Question {index + 1} difficulty must be easy, medium, or hard.")


@router.post("/assessments/import-pdf")
async def import_assessment_pdf(
    file: UploadFile = File(...),
    current_user: dict = Depends(require_roles("admin")),
):
    """Extract multiple-choice questions from a PDF for HOD review before saving."""
    filename = (file.filename or "").lower()
    suffix = filename.rsplit(".", 1)[-1] if "." in filename else ""
    if suffix not in {"pdf", "txt"}:
        raise AppException(400, "UNSUPPORTED_FILE", "Upload a text-based PDF (.pdf) or plain text file (.txt).")
    content = await file.read()
    if len(content) > 15 * 1024 * 1024:
        raise AppException(413, "FILE_TOO_LARGE", "Question paper must be 15 MB or smaller.")
    if suffix == "pdf":
        if not content.startswith(b"%PDF-"):
            raise AppException(400, "INVALID_PDF", "The uploaded file is not a valid PDF.")
        try:
            from pypdf import PdfReader
            reader = PdfReader(io.BytesIO(content))
            if len(reader.pages) > 100:
                raise AppException(400, "PDF_TOO_MANY_PAGES", "PDF must contain no more than 100 pages.")
            raw_text = "\\n".join((page.extract_text() or "") for page in reader.pages)
        except AppException:
            raise
        except Exception:
            raise AppException(422, "PDF_TEXT_EXTRACTION_FAILED", "Could not read this PDF. Use a text-based PDF rather than a scanned image.")
    else:
        try:
            raw_text = content.decode("utf-8-sig")
        except UnicodeDecodeError:
            raise AppException(422, "TEXT_ENCODING_UNSUPPORTED", "Please save the question paper as a UTF-8 .txt file.")
    if not raw_text.strip():
        message = "No selectable text was found in this PDF. Upload a text-based PDF or a .txt file. Scanned/image-only PDFs require OCR and are not supported yet." if suffix == "pdf" else "The text file is empty."
        raise AppException(422, "NO_EXTRACTABLE_TEXT", message)

    lines = [re.sub(r"\s+", " ", line).strip() for line in raw_text.splitlines()]
    lines = [line for line in lines if line]
    question_start = re.compile(r"^(?:Q(?:uestion)?\s*)?(\d{1,3})\s*[\).:\-]\s*(.+)$", re.I)
    option_start = re.compile(r"^\s*(?:\(([A-D])\)|([A-D])[\).:\-])\s*(.+)$", re.I)
    answer_start = re.compile(r"^(?:answer\s*key|answers|answer)\s*[:\-]?\s*$", re.I)
    answer_item = re.compile(r"(\d{1,3})\s*[\).:\-]?\s*([A-D])\b", re.I)
    blocks = []
    current = None
    answer_mode = False
    answer_map = {}
    for line in lines:
        if answer_start.match(line):
            answer_mode = True
            if current:
                blocks.append(current)
                current = None
            continue
        if answer_mode:
            for number, letter in answer_item.findall(line):
                answer_map[int(number)] = ord(letter.upper()) - ord("A")
            continue
        qmatch = question_start.match(line)
        omatch = option_start.match(line)
        if qmatch:
            if current:
                blocks.append(current)
            current = {"number": int(qmatch.group(1)), "question": qmatch.group(2), "options": []}
        elif current and omatch:
            current["options"].append(omatch.group(3).strip())
        elif current and len(current["options"]) < 4:
            current["question"] += " " + line
        elif current and current["options"]:
            # Ignore trailing page headers/footers after all options have been read.
            continue
    if current:
        blocks.append(current)

    questions = []
    for block in blocks:
        options = block["options"][:4]
        if block["question"].strip() and len(options) == 4:
            correct_index = answer_map.get(block["number"], -1)
            if correct_index > 3:
                correct_index = -1
            questions.append({
                "question": block["question"].strip(),
                "options": options,
                "correct_index": correct_index,
                "explanation": "",
                "hint": "",
                "solution_steps": "",
                "difficulty": "medium",
                "answer_needs_review": block["number"] not in answer_map,
            })
    if not questions:
        raise AppException(422, "NO_MCQ_QUESTIONS_FOUND", "No multiple-choice questions with four A–D options were detected. Format the PDF with numbered questions and options A), B), C), D).")
    return format_response({
        "filename": file.filename,
        "questions": questions,
        "question_count": len(questions),
        "answer_key_found": bool(answer_map),
        "raw_text_preview": raw_text[:12000],
    })


@router.get("/assessments")
async def admin_list_assessments(
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """List all assessments, including drafts, for administration."""
    items = await db.assessments.find({"is_personalized": {"$ne": True}}).sort("updated_at", DESCENDING).to_list(200)
    return format_response([clean_mongo_doc(item) for item in items])


@router.post("/assessments", status_code=status.HTTP_201_CREATED)
async def admin_create_assessment(
    payload: AssessmentAdminRequest,
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Create a draft or published assessment."""
    validate_assessment_questions(payload.questions)
    now = datetime.now(timezone.utc)
    doc = {
        "title": payload.title,
        "description": payload.description,
        "category_slug": payload.category_slug,
        "difficulty": payload.difficulty,
        "estimated_minutes": payload.estimated_minutes,
        "duration_minutes": payload.estimated_minutes,
        "passing_score": payload.passing_score,
        "questions": payload.questions,
        "type": "practice",
        "is_initial": False,
        "is_personalized": False,
        "status": payload.status,
        "review_status": "verified",
        "created_by": current_user["_id"],
        "created_at": now,
        "updated_at": now,
    }
    result = await db.assessments.insert_one(doc)
    doc["_id"] = result.inserted_id
    await db.audit_logs.insert_one({"user_id": current_user["_id"], "action": "ASSESSMENT_CREATED", "details": {"assessment_id": str(result.inserted_id), "title": payload.title}, "created_at": now})
    return format_response(clean_mongo_doc(doc))


@router.put("/assessments/{assessment_id}")
async def admin_update_assessment(
    assessment_id: str,
    payload: AssessmentAdminRequest,
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Update assessment content, difficulty, and publication state."""
    validate_assessment_questions(payload.questions)
    asm_id = validate_object_id(assessment_id, "assessment_id")
    existing = await db.assessments.find_one({"_id": asm_id, "is_personalized": {"$ne": True}})
    if not existing:
        raise AppException(404, "ASSESSMENT_NOT_FOUND", "Assessment not found.")
    now = datetime.now(timezone.utc)
    update = {
        "title": payload.title,
        "description": payload.description,
        "category_slug": payload.category_slug,
        "difficulty": payload.difficulty,
        "estimated_minutes": payload.estimated_minutes,
        "duration_minutes": payload.estimated_minutes,
        "passing_score": payload.passing_score,
        "questions": payload.questions,
        "status": payload.status,
        "review_status": "verified",
        "updated_at": now,
    }
    await db.assessments.update_one({"_id": asm_id}, {"$set": update})
    await db.audit_logs.insert_one({"user_id": current_user["_id"], "action": "ASSESSMENT_UPDATED", "details": {"assessment_id": assessment_id, "title": payload.title}, "created_at": now})
    return format_response(clean_mongo_doc(await db.assessments.find_one({"_id": asm_id})))


@router.delete("/assessments/{assessment_id}")
async def admin_delete_assessment(
    assessment_id: str,
    current_user: dict = Depends(require_roles("admin")),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Delete an assessment only when it has no student attempts."""
    asm_id = validate_object_id(assessment_id, "assessment_id")
    existing = await db.assessments.find_one({"_id": asm_id, "is_personalized": {"$ne": True}})
    if not existing:
        raise AppException(404, "ASSESSMENT_NOT_FOUND", "Assessment not found.")
    attempts = await db.assessment_attempts.count_documents({"assessment_id": asm_id})
    if attempts:
        raise AppException(409, "ASSESSMENT_HAS_ATTEMPTS", "This assessment has student attempts. Unpublish it instead of deleting it.")
    await db.assessments.delete_one({"_id": asm_id})
    await db.audit_logs.insert_one({"user_id": current_user["_id"], "action": "ASSESSMENT_DELETED", "details": {"assessment_id": assessment_id, "title": existing.get("title")}, "created_at": datetime.now(timezone.utc)})
    return format_response({"message": "Assessment deleted."})
