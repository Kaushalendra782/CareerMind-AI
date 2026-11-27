from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.skill_gap_service import analyze_skill_gap

router = APIRouter(
    prefix="/api/skill-gap",
    tags=["Skill Gap Analyzer"]
)


class SkillGapRequest(BaseModel):
    resume_skills: list[str]
    target_career: str


@router.post("/analyze")
def skill_gap_analysis(request: SkillGapRequest):

    if not request.resume_skills:
        raise HTTPException(
            status_code=400,
            detail="Resume skills are required. Analyze your resume first."
        )

    result = analyze_skill_gap(
        request.resume_skills,
        request.target_career
    )

    if result is None:
        raise HTTPException(
            status_code=400,
            detail="Invalid career target selected."
        )

    return {
        "message": "Skill gap analysis completed successfully!",
        "data": result
    }