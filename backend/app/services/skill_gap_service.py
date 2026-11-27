CAREER_SKILLS = {
    "AI Engineer": [
        "Python",
        "SQL",
        "Data Structures",
        "Algorithms",
        "Machine Learning",
        "Deep Learning",
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "TensorFlow",
        "PyTorch",
        "FastAPI",
        "Git",
        "Docker",
        "Cloud Computing"
    ],

    "Data Scientist": [
        "Python",
        "SQL",
        "Statistics",
        "Machine Learning",
        "Data Analysis",
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "Data Visualization",
        "Deep Learning"
    ],

    "ML Engineer": [
        "Python",
        "SQL",
        "Data Structures",
        "Algorithms",
        "Machine Learning",
        "Deep Learning",
        "PyTorch",
        "TensorFlow",
        "FastAPI",
        "Docker",
        "Git",
        "Cloud Computing",
        "MLOps"
    ],

    "Data Analyst": [
        "SQL",
        "Python",
        "Excel",
        "Statistics",
        "Power BI",
        "Tableau",
        "Data Analysis",
        "Data Visualization",
        "NumPy",
        "Pandas"
    ],

    "Backend Developer": [
        "Python",
        "SQL",
        "Data Structures",
        "Algorithms",
        "FastAPI",
        "Django",
        "REST APIs",
        "Git",
        "Docker",
        "Database Management"
    ]
}


def analyze_skill_gap(resume_skills, target_career):

    required_skills = CAREER_SKILLS.get(target_career)

    if not required_skills:
        return None

    resume_skills_lower = [
        skill.lower().strip()
        for skill in resume_skills
    ]

    matched_skills = []
    missing_skills = []

    for skill in required_skills:

        if skill.lower() in resume_skills_lower:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    total_required = len(required_skills)

    readiness_percentage = round(
        (len(matched_skills) / total_required) * 100
    ) if total_required else 0

    if readiness_percentage >= 80:
        readiness_status = "Career Ready"

    elif readiness_percentage >= 60:
        readiness_status = "Good Progress"

    elif readiness_percentage >= 40:
        readiness_status = "Intermediate"

    else:
        readiness_status = "Beginner"

    return {
        "target_career": target_career,
        "readiness_percentage": readiness_percentage,
        "readiness_status": readiness_status,
        "total_required_skills": total_required,
        "skills_matched": len(matched_skills),
        "skills_missing": len(missing_skills),
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }