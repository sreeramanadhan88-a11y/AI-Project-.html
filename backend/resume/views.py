
import logging
import pymupdf

from django.shortcuts import get_object_or_404

from rest_framework import generics, serializers, status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response

from .models import Resume
from .serializers import ResumeSerializer
from .gemini_service import analyze_resume


logger = logging.getLogger(__name__)


class ResumeUploadView(generics.CreateAPIView):

    serializer_class = ResumeSerializer
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):

        uploaded_file = serializer.validated_data['file']

        try:
            pdf_bytes = uploaded_file.read()

            pdf_document = pymupdf.open(
                stream=pdf_bytes,
                filetype="pdf"
            )

            extracted_text = "\n".join(
                page.get_text()
                for page in pdf_document
            )

            pdf_document.close()
            uploaded_file.seek(0)

        except (pymupdf.FileDataError, ValueError):
            raise serializers.ValidationError({
                'file': 'Please upload a valid PDF file.'
            })

        serializer.save(
            user=self.request.user,
            extracted_text=extracted_text
        )



class ResumeAnalyzeView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        resume_id = request.data.get('resume_id')

        if not resume_id:
            return Response(
                {'error': 'Resume ID is required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        resume = get_object_or_404(
            Resume,
            id=resume_id,
            user=request.user
        )

        if not resume.extracted_text.strip():
            return Response(
                {
                    'error': (
                        'No selectable text found in this PDF. '
                        'Please upload a text-based PDF.'
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            # Generate AI analysis
            analysis = analyze_resume(resume.extracted_text)

            # Save analysis in database
            resume.analysis = analysis
            resume.save(update_fields=['analysis'])

            return Response({
                'analysis': analysis
            })

        except Exception:
            logger.exception("Gemini resume analysis failed.")

            return Response(
                {
                    'error': (
                        'AI analysis is temporarily unavailable. '
                        'Your resume was uploaded successfully. '
                        'Please try the analysis again later.'
                    )
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )
