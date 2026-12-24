from django.urls import path, include
from . import views


urlpatterns = [
    path('artists/create', views.create_artists ),
    path('artists/create/get', views.get_artists),
    path('artists/edit/<int:id>', views.edit_artists),
    path('artists/delete/<int:id>', views.delete_artists),
    
]