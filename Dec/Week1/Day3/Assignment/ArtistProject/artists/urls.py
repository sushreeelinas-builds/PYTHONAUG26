from django.urls import path
from . import views

urlpatterns = [
    path('artists/create', views.create_artists),
    path('artists/create/get', views.get_artists),
]