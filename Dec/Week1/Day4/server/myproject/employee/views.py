from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import EmployeeSerializer
from .models import Employee


# POST API - Create Employee
@api_view(['POST'])
def create_employee(request):

    ser_res = EmployeeSerializer(data=request.data, many=True)

    if ser_res.is_valid():

        ser_res.save()

        return Response(
            ser_res.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        ser_res.errors,
        status=status.HTTP_400_BAD_REQUEST
    )

# GET API - Get All Employees
@api_view(['GET'])
def get_employee(request):

    employee = Employee.objects.all()

    serializer = EmployeeSerializer(employee, many=True)

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )