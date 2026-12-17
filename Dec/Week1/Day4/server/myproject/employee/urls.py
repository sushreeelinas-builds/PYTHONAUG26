# from django.urls import path
# from . import views

# urlpatterns = [
#     path('', views.employeeList, name='employeeList'),
#     path('employee/<int:employee_id>/', views.employeeDetails, name='employeeDetails'),
# ]

from django.urls import path, include
from . import views


urlpatterns = [
    path('employee/create', views.create_employee, name='create_employee'),
    
]