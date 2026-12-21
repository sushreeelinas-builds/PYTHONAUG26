from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import EmployeeSerializer
from .models import Employee
from rest_framework.pagination import LimitOffsetPagination


# POST API - Create Employee
@api_view(['POST'])
def create_employee(request):

    print("Received Data:", request.data)

    ser_res = EmployeeSerializer(
        data=request.data,
        many=True
    )

    if ser_res.is_valid():

        ser_res.save()

        print("Employee Created Successfully")

        return Response({
            'status': True,
            'message': "Employee added successfully",
            'data': ser_res.data
        }, status=status.HTTP_201_CREATED)

    print("Serializer Errors:", ser_res.errors)

    return Response({
        'status': False,
        'message': "Employee creation failed",
        'errors': ser_res.errors
    }, status=status.HTTP_400_BAD_REQUEST)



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
    
@api_view(['PUT'])
def edit_employee(request,id): 
    
    try:
        emp = Employee.objects.get(id = id)
    
    except Employee.DoesNotExist:
            return Response({
                'status': 'false',
                'message': 'Employee not found'
                
            })
    
    ser_res = EmployeeSerializer(
        emp,
        request.data,
        partial = True
    )
    
    if ser_res.is_valid():
        ser_res.save()
        return Response({
            'status':'True',
            'message':'Employee update',
            'data':ser_res.data
        })
        
    return Response({
         'status':'False',
         'message':'Employee update fail',
         'errors': ser_res.errors
    })

    return Response(id)



@api_view(['DELETE'])
def delete_employee(request,id):
    
     try:
            emp = Employee.objects.get(id = id)
        
     except Employee.DoesNotExist:
                return Response({
                    'status': 'false',
                    'message': 'Employee not found'
                    
                })
                
     emp.delete()
     
     return Response({
         'status': 'True',
          'message': 'Employee delet success'
         
     })
        
    
     return Response(id)