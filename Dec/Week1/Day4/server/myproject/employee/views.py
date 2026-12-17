from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import EmployeeSerializer

@api_view(['POST'])
def create_employee(request):
   
    ser_res = EmployeeSerializer(data = request.data)
    
    if ser_res.is_valid():
        ser_res.save()
        return Response(ser_res.data)
    
    return Response(ser_res.error)
