from decimal import Decimal

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from store.models import CartItem, OrderItem, Product

# Only these old dummy products can be deleted
OLD_NAMES = [
    "Classic White Sneakers", "Trail Running Shoes", "Leather Chelsea Boots",
    "Cotton Crew T-Shirt", "Slim Fit Denim Jeans", "Hooded Fleece Jacket",
    "Canvas Backpack", "Minimal Analog Watch", "Polarized Sunglasses",
    "Wireless Earbuds", "Portable Power Bank", "Smart Fitness Band",
]

# name, file name, price, old price, rating, category, style, stock, description
# The first item here will show first on the website
PRODUCTS = [
    ("T-shirt with Tape Details", "t-shirt-with-tape-details", "120", None, "4.5", "T-shirts", "Casual", 30,
     "A black t-shirt with tape details for everyday wear."),
    ("Skinny Fit Jeans", "skinny-fit-jeans", "240", "260", "3.5", "Jeans", "Casual", 20,
     "Blue jeans with a slim, skinny fit."),
    ("Checkered Shirt", "checkered-shirt", "180", None, "4.5", "Shirts", "Casual", 25,
     "A long-sleeve checkered shirt in red and navy tones."),
    ("Sleeve Striped T-shirt", "sleeve-striped-t-shirt", "130", "160", "4.5", "T-shirts", "Gym", 30,
     "An orange striped t-shirt with black sleeves."),
    ("Vertical Striped Shirt", "vertical-striped-shirt", "212", "232", "5.0", "Shirts", "Formal", 15,
     "A green long-sleeve shirt with vertical stripes."),
    ("Courage Graphic T-shirt", "courage-graphic-t-shirt", "145", None, "4.0", "T-shirts", "Gym", 40,
     "An orange t-shirt with a bold graphic print."),
    ("Loose Fit Bermuda Shorts", "loose-fit-bermuda-shorts", "80", None, "3.0", "Shorts", "Gym", 30,
     "Loose denim shorts with a relaxed feel."),
    ("Faded Skinny Jeans", "faded-skinny-jeans", "210", None, "4.5", "Jeans", "Party", 18,
     "Black skinny jeans with a faded finish."),
    ("Gradient Graphic T-shirt", "gradient-graphic-t-shirt", "145", None, "3.5", "T-shirts", "Party", 25,
     "A white t-shirt with a colourful gradient print."),
    ("Polo with Tipping Details", "polo-with-tipping-details", "180", None, "4.5", "T-shirts", "Formal", 20,
     "A pink polo with contrast tipping on the collar."),
    ("Black Striped T-shirt", "black-striped-t-shirt", "120", "150", "5.0", "T-shirts", "Casual", 35,
     "A white striped t-shirt with black sleeves."),
    ("Polo with Contrast Trims", "polo-with-contrast-trims", "212", "242", "4.0", "T-shirts", "Formal", 22,
     "A blue polo with a white collar and contrast trims."),
    ("One Life Graphic T-shirt", "one-life-graphic-t-shirt", "260", "300", "4.5", "T-shirts", "Casual", 28,
     "This graphic t-shirt which is perfect for any occasion. Crafted from a soft "
     "and breathable fabric, it offers superior comfort and style."),
]


class Command(BaseCommand):
    help = "Replace the dummy products with the clothing catalog (preview by default)"

    def add_arguments(self, parser):
        parser.add_argument("--apply", action="store_true", help="Save the changes")

    def handle(self, *args, **options):
        old = Product.objects.filter(name__in=OLD_NAMES)
        cart_count = CartItem.objects.filter(product__in=old).count()
        order_count = OrderItem.objects.filter(product__in=old).count()

        self.stdout.write(f"Old products to delete: {old.count()}")
        for product in old:
            self.stdout.write(f"  - {product.name}")
        self.stdout.write(f"Cart items using them: {cart_count}")
        self.stdout.write(f"Order items using them: {order_count}")

        self.stdout.write(f"New products to add or update: {len(PRODUCTS)}")
        for item in PRODUCTS:
            self.stdout.write(f"  + {item[0]}  ${item[2]}")

        if cart_count or order_count:
            raise CommandError("Stopped: old products are used in carts or orders.")

        if not options["apply"]:
            self.stdout.write("PREVIEW ONLY. Nothing was changed.")
            return

        # All changes are saved together, or none of them
        with transaction.atomic():
            old.delete()
            # Reversed, because the website shows the newest product first
            for name, slug, price, old_price, rating, category, style, stock, description in reversed(PRODUCTS):
                Product.objects.update_or_create(
                    name=name,
                    defaults={
                        "description": description,
                        "price": Decimal(price),
                        "old_price": Decimal(old_price) if old_price else None,
                        "rating": Decimal(rating),
                        "category": category,
                        "style": style,
                        "stock": stock,
                        "image_url": f"/products/{slug}.png",
                    },
                )

        self.stdout.write(self.style.SUCCESS("Done. Products replaced."))