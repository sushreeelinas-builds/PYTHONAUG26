from django.contrib.auth import authenticate
from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import status
from .serializers import RegisterSerializer, OwnerSerializer, PropertySerializer
from .models import Owner, Property
from django.contrib.auth.models import User
from rest_framework.authtoken.models import Token

# Create your views here.

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):

    ser_res = RegisterSerializer(data=request.data)

    if ser_res.is_valid():

        user = ser_res.save()

        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            'status': True,
            'message': 'Register Success',
            'token': token.key,
            'username': user.username
        }, status=status.HTTP_201_CREATED)

    return Response({
        'status': False,
        'message': 'Register Failed',
        'error': ser_res.errors
    }, status=status.HTTP_400_BAD_REQUEST)



@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({
            'status': False,
            'message': 'Please provide both username and password'
        }, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(
        username=username,
        password=password
    )

    if user is None:
        return Response({
            'status': False,
            'message': 'Invalid username or password'
        }, status=status.HTTP_401_UNAUTHORIZED)

    token, _ = Token.objects.get_or_create(user=user)

    return Response({
        'status': True,
        'message': 'Login Success',
        'token': token.key,
        'username': user.username
    })




@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_owner(request):

    res = OwnerSerializer(data=request.data)

    if res.is_valid():

        res.save()

        return Response({
            'status': True,
            'message': 'Owner created successfully',
            'data': res.data
        }, status=status.HTTP_201_CREATED)

    return Response({
        'status': False,
        'message': 'Owner creation failed',
        'error': res.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_owners(request):

    owners = Owner.objects.all().order_by('-created_at')

    res = OwnerSerializer(owners, many=True)

    return Response({
        'status': True,
        'message': 'Got owners',
        'data': res.data
    })


@api_view(['GET'])
@permission_classes([AllowAny])
def get_owner(request, id):

    try:
        owner = Owner.objects.get(id=id)

        res = OwnerSerializer(owner)

        return Response({
            'status': True,
            'message': 'Got owner',
            'data': res.data
        })

    except Owner.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Owner not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_owner(request, id):

    try:
        owner = Owner.objects.get(id=id)

        res = OwnerSerializer(owner, data=request.data)

        if res.is_valid():

            res.save()

            return Response({
                'status': True,
                'message': 'Owner updated successfully',
                'data': res.data
            })

        return Response({
            'status': False,
            'message': 'Owner update failed',
            'error': res.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    except Owner.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Owner not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_owner(request, id):

    try:
        owner = Owner.objects.get(id=id)

        owner.delete()

        return Response({
            'status': True,
            'message': 'Owner deleted successfully'
        })

    except Owner.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Owner not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_property(request):

    res = PropertySerializer(data=request.data)

    if res.is_valid():

        res.save()

        return Response({
            'status': True,
            'message': 'Property created successfully',
            'data': res.data
        }, status=status.HTTP_201_CREATED)

    return Response({
        'status': False,
        'message': 'Property creation failed',
        'error': res.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_properties(request):

    properties = Property.objects.select_related('owner').all().order_by('-created_at')

    res = PropertySerializer(properties, many=True)

    return Response({
        'status': True,
        'message': 'Got properties',
        'data': res.data
    })


@api_view(['GET'])
@permission_classes([AllowAny])
def get_property(request, id):

    try:
        property = Property.objects.select_related('owner').get(id=id)

        res = PropertySerializer(property)

        return Response({
            'status': True,
            'message': 'Got property',
            'data': res.data
        })

    except Property.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Property not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_property(request, id):

    try:
        property = Property.objects.get(id=id)

        res = PropertySerializer(property, data=request.data)

        if res.is_valid():

            res.save()

            return Response({
                'status': True,
                'message': 'Property updated successfully',
                'data': res.data
            })

        return Response({
            'status': False,
            'message': 'Property update failed',
            'error': res.errors
        }, status=status.HTTP_400_BAD_REQUEST)

    except Property.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Property not found'
        }, status=status.HTTP_404_NOT_FOUND)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_property(request, id):

    try:
        property = Property.objects.get(id=id)

        property.delete()

        return Response({
            'status': True,
            'message': 'Property deleted successfully'
        })

    except Property.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Property not found'
        }, status=status.HTTP_404_NOT_FOUND)



@api_view(['GET'])
@permission_classes([AllowAny])
def get_properties_by_owner(request, owner_id):

    try:
        owner = Owner.objects.get(id=owner_id)

        properties = Property.objects.filter(
            owner_id=owner_id
        ).select_related('owner').order_by('-created_at')

        res = PropertySerializer(properties, many=True)

        return Response({
            'status': True,
            'message': "Got owner's properties",
            'owner': OwnerSerializer(owner).data,
            'data': res.data
        })

    except Owner.DoesNotExist:

        return Response({
            'status': False,
            'message': 'Owner not found'
        }, status=status.HTTP_404_NOT_FOUND)

