
import pymupdf

from rest_framework import generics, serializers
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser

from .models import Resume
from .serializers import ResumeSerializer


class ResumeUploadView(generics.CreateAPIView):

    serializer_class = ResumeSerializer
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):

        uploaded_file = serializer.validated_data['file']

        try:
            pdf_bytes = uploaded_file.read()

            # Open and extract text from the PDF
            pdf_document = pymupdf.open(
                stream=pdf_bytes,
                filetype="pdf"
            )

            extracted_text = "\n".join(
                page.get_text()
                for page in pdf_document
            )

            pdf_document.close()

            # Reset file position before saving
            uploaded_file.seek(0)

            serializer.save(
                user=self.request.user,
                extracted_text=extracted_text
            )

        except (pymupdf.FileDataError, ValueError):
            raise serializers.ValidationError({
                'file': 'Please upload a valid PDF file.'
            })
