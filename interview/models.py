from django.db import models
from dashboard.models import Resume
from django.core.validators import MaxValueValidator, MinValueValidator

class InterviewQuestions(models.Model):

    resume = models.ForeignKey(
        Resume, on_delete=models.CASCADE, related_name='questions'
    )

    question = models.TextField()

    question_order = models.PositiveSmallIntegerField(
        validators=[
            MinValueValidator(1),
            MaxValueValidator(5)
        ]
    )

    answers = models.TextField(blank=True)

    evaluation = models.JSONField(blank=True, null=True)

    created_at = models.DateTimeField(auto_now_add=True)

    
    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["resume", "question_order"],
                name="resume_question"
            )
        ]
