from decimal import Decimal

from django.db import transaction
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Cart, Order, OrderItem, Product
from .serializers import OrderSerializer


class OrderView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Order history: only the logged-in user's orders, newest first."""
        orders = Order.objects.filter(user=request.user).prefetch_related(
            "items__product"
        )
        return Response(OrderSerializer(orders, many=True).data)

    def post(self, request):
        """Checkout: turn the user's cart into an order."""
        with transaction.atomic():
            cart = Cart.objects.filter(user=request.user).first()
            cart_items = list(cart.items.all()) if cart else []

            if not cart_items:
                return Response(
                    {"detail": "Your cart is empty."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            # Lock the product rows (sorted by id so two checkouts
            # always lock in the same order and can't deadlock).
            product_ids = sorted(item.product_id for item in cart_items)
            products = {
                p.id: p
                for p in Product.objects.select_for_update()
                .filter(id__in=product_ids)
                .order_by("id")
            }

            # Verify stock for EVERY item before writing anything.
            problems = []
            for item in cart_items:
                product = products[item.product_id]
                if item.quantity > product.stock:
                    problems.append(
                        f"'{product.name}': only {product.stock} in stock, "
                        f"you have {item.quantity} in your cart."
                    )
            if problems:
                return Response(
                    {"detail": "Insufficient stock.", "items": problems},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            # Compute the total from the current (locked) prices.
            total = sum(
                (products[i.product_id].price * i.quantity for i in cart_items),
                Decimal("0"),
            )

            order = Order.objects.create(user=request.user, total_price=total)

            for item in cart_items:
                product = products[item.product_id]
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=item.quantity,
                    price=product.price,  # snapshot at purchase time
                )
                product.stock -= item.quantity
                product.save(update_fields=["stock"])

            cart.items.all().delete()

        order = Order.objects.prefetch_related("items__product").get(pk=order.pk)
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)