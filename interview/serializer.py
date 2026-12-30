from rest_framework import serializers
from .models import InterviewQuestions

class InterviewQuestionsSerializers(serializers.ModelSerializer):
    class Meta:
        model = InterviewQuestions
        fields = ['id', 'question', 'question_order']
        read_only_fields = fields