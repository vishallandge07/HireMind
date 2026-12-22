from django.urls import path
from interview import views

app_name = 'interview'


urlpatterns = [
    path('generate/<int:resume_id>/', views.generate_interview, name='generate_interview'),
    path('<int:resume_id>/', views.interview_page, name='interview_page'),
    path('<int:resume_id>/submit/', views.submit_ans, name='submit_ans'),
    path('<int:resume_id>/results/', views.result_page, name='result_page')
]