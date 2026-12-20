from django.db import models
from django.conf import settings


class Resume(models.Model):

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='resumes')

    extracted_text = models.TextField()

    targeted_role = models.CharField(max_length=100)

    yoe = models.IntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} - {self.targeted_role}"