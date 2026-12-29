from django.contrib.auth import authenticate
from django.shortcuts import render
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from .serializers import RegisterSerializer, BlogSerializer
from django.contrib.auth.models import User
from .models import Blog



# USER REGISTER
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
            'user_id': user.id,
            'username': user.username
        }, status=status.HTTP_201_CREATED)

    return Response({
        'status': False,
        'errors': ser_res.errors
    }, status=status.HTTP_400_BAD_REQUEST)


# USER LOGIN
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({
            'status': False,
            'message': 'Please provide username and password'
        }, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(username=username, password=password)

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
        'user_id': user.id,
        'username': user.username
    }, status=status.HTTP_200_OK)


# CREATE BLOG
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_blog(request):

    res = BlogSerializer(data=request.data)

    if res.is_valid():
        blog = res.save(user=request.user)

        return Response({
            'status': True,
            'message': 'Blog created successfully',
            'data': BlogSerializer(blog).data
        }, status=status.HTTP_201_CREATED)

    return Response({
        'status': False,
        'message': 'Blog creation failed',
        'error': res.errors
    }, status=status.HTTP_400_BAD_REQUEST)
    
    
@api_view(['GET'])
def get_blogs(request):
    
    # blogs = Blog.objects.all()
    
    blogs = Blog.objects.select_related('user').all().order_by('created_at')
    
    res = BlogSerializer(blogs,many = True)
    
    return Response({
         'status': False,
         'message': 'Got Blog',
         'error': res.data
    })
    
@api_view(['GET'])
def get_blog(request,id):
    
    blog = Blog.objects.get(id=id)
    
    res = BlogSerializer(blog)
    
    return Response({
        'status': True,
        'message': 'Got Blog',
        'error': res.data
    })
    
@api_view(['GET'])
def get_blog_by_user(request,user_id):
    
    blogs = Blog.objects.get.filter(user_id=user_id).order_by('-created_at')
    
    res = BlogSerializer(blogs,many = True)
    return Response({
        'status': True,
                'message': "Got user's blogs",
                'data': res.data
    })
    
