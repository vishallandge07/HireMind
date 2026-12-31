from rest_framework import serializers
from .models import InterviewQuestions

class InterviewQuestionsSerializers(serializers.ModelSerializer):
    class Meta:
        model = InterviewQuestions
        fields = ['id', 'question', 'question_order', 'answers', 'evaluation', 'created_at']
        read_only_fields = ['id', 'question', 'question_order', 'evaluation', 'created_at']
