
import json

from django.conf import settings
from google import genai
from google.genai import types


# --------------------------------------------------
# JOB RECOMMENDATIONS
# --------------------------------------------------

def recommend_jobs(resume_text):

    api_key = settings.GEMINI_API_KEY

    if not api_key:
        raise ValueError("Gemini API key is not configured.")

    if not resume_text or not resume_text.strip():
        raise ValueError("Resume text is empty.")

    client = genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(
            retry_options=types.HttpRetryOptions(
                attempts=5,
                initial_delay=2.0,
                max_delay=30.0,
                http_status_codes=[503, 429, 500, 502, 504],
            )
        )
    )

    prompt = f"""
    You are an experienced IT career advisor and job recommendation expert.

    Analyze the candidate's resume and recommend 5 suitable job roles.

    IMPORTANT:
    - Recommend realistic jobs based on qualifications.
    - Consider education, projects, skills and experience.
    - Prefer fresher and entry-level opportunities when appropriate.
    - Do not invent work experience or qualifications.
    - Recommend job roles, not fake company vacancies.
    - Return only valid JSON.

    Return this JSON structure:

    {{
        "recommendations": [
            {{
                "job_title": "Junior Python Developer",
                "match_percentage": 90,
                "job_level": "Fresher",
                "reason": "Your Python and Django knowledge makes this role suitable.",
                "typical_responsibilities": [
                    "Develop web applications",
                    "Work with backend APIs"
                ]
            }}
        ]
    }}

    RESUME CONTENT:

    {resume_text[:25000]}
    """

    response = client.models.generate_content(
        model="gemini-3.8-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            temperature=0.3,
        ),
    )

    if not response.text:
        raise ValueError("Gemini returned an empty response.")

    try:
        result = json.loads(response.text)
    except json.JSONDecodeError as error:
        raise ValueError("Gemini returned invalid JSON.") from error

    recommendations = result.get("recommendations")

    if not isinstance(recommendations, list) or not recommendations:
        raise ValueError("No job recommendations were generated.")

    for job in recommendations:

        required_fields = [
            "job_title",
            "match_percentage",
            "job_level",
            "reason",
            "typical_responsibilities",
        ]

        if not all(field in job for field in required_fields):
            raise ValueError("Gemini returned incomplete job information.")

        try:
            score = int(job["match_percentage"])
        except (ValueError, TypeError):
            raise ValueError("Invalid job match percentage.")

        job["match_percentage"] = max(0, min(100, score))

    return recommendations


# --------------------------------------------------
# CAREER ROADMAP
# --------------------------------------------------

def generate_career_roadmap(resume_text, job_title):

    if not resume_text or not resume_text.strip():
        raise ValueError("Resume text is empty.")

    if not job_title or not job_title.strip():
        raise ValueError("Job title is required.")

    try:

        if not settings.GEMINI_API_KEY:
            raise ValueError("Gemini API key is unavailable.")

        prompt = f"""
        You are an experienced IT career mentor.

        Based on the candidate's resume and selected job role,
        create a simple career improvement roadmap.

        Return only valid JSON in this format:

        {{
            "skills_to_improve": [
                "Skill 1",
                "Skill 2",
                "Skill 3"
            ],
            "learning_plan": [
                "Step 1",
                "Step 2",
                "Step 3"
            ],
            "project_suggestions": [
                "Project 1",
                "Project 2"
            ]
        }}

        Selected Job: {job_title}

        Candidate Resume:
        {resume_text[:20000]}
        """

        client = genai.Client(
            api_key=settings.GEMINI_API_KEY
        )

        response = client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.3,
            ),
        )

        if not response.text:
            raise ValueError("Empty AI response.")

        result = json.loads(response.text)

        required_fields = [
            "skills_to_improve",
            "learning_plan",
            "project_suggestions",
        ]

        if not all(field in result for field in required_fields):
            raise ValueError("Incomplete roadmap response.")

        result["roadmap_mode"] = "ai"

        return result

    except Exception as error:

        print(f"Gemini roadmap generation failed: {error}")
        print("Using demo career roadmap instead.")

        return generate_demo_roadmap(job_title)


