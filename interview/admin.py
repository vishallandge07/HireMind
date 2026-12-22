from django.contrib import admin
from .models import InterviewQuestions

@admin.register(InterviewQuestions)
class InterviewQue(admin.ModelAdmin):
    list_display = ('id', 'question', 'question_order', 'answers' , 'evaluation')
    list_filter = ['created_at']