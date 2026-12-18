from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import ArtistsSerializer
from .models import Artists


# Create multiple artists
@api_view(['POST'])
def create_artists(request):
    ser_res = ArtistsSerializer(data=request.data, many=True)

    if ser_res.is_valid():
        ser_res.save()
        return Response(ser_res.data)
    return Response(ser_res.errors)


# Get all artists
@api_view(['GET'])
def get_artists(request):
    res = Artists.objects.all()
    final_res = ArtistsSerializer(res, many=True)
    return Response(final_res.data)
