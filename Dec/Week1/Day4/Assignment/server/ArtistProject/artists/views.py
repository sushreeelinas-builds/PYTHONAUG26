from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import ArtistSerializer
from .models import Artist
from rest_framework.pagination import PageNumberPagination


# POST API - Create Artist
@api_view(['POST'])
def create_artists(request):

    print("Received Data:", request.data)

    ser_res = ArtistSerializer(
        data=request.data,
        many=True
    )

    if ser_res.is_valid():

        ser_res.save()

        print("Artist Created Successfully")

        return Response({
            'status': True,
            'message': "Artist added successfully",
            'data': ser_res.data
        }, status=status.HTTP_201_CREATED)

    print("Serializer Errors:", ser_res.errors)

    return Response({
        'status': False,
        'message': "Artist creation failed",
        'errors': ser_res.errors
    }, status=status.HTTP_400_BAD_REQUEST)


# GET API - Search, Filter, Sorting and Pagination
@api_view(['GET'])
def get_artists(request):

    artist = Artist.objects.all()

    # 1. SEARCH FILTER
    search = request.query_params.get("search")

    if search:
        artist = artist.filter(
            artist_name__icontains=search
        ) | artist.filter(
            email__icontains=search
        ) | artist.filter(
            category__icontains=search
        )

    # 2. CATEGORY FILTER
    category = request.query_params.get("category")

    if category:
        artist = artist.filter(category__iexact=category)

    # 3. AVAILABILITY FILTER
    is_available = request.query_params.get("is_available")

    if is_available is not None:
        if is_available.lower() == "true":
            artist = artist.filter(is_available=True)

        elif is_available.lower() == "false":
            artist = artist.filter(is_available=False)

    # 4. SALARY RANGE FILTER
    min_rate = request.query_params.get("min_rate")

    if min_rate:
        artist = artist.filter(hourly_rate__gte=min_rate)

    max_rate = request.query_params.get("max_rate")

    if max_rate:
        artist = artist.filter(hourly_rate__lte=max_rate)

    # 5. SORTING
    ordering = request.query_params.get("ordering")

    allowed_fields = [
        'artist_name',
        'hourly_rate',
        'experience',
        'rating'
    ]

    if ordering:
        field = ordering.lstrip('-')

        if field in allowed_fields:
            artist = artist.order_by(ordering)

    # 6. PAGINATION
    paginator = PageNumberPagination()

    paginator.page_size = 10
    paginator.page_size_query_param = 'page_size'
    paginator.max_page_size = 100

    artist_paginate = paginator.paginate_queryset(
        artist,
        request
    )

    serializer = ArtistSerializer(
        artist_paginate,
        many=True
    )

    return paginator.get_paginated_response(serializer.data)