# --------------------------------------------------
# DEMO CAREER ROADMAP
# --------------------------------------------------

def generate_demo_roadmap(job_title):

    role = job_title.lower()

    if "react" in role or "frontend" in role:

        skills = [
            "Advanced React concepts and Hooks",
            "JavaScript ES6+ and asynchronous programming",
            "Frontend testing and performance optimization",
        ]

        projects = [
            "Build a responsive React job portal.",
            "Develop a React dashboard using REST APIs.",
        ]

    elif "python" in role or "backend" in role:

        skills = [
            "Advanced Python programming",
            "Django REST Framework and API development",
            "Database optimization and backend security",
        ]

        projects = [
            "Build a Django REST API application.",
            "Develop a backend system with authentication and database integration.",
        ]

    elif "full stack" in role:

        skills = [
            "Advanced React and frontend development",
            "Django REST API development",
            "Full-stack integration and deployment",
        ]

        projects = [
            "Build a complete job portal using React and Django.",
            "Develop a full-stack project with authentication and CRUD operations.",
        ]

    else:

        skills = [
            "Strengthen programming fundamentals.",
            "Improve problem-solving and technical knowledge.",
            "Learn practical development tools and technologies.",
        ]

        projects = [
            "Build a project related to your selected job role.",
            "Create a portfolio showcasing your technical skills.",
        ]

    return {
        "skills_to_improve": skills,

        "learning_plan": [
            "Week 1: Review the fundamentals and identify knowledge gaps.",
            "Week 2: Learn advanced concepts related to your selected role.",
            "Week 3: Practise by building a practical project.",
            "Week 4: Complete the project and prepare for technical interviews.",
        ],

        "project_suggestions": projects,

        "roadmap_mode": "demo",
    }


# --------------------------------------------------
# MOCK INTERVIEW QUESTIONS
# --------------------------------------------------

def generate_interview_questions(
    job_role,
    difficulty,
    number_of_questions
):

    if not job_role or not job_role.strip():
        raise ValueError("Job role is required.")

    if difficulty not in ["Beginner", "Intermediate", "Advanced"]:
        difficulty = "Beginner"

    try:
        number_of_questions = int(number_of_questions)
    except (ValueError, TypeError):
        number_of_questions = 5

    number_of_questions = max(1, min(10, number_of_questions))

    sample_questions = [
        {
            "question": f"What are the main responsibilities of a {job_role}?",
            "type": "General",
        },
        {
            "question": "Explain the most important technical skills required for this role.",
            "type": "Technical",
        },
        {
            "question": "Describe a technical project you have worked on.",
            "type": "Project",
        },
        {
            "question": "How do you approach solving a technical problem?",
            "type": "Problem Solving",
        },
        {
            "question": "How do you handle errors while developing an application?",
            "type": "Technical",
        },
        {
            "question": "Explain how you learn a new technology.",
            "type": "General",
        },
        {
            "question": "How would you improve the performance of an application?",
            "type": "Technical",
        },
        {
            "question": "Describe a challenge you faced while working on a project.",
            "type": "Behavioural",
        },
        {
            "question": "How do you manage your development tasks and deadlines?",
            "type": "Behavioural",
        },
        {
            "question": "Why are you interested in this job role?",
            "type": "General",
        },
    ]

    try:

        if not settings.GEMINI_API_KEY:
            raise ValueError("Gemini API key is unavailable.")

        client = genai.Client(
            api_key=settings.GEMINI_API_KEY
        )

        prompt = f"""
        You are an experienced technical interviewer.

        Generate {number_of_questions} interview questions.

        Job Role: {job_role}
        Difficulty: {difficulty}

        Requirements:
        - Questions must be relevant to the selected job role.
        - Match the requested difficulty.
        - Include technical and practical questions.
        - Do not include answers.
        - Return only valid JSON.

        Return this structure:

        {{
            "questions": [
                {{
                    "question": "What is the purpose of this technology?",
                    "type": "Technical"
                }}
            ]
        }}
        """

        response = client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.3,
            ),
        )

        if not response.text:
            raise ValueError("Empty interview question response.")

        result = json.loads(response.text)

        questions = result.get("questions")

        if not isinstance(questions, list) or not questions:
            raise ValueError("Invalid interview questions.")

        questions = [
            question
            for question in questions
            if isinstance(question, dict)
            and question.get("question")
        ]

        if not questions:
            raise ValueError("No valid interview questions generated.")

        return questions[:number_of_questions]

    except Exception as error:

        print(f"Gemini question generation failed: {error}")
        print("Using sample interview questions.")

        return sample_questions[:number_of_questions]


