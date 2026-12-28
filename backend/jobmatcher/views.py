
import logging

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from resume.models import Resume
from .gemini_service import recommend_jobs


logger = logging.getLogger(__name__)


class JobRecommendationView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        # Get the user's latest uploaded resume
        resume = Resume.objects.filter(
            user=request.user
        ).order_by('-uploaded_at').first()

        if not resume:
            return Response(
                {
                    'error': 'Please upload your resume first.'
                },
                status=status.HTTP_404_NOT_FOUND
            )

        # Check extracted resume text
        if not resume.extracted_text.strip():
            return Response(
                {
                    'error': 'No extracted text found in your resume.'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            recommendations = recommend_jobs(
                resume.extracted_text
            )

            return Response({
                'resume_id': resume.id,
                'recommendations': recommendations
            })

        except Exception:
            logger.exception(
                "AI job recommendation failed."
            )

            return Response(
                {
                    'error': (
                        'AI job recommendations are temporarily '
                        'unavailable. Please try again later.'
                    )
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )
