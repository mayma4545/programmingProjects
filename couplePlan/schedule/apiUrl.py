from django.urls import path
from .api import requestPageApi,accept, deleteRequest, searchPartner, findPartner, selectPartner,choosePartner

urlpatterns = [
    path('request/', requestPageApi),
    path('accept/', accept),
    path('delete/', deleteRequest),
    path('searchPartner/', searchPartner),
    path('partner/', findPartner),
    path('selectPartner/', selectPartner),
    path('choosePartner/', choosePartner),

]