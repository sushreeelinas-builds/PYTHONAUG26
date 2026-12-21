from django.db import models

# Create your models here.
class Artist(models.Model):

    artist_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    category = models.CharField(max_length=100)
    is_available = models.BooleanField(default=True)
    hourly_rate = models.DecimalField(max_digits=10, decimal_places=2)
    experience = models.IntegerField()
    rating = models.FloatField(default=0)

    def __str__(self):
        return self.artist_name