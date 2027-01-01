
from django.urls import path
from . import views

urlpatterns = [
    
    path('register/', views.register),
    path('login/', views.login),

    path('owners/create/', views.create_owner),
    path('owners/', views.get_owners),
    path('owners/<int:id>/', views.get_owner),
    path('owners/<int:id>/update/', views.update_owner),
    path('owners/<int:id>/delete/', views.delete_owner),

    path('properties/create/', views.create_property),
    path('properties/', views.get_properties),
    path('properties/<int:id>/', views.get_property),
    path('properties/<int:id>/update/', views.update_property),
    path('properties/<int:id>/delete/', views.delete_property),

    path('properties/owner/<int:owner_id>/',views.get_properties_by_owner),

]
