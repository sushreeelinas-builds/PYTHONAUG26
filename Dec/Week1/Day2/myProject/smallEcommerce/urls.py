from django.urls import path
from . import views

urlpatterns = [
   path('',views.home),
   path('about/',views.about),
   path('products/',views.products),
   path('product/<int:product_id>/',views.productDetails),
]