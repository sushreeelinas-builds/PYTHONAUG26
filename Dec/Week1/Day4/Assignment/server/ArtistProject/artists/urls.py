from django.urls import path, include
from . import views


urlpatterns = [
    path('artists/create', views.create_artists ),
    path('artists/create/get', views.get_artists),
    
]