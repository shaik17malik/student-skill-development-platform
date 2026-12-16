"""Pydantic schemas for Skill Assessments."""
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, model_validator


class QuestionAnswerItem(BaseModel):
    """Student answer for a single question."""
    question_index: int = Field(..., ge=0)
    selected_option: int = Field(default=-1, ge=-1)
    selected_option_index: int | None = Field(default=None, ge=-1)

    @model_validator(mode="after")
    def sync_option_fields(self):
        if self.selected_option == -1 and self.selected_option_index is not None:
            self.selected_option = self.selected_option_index
        return self


class AssessmentSubmissionRequest(BaseModel):
    """Payload for submitting an assessment attempt."""
    model_config = ConfigDict(str_strip_whitespace=True)

    answers: list[QuestionAnswerItem] = Field(..., min_length=1)
    idempotency_key: str | None = None
    tab_switch_count: int = Field(default=0, ge=0, le=100)


class AssessmentCreateRequest(BaseModel):
    """Payload for authoring an assessment (Faculty/Admin)."""
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(..., min_length=5, max_length=150)
    description: str = Field(..., min_length=10)
    category_slug: str = "all"
    estimated_minutes: int = Field(20, ge=5, le=120)
    passing_score: int = Field(60, ge=0, le=100)
    questions: list[dict] = Field(..., min_length=1)
