from pydantic import BaseModel, field_validator
from typing import Optional


VALID_FEATURES = {
    "explain_concept",
    "summarize_text",
    "generate_quiz",
    "bullet_points",
    "rewrite_professionally",
    "explain_like_im_5",
    "generate_interview_questions",
    "generate_flashcards",
    "translate_text",
    "create_study_plan",
}


class GenerateRequest(BaseModel):
    feature: str
    text: str
    target_language: Optional[str] = None

    @field_validator("feature")
    @classmethod
    def validate_feature(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("feature cannot be empty")
        if v not in VALID_FEATURES:
            raise ValueError(
                f"Invalid feature '{v}'. Valid features: {sorted(VALID_FEATURES)}"
            )
        return v

    @field_validator("text")
    @classmethod
    def validate_text(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("text cannot be empty")
        if len(v) > 20000:
            raise ValueError("text exceeds maximum allowed length of 20000 characters")
        return v


class GenerateResponse(BaseModel):
    feature: str
    response: str