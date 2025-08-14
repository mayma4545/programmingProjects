from django.urls import path
from . import views

urlpatterns = [
    path('', views.Login, name='login'),
    path("success/", views.success, name="success"),
    path("register/", views.register, name="register"),
    path("home/", views.home, name="home"),
    path("profile/", views.profilePage, name="profilePage"),
    path("home/gala", views.galaView, name="galaViews"),
    path("home/kain", views.kainView, name="kainViews"),
    path("home/request", views.requestView, name="requestViews"),
    path("home/success/", views.successMessage, name="sucessPage"),
    path("home/findPartner", views.findPartner, name="findPartnerPage")
]
