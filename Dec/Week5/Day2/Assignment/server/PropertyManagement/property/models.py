from django.db import models

# Create your models here.
class Owner(models.Model):

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    address = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


    def __str__(self):
        return self.name
    
class Property(models.Model):

    owner = models.ForeignKey(
        Owner,
        on_delete=models.CASCADE,
        related_name="properties"
    )

    property_name = models.CharField(max_length=225)
    property_type = models.CharField(max_length=100)
    location = models.CharField(max_length=225)
    price = models.DecimalField(max_digits=12, decimal_places=2)
    description = models.TextField()
    # image = models.ImageField(upload_to="property_images/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.property_name