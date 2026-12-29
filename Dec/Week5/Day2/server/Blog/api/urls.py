from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register),
    path('login/', views.login),
    # path('profile/', views.profile),
    # path('logout/', views.logout),
    # path('user-profile/<int:user_id>/', views.update_user_profile),
    path('Blog/create', views.create_blog),
    path('Blog/get', views.get_blogs),
    path('blogs', views.get_blogs),
    path('blogs/<int:id>/',views.get_blog),
    path('blog/users/<int:user_id>/',views.get_blog_by_user)
]