
import json
from django.conf import settings
from google import genai
from google.genai import types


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
    - Recommend realistic jobs based on the candidate's qualifications.
    - Consider the candidate's education, projects, skills and experience.
    - Give preference to fresher and entry-level opportunities when appropriate.
    - Do not invent work experience or qualifications.
    - Do not repeat resume strengths, weaknesses or skill-gap analysis.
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