# --------------------------------------------------
# MOCK INTERVIEW EVALUATION
# --------------------------------------------------

def evaluate_interview(job_role, difficulty, answers):

    if not answers:
        raise ValueError("Interview answers are required.")

    if not settings.GEMINI_API_KEY:
        print("Gemini API key is unavailable.")
        return generate_demo_evaluation(answers)

    try:

        client = genai.Client(
            api_key=settings.GEMINI_API_KEY
        )

        prompt = f"""
        You are an experienced technical interviewer.

        Evaluate the candidate's mock interview answers.

        Job Role: {job_role}
        Difficulty: {difficulty}

        Candidate Answers:
        {json.dumps(answers, ensure_ascii=False)}

        Evaluate fairly based on correctness, clarity and relevance.

        Return only valid JSON in this format:

        {{
            "overall_score": 75,
            "overall_feedback": "Good understanding of basic concepts.",
            "strengths": [
                "Good technical understanding",
                "Clear explanations"
            ],
            "areas_to_improve": [
                "Improve practical knowledge",
                "Use more examples"
            ],
            "answer_feedback": [
                {{
                    "question": "What is React?",
                    "score": 8,
                    "feedback": "Good explanation with relevant details."
                }}
            ]
        }}

        Rules:
        - overall_score must be between 0 and 100.
        - Individual answer scores must be between 0 and 10.
        - Give constructive feedback.
        - Do not invent information about the candidate.
        """

        response = client.models.generate_content(
            model="gemini-3.8-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.3,
            ),
        )

        if not response.text:
            raise ValueError("Empty interview evaluation response.")

        result = json.loads(response.text)

        if "overall_score" not in result:
            raise ValueError("Invalid interview evaluation.")

        result["overall_score"] = max(
            0,
            min(100, int(result["overall_score"]))
        )

        result["evaluation_mode"] = "ai"

        return result

    except Exception as error:

        print(f"Gemini interview evaluation failed: {error}")
        print("Using sample interview evaluation.")

        return generate_demo_evaluation(answers)


# --------------------------------------------------
# DEMO INTERVIEW EVALUATION
# --------------------------------------------------

def generate_demo_evaluation(answers):

    answer_feedback = []
    total_score = 0

    for item in answers:

        answer = str(item.get("answer", "")).strip()
        question = item.get("question", "Interview question")

        if not answer:

            score = 0
            feedback = "No answer provided. Try answering this question."

        elif len(answer) < 30:

            score = 4
            feedback = (
                "Your answer is brief. Explain the concept "
                "with more details and examples."
            )

        elif len(answer) < 100:

            score = 6
            feedback = (
                "You provided a reasonable answer. "
                "Improve it with more technical details."
            )

        else:

            score = 8
            feedback = (
                "Your answer contains useful details. "
                "Keep improving clarity and accuracy."
            )

        total_score += score

        answer_feedback.append({
            "question": question,
            "score": score,
            "feedback": feedback,
        })

    overall_score = round(
        (total_score / (len(answers) * 10)) * 100
    ) if answers else 0

    return {
        "overall_score": overall_score,
        "overall_feedback": (
            "This is a sample evaluation generated using "
            "basic answer-length checks. It is not an AI assessment."
        ),
        "strengths": [
            "You attempted the interview questions.",
            "You completed the mock interview.",
        ],
        "areas_to_improve": [
            "Provide detailed technical explanations.",
            "Include practical examples in your answers.",
            "Improve the clarity of your responses.",
        ],
        "answer_feedback": answer_feedback,
        "evaluation_mode": "demo",
    }
