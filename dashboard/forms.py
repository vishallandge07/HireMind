from django import forms
from .models import Resume

class ResumeForm(forms.ModelForm):
    pdf = forms.FileField()
    class Meta:
        model = Resume
        fields = ['pdf', 'targeted_role', 'yoe']