from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('blogs/', views.blogListing, name='blogListing'),
    path('blog/<int:blog_id>/', views.blogDetails, name='blogDetails'),
]