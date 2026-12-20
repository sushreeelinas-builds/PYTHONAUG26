from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import EmployeeSerializer
from .models import Employee
from rest_framework.pagination import LimitOffsetPagination


# POST API - Create Employee
@api_view(['POST'])
def create_employee(request):

    ser_res = EmployeeSerializer(data=request.data, many=True)

    if ser_res.is_valid():

        ser_res.save()

        return Response({
            'status': True,
            'message': "Employee added successfully",
            'data': ser_res.data
        })

    return Response({
        'status': False,
        'message': "Employee creation failed",
        'errors': ser_res.errors
    })



@api_view(['GET'])
def get_employee(request):

    emp = Employee.objects.all()
    
    search = request.query_params.get("search")
    
    if search:
         emp = emp.filter(name__icontains = search) | emp.filter(city__icontains = search)
         
         
    gender = request.query_params.get("gender")
   
    if gender:
        emp =emp.filter(gender__iexact = gender)
        
    paginator = LimitOffsetPagination()
    paginator.default_limit = 10
    paginator.max_limit = 100

    employee_paginate = paginator.paginate_queryset(emp, request)

    serializer = EmployeeSerializer(employee_paginate, many=True)

    return paginator.get_paginated_response(serializer.data)
         
         
         

    ser_res = EmployeeSerializer(emp, many=True)
    
    if ser_res.data:

        return Response({
            'status': True,
            'message': "Employee data fetched successfully",
            'data': ser_res.data
        })

    return Response({
        'status': False,
        'message': "No employee records found",
        'data': []
    })