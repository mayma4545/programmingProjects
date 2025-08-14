from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('sitecreator/', views.sitecreator, name='sitecreator'),
    path('forecasting/', views.forecasting, name='forecasting'),
    path('observation/', views.observation, name='observation'),
    path('engineering/', views.engineering, name='engineering'),
    path('planning/', views.planning, name='planning'),
    path('details/', views.details, name='details'),
    path('otherdetails/', views.otherdetails, name='otherdetails'),
    path('photos/<int:activity_id>/', views.photos, name='photos'),
    path('review/<str:code>/', views.review, name='review'),
    path('search/', views.search_code, name='search_code'),
]