from django.urls import path

from .order_views import OrderView
from .views import CartItemView, CartView, ProductDetailView, ProductListView

urlpatterns = [
    path("products", ProductListView.as_view()),
    path("products/<int:pk>", ProductDetailView.as_view()),
    path("cart", CartView.as_view()),
    path("cart/<int:product_id>", CartItemView.as_view()),
    path("orders", OrderView.as_view()),
]