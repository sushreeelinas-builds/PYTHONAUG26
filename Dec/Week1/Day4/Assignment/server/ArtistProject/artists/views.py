from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import ArtistSerializer
from .models import Artist
from rest_framework.pagination import PageNumberPagination


# Create your views here.
@api_view(['POST'])
def create_artists(request):
    ser = ArtistSerializer(data=request.data, many=True)

    if ser.is_valid():
        ser.save()

        return Response({
            'status': True,
            'message': "Artist Added successfully",
            'data': ser.data
        })

    return Response({
        'status': False,
        'message': "Artist not added",
        'error': ser.errors
    })

@api_view(['GET'])
def get_artists(request):
    res = Artist.objects.all()

    search = request.query_params.get("search")

    if search:
        res = (
            res.filter(artist_name__icontains=search) |
            res.filter(email__icontains=search) |
            res.filter(category__icontains=search)
        )

    category = request.query_params.get("category")
    if category:
        res = res.filter(category__iexact=category)

    is_available = request.query_params.get("is_available")
    if is_available is not None:

        if is_available.lower() == "true":
            res = res.filter(is_available=True)

        elif is_available.lower() == "false":
            res = res.filter(is_available=False)

        else:
            return Response({
                'status': False,
                'message': "Enter true or false for availability"
            })

    min_rate = request.query_params.get("min_rate")

    if min_rate:
        res = res.filter(hourly_rate__gte=min_rate)
    max_rate = request.query_params.get("max_rate")

    if max_rate:
        res = res.filter(hourly_rate__lte=max_rate)

    ordering = request.query_params.get("ordering")

    if ordering:
        allowed_fields = [
            'artist_name',
            'hourly_rate',
            'experience',
            'rating'
        ]
        field = ordering.lstrip('-')

        if field in allowed_fields:
            res = res.order_by(ordering)

    paginator = PageNumberPagination()

    paginator.page_size = 10
    paginator.page_size_query_param = 'page_size'
    paginator.max_page_size = 100

    result_page = paginator.paginate_queryset(res, request)
    serializer = ArtistSerializer(result_page, many=True)
    return paginator.get_paginated_response(serializer.data)
