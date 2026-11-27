from fastapi import APIRouter, UploadFile, File, HTTPException

from app.services.resume_service import analyze_resume


router = APIRouter(
    prefix="/api/resume",
    tags=["Resume Analyzer"]
)


@router.post("/analyze")
async def analyze_uploaded_resume(file: UploadFile = File(...)):

    # Validate file type
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported."
        )

    try:
        file_bytes = await file.read()

        if not file_bytes:
            raise HTTPException(
                status_code=400,
                detail="Uploaded file is empty."
            )

        result = analyze_resume(file_bytes)

        return {
            "filename": file.filename,
            "message": "Resume analyzed successfully!",
            "data": result
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Resume analysis failed: {str(e)}"
        )