from django.urls import path, include
from .views import InterviewQuestionsView, AnswerEvaluationView
urlpatterns = [
    path('questions/', InterviewQuestionsView.as_view(), name='generate_questions'),
    path('questions/<int:resume_id>/', InterviewQuestionsView.as_view(), name='get_questions'),
    path('evaluate/<int:resume_id>/', AnswerEvaluationView.as_view()),
]