from decimal import Decimal

from django.core.management.base import BaseCommand

from store.models import Product

PRODUCTS = [
    ("Classic White Sneakers", "Clean everyday sneakers with a cushioned sole.", "79.99", "Shoes", 25),
    ("Trail Running Shoes", "Grippy, lightweight shoes built for rough paths.", "119.00", "Shoes", 18),
    ("Leather Chelsea Boots", "Slip-on boots in soft full-grain leather.", "149.50", "Shoes", 12),
    ("Cotton Crew T-Shirt", "Soft 100% cotton tee in a relaxed fit.", "19.99", "Clothing", 60),
    ("Slim Fit Denim Jeans", "Stretch denim with a modern tapered leg.", "59.90", "Clothing", 40),
    ("Hooded Fleece Jacket", "Warm zip-up fleece for cool evenings.", "89.00", "Clothing", 22),
    ("Canvas Backpack", "20L backpack with a padded laptop sleeve.", "45.00", "Accessories", 30),
    ("Minimal Analog Watch", "Stainless steel case with a leather strap.", "129.00", "Accessories", 15),
    ("Polarized Sunglasses", "UV400 lenses in a lightweight frame.", "34.50", "Accessories", 50),
    ("Wireless Earbuds", "Bluetooth 5 earbuds with a charging case.", "69.99", "Electronics", 35),
    ("Portable Power Bank", "10,000 mAh fast-charging battery pack.", "29.99", "Electronics", 45),
    ("Smart Fitness Band", "Tracks steps, sleep and heart rate.", "49.00", "Electronics", 28),
]


class Command(BaseCommand):
    help = "Fill the database with sample products"

    def handle(self, *args, **options):
        created_count = 0
        for name, description, price, category, stock in PRODUCTS:
            slug = name.lower().replace(" ", "-")
            _, created = Product.objects.get_or_create(
                name=name,
                defaults={
                    "description": description,
                    "price": Decimal(price),
                    "category": category,
                    "stock": stock,
                    "image_url": f"https://picsum.photos/seed/{slug}/600/600",
                },
            )
            if created:
                created_count += 1

        self.stdout.write(self.style.SUCCESS(f"Added {created_count} new products"))
