from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.job_match_service import analyze_job_match


router = APIRouter(
    prefix="/api/job-match",
    tags=["Job Matcher"]
)


class JobMatchRequest(BaseModel):
    job_description: str
    resume_skills: list[str]


@router.post("/analyze")
def match_job(request: JobMatchRequest):

    if not request.job_description.strip():

        raise HTTPException(
            status_code=400,
            detail="Job description cannot be empty."
        )

    if not request.resume_skills:

        raise HTTPException(
            status_code=400,
            detail="Resume skills are required. Analyze your resume first."
        )

    result = analyze_job_match(
        request.job_description,
        request.resume_skills
    )

    return {
        "message": "Job matching completed successfully!",
        "data": result
    }