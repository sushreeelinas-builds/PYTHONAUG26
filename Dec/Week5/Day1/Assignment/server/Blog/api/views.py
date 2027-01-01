from django.shortcuts import render
from django.contrib.auth import authenticate
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from .serializers import RegisterSerializer, BlogSerializer
from .models import UserProfile
from django.contrib.auth.models import User
from .models import Blog

# Create your views here.
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):

    ser_res = RegisterSerializer(data=request.data)

    if ser_res.is_valid():
        user = ser_res.save()
        UserProfile.objects.create(user=user)
        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            'status': True,
            'message': 'Register success',
            'token': token.key,
            "user_id": user.id,
            'username': user.username
        },status=status.HTTP_201_CREATED,)

    return Response(ser_res.errors)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({
            'status': False,
            'message': 'Please provide both username and password'
        })

    user = authenticate(
        username=username,
        password=password
    )

    if user is None:
        return Response({
            'status': False,
            'message': 'Invalid username or password'
        })

    token, _ = Token.objects.get_or_create(user=user)

    return Response({
        'status': True,
        'message': 'Login Success',
        'token': token.key,
        'user_id': user.id,
        'username': user.username
    })
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):

    user = request.user

    profile, created = UserProfile.objects.get_or_create(user=user)

    return Response({
        'status': True,
        'message': 'Profile fetched successfully',
        'user_id': user.id,
        'username': user.username,
        'email': user.email,
        'gender': profile.gender,
        
       
                'phone': profile.phone,
                'address': profile.address,
                'city': profile.city,
                'district': profile.district,
                'state': profile.state,
                'country': profile.country 
    }, status=status.HTTP_200_OK)
    
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):

    request.user.auth_token.delete()

    return Response({
        'status': True,
        'message': 'Logout Success'
    })
    
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_user_profile(request, user_id):

    try:
        user = User.objects.get(id=user_id)
        profile = user.profile

    except User.DoesNotExist:
        return Response({
            'status': False,
            'message': 'User not found'
        })

    except UserProfile.DoesNotExist:
        return Response({
            'status': False,
            'message': 'User Profile not found'
        })

    if request.user.id != user_id:
        return Response({
            'status': False,
            'message': 'Not allowed to edit other user profile'
        })

    address = request.data.get("address")
    gender = request.data.get("gender")
    phone = request.data.get("phone")
    city = request.data.get("city")
    district = request.data.get("district")
    state = request.data.get("state")
    country = request.data.get("country")

    if gender not in UserProfile.Gender.values:
        return Response("Invalid Gender")

    profile.address = address
    profile.gender = gender
    profile.phone = phone
    profile.city = city
    profile.district = district
    profile.state = state
    profile.country = country
    profile.save()

    return Response("Profile updated successfully")

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_blog(request):
    
    res = BlogSerializer(data = request.data)
    
    if res.is_valid():
        res.save(user = request.user)

        return Response({
            'status':True,
            'message':"Blog created successfully"
        }, status=status.HTTP_201_CREATED )    
    
    return Response({
        'status':False,
        'message':"Blog created faild",
        'error': res.errors
    }, status=status.HTTP_400_BAD_REQUEST)     
    
@api_view(['GET'])
def get_blogs(request):

    # blogs = Blog.objects.all().order_by('-created_at')
    blogs = Blog.objects.select_related('user').all().order_by('-created_at')
    
    res =  BlogSerializer(blogs,many = True)
    
    return Response({
        'status':True,
        'message':'Got blogs',
        'data': res.data
    }) 
   