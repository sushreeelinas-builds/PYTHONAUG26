from django.contrib.auth.models import User
from django.db import models


# Create your models here.
class UserProfile(models.Model):

    class Gender(models.TextChoices):
        MALE = 'male', 'Male'
        FEMALE = 'female', 'Female'
        OTHER = 'other', 'Other'

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    address = models.CharField(max_length=225, null=True, blank=True)

    gender = models.CharField(
        max_length=10,
        choices=Gender.choices,
        null=True,
        blank=True
    )
    
    

    def __str__(self):
        return self.user.username
