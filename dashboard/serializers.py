from rest_framework import serializers
from .models import Resume

class ResumeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resume
        fields = ['id', 'user', 'extracted_text', 'targeted_role', 'yoe', 'created_at']
        read_only_fields = ['id', 'user','extracted_text', 'created_at']