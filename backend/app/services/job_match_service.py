import re


SKILLS_DATABASE = [
    "python",
    "java",
    "c++",
    "javascript",
    "sql",
    "html",
    "css",
    "react",
    "node.js",
    "flask",
    "fastapi",
    "django",
    "machine learning",
    "deep learning",
    "artificial intelligence",
    "data science",
    "pandas",
    "numpy",
    "scikit-learn",
    "tensorflow",
    "pytorch",
    "power bi",
    "tableau",
    "excel",
    "git",
    "github",
    "docker",
    "aws",
    "azure",
    "mongodb",
    "mysql",
    "postgresql",
    "data structures",
    "algorithms",
    "computer vision",
    "nlp",
]


def extract_job_skills(job_description):

    text = job_description.lower()

    detected_skills = []

    for skill in SKILLS_DATABASE:

        pattern = re.escape(skill.lower())

        if re.search(pattern, text):
            detected_skills.append(skill)

    return detected_skills


def analyze_job_match(job_description, resume_skills):

    job_skills = extract_job_skills(job_description)

    resume_skills = [
        skill.lower() for skill in resume_skills
    ]

    matched_skills = []

    missing_skills = []

    for skill in job_skills:

        if skill.lower() in resume_skills:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    total_required = len(job_skills)

    if total_required == 0:

        match_percentage = 0

    else:

        match_percentage = round(
            (len(matched_skills) / total_required) * 100
        )

    if match_percentage >= 80:

        match_status = "Excellent Match"

    elif match_percentage >= 60:

        match_status = "Good Match"

    elif match_percentage >= 40:

        match_status = "Moderate Match"

    else:

        match_status = "Low Match"

    recommendations = []

    for skill in missing_skills:

        recommendations.append(
            f"Learn and practice {skill} to improve your job compatibility."
        )

    if not job_skills:

        recommendations.append(
            "No technical skills were detected in the job description. "
            "Try pasting a more detailed job description."
        )

    return {
        "match_percentage": match_percentage,
        "match_status": match_status,
        "total_required_skills": total_required,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "recommendations": recommendations,
        "analysis_status": "success"
    }