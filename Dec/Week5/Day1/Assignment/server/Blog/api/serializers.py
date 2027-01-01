from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Blog



class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ['username', 'email', 'password']
        
    def create(self, validate_data):
        
        user = User.objects.create_user(
            username= validate_data['username'],
            email=validate_data['email'],
            password=validate_data['password']
        )
        

        
        return user
    
class UserSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = User
        fields = ['id','username', 'email']



class BlogSerializer(serializers.ModelSerializer):
    
    user = UserSerializer(read_only = True)
    
    class Meta:
          model = Blog
          fields = '__all__'
          read_only_fields = ['created_at','updated_at']