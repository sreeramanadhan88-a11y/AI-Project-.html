
import logging

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from resume.models import Resume
from .models import JobRecommendation

from .gemini_service import (
    recommend_jobs,
    generate_career_roadmap,
    generate_interview_questions,
    evaluate_interview,
)


logger = logging.getLogger(__name__)


class JobRecommendationView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        resume = Resume.objects.filter(
            user=request.user
        ).order_by('-uploaded_at').first()

        if not resume:
            return Response(
                {'error': 'Please upload your resume first.'},
                status=status.HTTP_404_NOT_FOUND
            )

        if not resume.extracted_text.strip():
            return Response(
                {'error': 'No extracted text found in your resume.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        saved = JobRecommendation.objects.filter(
            user=request.user,
            resume=resume
        ).order_by('-created_at').first()

        if saved:
            return Response({
                'resume_id': resume.id,
                'recommendations': saved.recommendations,
                'cached': True
            })

        return self.generate_and_save(request.user, resume)

    def post(self, request):

        resume = Resume.objects.filter(
            user=request.user
        ).order_by('-uploaded_at').first()

        if not resume:
            return Response(
                {'error': 'Please upload your resume first.'},
                status=status.HTTP_404_NOT_FOUND
            )

        if not resume.extracted_text.strip():
            return Response(
                {'error': 'No extracted text found in your resume.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        return self.generate_and_save(request.user, resume)

    def generate_and_save(self, user, resume):

        try:
            recommendations = recommend_jobs(
                resume.extracted_text
            )

            saved = JobRecommendation.objects.filter(
                user=user,
                resume=resume
            ).order_by('-created_at').first()

            if saved:
                saved.recommendations = recommendations
                saved.save(update_fields=['recommendations'])
            else:
                JobRecommendation.objects.create(
                    user=user,
                    resume=resume,
                    recommendations=recommendations
                )

            return Response({
                'resume_id': resume.id,
                'recommendations': recommendations,
                'cached': False
            })

        except Exception:
            logger.exception("AI job recommendation failed.")

            return Response(
                {
                    'error': (
                        'AI job recommendations are temporarily '
                        'unavailable. Please try again later.'
                    )
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )


class CareerRoadmapView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        job_title = request.data.get('job_title')

        if not job_title:
            return Response(
                {'error': 'Job title is required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        resume = Resume.objects.filter(
            user=request.user
        ).order_by('-uploaded_at').first()

        if not resume or not resume.extracted_text.strip():
            return Response(
                {'error': 'Please upload your resume first.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            roadmap = generate_career_roadmap(
                resume.extracted_text,
                job_title
            )

            return Response(roadmap)

        except Exception:
            logger.exception("Career roadmap generation failed.")

            return Response(
                {'error': 'Career roadmap is temporarily unavailable.'},
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )


class MockInterviewQuestionsView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        job_role = request.data.get('job_role')
        difficulty = request.data.get('difficulty', 'Beginner')
        number_of_questions = request.data.get('number_of_questions', 5)

        if not job_role:
            return Response(
                {'error': 'Please select a job role.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            questions = generate_interview_questions(
                job_role,
                difficulty,
                number_of_questions
            )

            return Response({
                'questions': questions
            })

        except Exception:
            logger.exception("Mock interview question generation failed.")

            return Response(
                {
                    'error': 'Unable to generate interview questions. Please try again.'
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )


class MockInterviewEvaluationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        job_role = request.data.get('job_role')
        difficulty = request.data.get('difficulty', 'Beginner')
        answers = request.data.get('answers')

        if not job_role or not answers:
            return Response(
                {'error': 'Job role and answers are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            result = evaluate_interview(
                job_role,
                difficulty,
                answers
            )

            return Response(result)

        except Exception:
            logger.exception("Mock interview evaluation failed.")

            return Response(
                {
                    'error': 'Unable to evaluate your interview. Please try again.'
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )

        

class DashboardStatsView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        # Get the latest uploaded resume
        resume = Resume.objects.filter(
            user=user
        ).order_by('-uploaded_at').first()

        # Get saved job recommendations
        job_recommendation = JobRecommendation.objects.filter(
            user=user
        ).order_by('-created_at').first()

        job_matches = 0

        if job_recommendation:
            job_matches = len(
                job_recommendation.recommendations
            )

        # Get saved resume analysis
        analysis = resume.analysis if resume and resume.analysis else {}

        resume_score = analysis.get('resume_score')
        skills_identified = len(
            analysis.get('technical_skills', [])
        )

        return Response({
            "resume_uploaded": resume is not None,
            "resume_file": resume.file.name if resume else None,
            "resume_score": resume_score,
            "job_matches": job_matches,
            "skills_identified": skills_identified if analysis else None,
            "interviews": None,
        })
