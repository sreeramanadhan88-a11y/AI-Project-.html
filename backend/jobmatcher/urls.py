
from django.urls import path

from .views import (
    JobRecommendationView,
    CareerRoadmapView,
    MockInterviewQuestionsView,
    MockInterviewEvaluationView,
    DashboardStatsView,
)

urlpatterns = [
    path(
        'dashboard/',
        DashboardStatsView.as_view(),
        name='dashboard-stats'
    ),

    path(
        'recommendations/',
        JobRecommendationView.as_view(),
        name='job-recommendations'
    ),

    path(
        'roadmap/',
        CareerRoadmapView.as_view(),
        name='career-roadmap'
    ),

    path(
        'mock-interview/questions/',
        MockInterviewQuestionsView.as_view(),
        name='mock-interview-questions'
    ),

    path(
        'mock-interview/evaluate/',
        MockInterviewEvaluationView.as_view(),
        name='mock-interview-evaluate'
    ),
]
