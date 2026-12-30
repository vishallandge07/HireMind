from django.urls import path, include
from .views import ResumeUploadView 


urlpatterns=[
    path('upload-resume/', ResumeUploadView.as_view(), name='upload_resume'),
    path('generate-que/', include('interview.urls')),
]
