
from django.db import models
from django.contrib.auth.models import User


class JobRecommendation(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='job_recommendations'
    )

    resume = models.ForeignKey(
        'resume.Resume',
        on_delete=models.CASCADE,
        related_name='job_recommendations'
    )

    recommendations = models.JSONField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - Job Recommendations"
