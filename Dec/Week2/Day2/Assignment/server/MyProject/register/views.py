
from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status
from rest_framework.authtoken.models import Token

from .serializers import RegisterSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):

    ser_res = RegisterSerializer(data=request.data)

    if ser_res.is_valid():

        user = ser_res.save()

        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            'status': True,
            'message': 'Register success',
            'token': token.key,
            'username': user.username
        })

    return Response({
        'status': False,
        'message': 'Registration failed',
        'errors': ser_res.errors
    })
