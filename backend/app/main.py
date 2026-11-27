from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import resume, job_match, skill_gap

app = FastAPI(
    title="CareerMind AI",
    description="AI-Powered Career Intelligence Platform",
    version="1.0.0"
)

app.include_router(resume.router)
app.include_router(job_match.router)
app.include_router(skill_gap.router)

# Frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "CareerMind AI Backend is running!",
        "status": "success"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CareerMind AI",
        "version": "1.0.0"
    }


@app.get("/api/dashboard")
def dashboard():
    return {
        "resume_score": 78,
        "skills_detected": 24,
        "job_matches": 18,
        "career_readiness": 72,
        "target_career": "AI Engineer"
    }