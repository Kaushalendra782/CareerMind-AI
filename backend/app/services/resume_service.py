import pdfplumber
import io
import re


SKILLS_DATABASE = [
    "python", "java", "c++", "javascript", "sql",
    "html", "css", "react", "node.js", "flask",
    "fastapi", "django", "machine learning",
    "deep learning", "artificial intelligence",
    "data science", "pandas", "numpy", "scikit-learn",
    "tensorflow", "pytorch", "power bi", "tableau",
    "excel", "git", "github", "docker", "aws", "azure",
    "mongodb", "mysql", "postgresql", "data structures",
    "algorithms", "computer vision", "nlp"
]


# AI/ML career skills recommended for resumes
AI_SKILLS = [
    "python",
    "sql",
    "machine learning",
    "pandas",
    "numpy",
    "scikit-learn",
    "deep learning",
    "tensorflow",
    "pytorch",
    "data structures",
    "algorithms",
    "git",
    "fastapi",
    "docker"
]


def extract_text_from_pdf(file_bytes):
    text = ""

    pdf_stream = io.BytesIO(file_bytes)

    with pdfplumber.open(pdf_stream) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

    return text


def detect_skills(text):
    text_lower = text.lower()

    detected_skills = []

    for skill in SKILLS_DATABASE:
        if skill.lower() in text_lower:
            detected_skills.append(skill)

    return detected_skills


def calculate_resume_score(text, skills):

    score = 0
    text_lower = text.lower()

    # Resume content
    if len(text) > 500:
        score += 20

    # Skills
    score += min(len(skills) * 5, 30)

    # Education
    if any(word in text_lower for word in [
        "education", "degree", "university", "college"
    ]):
        score += 15

    # Experience
    if any(word in text_lower for word in [
        "experience", "internship", "work experience"
    ]):
        score += 15

    # Projects
    if any(word in text_lower for word in [
        "project", "projects"
    ]):
        score += 10

    # Contact information
    if "@" in text:
        score += 5

    # Resume content length
    if len(text) > 1000:
        score += 5

    return min(score, 100)


def analyze_resume_sections(text):

    text_lower = text.lower()

    sections = {
        "education": [
            "education", "academic background", "qualification"
        ],
        "experience": [
            "experience", "work experience", "internship"
        ],
        "projects": [
            "projects", "project experience", "personal projects"
        ],
        "skills": [
            "skills", "technical skills", "technologies"
        ],
        "certifications": [
            "certifications", "certificates", "courses"
        ],
        "summary": [
            "summary", "objective", "profile", "about me"
        ]
    }

    detected_sections = []
    missing_sections = []

    for section, keywords in sections.items():

        found = any(
            keyword in text_lower
            for keyword in keywords
        )

        if found:
            detected_sections.append(section)
        else:
            missing_sections.append(section)

    return detected_sections, missing_sections


def generate_strengths(text, skills):

    strengths = []
    text_lower = text.lower()

    if len(text) > 1000:
        strengths.append(
            "Resume contains a good amount of information."
        )

    if len(skills) >= 5:
        strengths.append(
            f"Good technical skill coverage with {len(skills)} detected skills."
        )

    if "project" in text_lower:
        strengths.append(
            "Project experience is included in the resume."
        )

    if any(word in text_lower for word in [
        "internship", "work experience", "experience"
    ]):
        strengths.append(
            "Practical experience or internship information is present."
        )

    if "@" in text:
        strengths.append(
            "Contact email appears to be included."
        )

    if not strengths:
        strengths.append(
            "Resume uploaded successfully and text was extracted."
        )

    return strengths


def generate_improvement_suggestions(
    text,
    detected_sections,
    missing_sections,
    skills
):

    suggestions = []
    text_lower = text.lower()

    # Missing sections
    for section in missing_sections:

        suggestions.append({
            "title": f"Add a {section.title()} section",
            "description": (
                f"Your resume may be missing a clearly labeled "
                f"{section} section. Adding it can help recruiters "
                f"understand your profile."
            ),
            "priority": "high"
        })

    # Projects
    if "project" not in text_lower:

        suggestions.append({
            "title": "Add practical projects",
            "description": (
                "Include 2-3 projects. Mention the problem, "
                "technologies used, your contribution, and the result."
            ),
            "priority": "high"
        })

    # Quantified achievements
    numbers = re.findall(r"\d+%|\d+\+|\d+", text)

    if len(numbers) < 3:

        suggestions.append({
            "title": "Add measurable achievements",
            "description": (
                "Use numbers wherever possible, such as accuracy, "
                "time saved, dataset size, performance improvement, "
                "or number of users."
            ),
            "priority": "medium"
        })

    # Skills
    if len(skills) < 8:

        suggestions.append({
            "title": "Expand your technical skills",
            "description": (
                "Add relevant skills that you genuinely know and "
                "have used in projects or coursework."
            ),
            "priority": "medium"
        })

    # Resume length
    if len(text) < 1000:

        suggestions.append({
            "title": "Add more relevant resume content",
            "description": (
                "Your resume contains relatively little text. "
                "Consider adding projects, coursework, technical "
                "skills, internships and achievements."
            ),
            "priority": "medium"
        })

    # Summary
    if not any(word in text_lower for word in [
        "summary", "objective", "profile"
    ]):

        suggestions.append({
            "title": "Add a professional summary",
            "description": (
                "Write a short 2-3 line summary describing your "
                "career goal, strongest skills and relevant experience."
            ),
            "priority": "medium"
        })

    return suggestions


def recommend_skills(detected_skills):

    detected_lower = [
        skill.lower() for skill in detected_skills
    ]

    recommended = []

    for skill in AI_SKILLS:

        if skill.lower() not in detected_lower:

            recommended.append(skill)

    return recommended[:8]


def generate_ats_tips():

    return [
        "Use a simple, clean resume layout.",
        "Avoid excessive graphics, tables and text boxes.",
        "Use standard section headings like Skills, Education and Projects.",
        "Include relevant keywords from the job description.",
        "Use clear bullet points instead of long paragraphs.",
        "Save and submit your resume as a PDF.",
        "Use measurable achievements wherever possible."
    ]


def analyze_resume(file_bytes):

    extracted_text = extract_text_from_pdf(file_bytes)

    skills = detect_skills(extracted_text)

    score = calculate_resume_score(
        extracted_text,
        skills
    )

    detected_sections, missing_sections = (
        analyze_resume_sections(extracted_text)
    )

    strengths = generate_strengths(
        extracted_text,
        skills
    )

    suggestions = generate_improvement_suggestions(
        extracted_text,
        detected_sections,
        missing_sections,
        skills
    )

    recommended_skills = recommend_skills(skills)

    ats_tips = generate_ats_tips()

    return {
        "resume_score": score,
        "skills_detected": skills,
        "total_skills": len(skills),
        "text_length": len(extracted_text),
        "analysis_status": "success",

        "detected_sections": detected_sections,
        "missing_sections": missing_sections,

        "strengths": strengths,
        "improvement_suggestions": suggestions,
        "recommended_skills": recommended_skills,
        "ats_tips": ats_tips
    }