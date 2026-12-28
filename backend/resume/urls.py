
from django.urls import path
from .views import ResumeUploadView, ResumeAnalyzeView

urlpatterns = [
    path('upload/', ResumeUploadView.as_view(), name='resume-upload'),
    path('analyze/', ResumeAnalyzeView.as_view(), name='resume-analyze'),
]
