from django.contrib import admin
from .models import Resume

@admin.register(Resume)
class display(admin.ModelAdmin):
    list_display = ('id', 'user', 'targeted_role', 'yoe', 'created_at', 'extracted_text')
