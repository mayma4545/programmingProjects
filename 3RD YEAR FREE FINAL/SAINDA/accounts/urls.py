from django.urls import path
from .views import register, CustomLoginView, home

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', CustomLoginView.as_view(), name='login'),
    path('home/', home, name='home'),
]
