"""
URL configuration for hiremind_main project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from accounts import views
from dashboard import views as DashView
from interview import views as InterView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.hero_section, name='hero_section'),
    # path('register/', views.register, name='register_form'),
    path('login/', views.login, name='login_form'),
    #path('dashboard/', DashView.dashboard, name='dashboard'),
    path('interview/', include("interview.urls")),

    path('api/accounts/', include('api.urls'))
]
