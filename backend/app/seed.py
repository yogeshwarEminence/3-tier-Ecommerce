"""Seed the database with initial categories and products.
Run with: python -m app.seed
"""
from decimal import Decimal

from app.db.base import Base
from app.db.session import engine, SessionLocal
from app.models.category import Category
from app.models.product import Product
from app.models import user, cart, wishlist, order  # noqa: F401 ensure models are registered

CATEGORIES = [
    {"name": "Electronics", "slug": "electronics", "description": "Phones, laptops, audio and smart devices."},
    {"name": "Fashion", "slug": "fashion", "description": "Apparel, footwear and accessories."},
    {"name": "Home & Living", "slug": "home-living", "description": "Furniture, decor and kitchenware."},
    {"name": "Sports & Outdoors", "slug": "sports-outdoors", "description": "Gear for fitness and outdoor adventures."},
    {"name": "Books", "slug": "books", "description": "Fiction, non-fiction and technical reading."},
]

PRODUCTS = [
    {"name": "Wireless Noise-Cancelling Headphones", "category": "electronics", "price": "199.99", "stock": 45,
     "sku": "ELEC-001", "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
     "description": "Over-ear wireless headphones with active noise cancellation and 30-hour battery life."},
    {"name": "4K Ultra HD Smart TV 55\"", "category": "electronics", "price": "649.00", "stock": 20,
     "sku": "ELEC-002", "image_url": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800",
     "description": "55-inch 4K smart television with HDR support and built-in streaming apps."},
    {"name": "Mechanical Gaming Keyboard", "category": "electronics", "price": "89.99", "stock": 60,
     "sku": "ELEC-003", "image_url": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
     "description": "RGB backlit mechanical keyboard with hot-swappable switches."},
    {"name": "Smartphone Pro 128GB", "category": "electronics", "price": "899.00", "stock": 30,
     "sku": "ELEC-004", "image_url": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800",
     "description": "Flagship smartphone with triple camera system and all-day battery."},
    {"name": "Portable Bluetooth Speaker", "category": "electronics", "price": "59.99", "stock": 80,
     "sku": "ELEC-005", "image_url": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
     "description": "Waterproof portable speaker with 12-hour playtime and rich bass."},
    {"name": "Men's Classic Denim Jacket", "category": "fashion", "price": "79.50", "stock": 50,
     "sku": "FASH-001", "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
     "description": "Timeless denim jacket crafted from durable cotton twill."},
    {"name": "Women's Running Sneakers", "category": "fashion", "price": "119.00", "stock": 70,
     "sku": "FASH-002", "image_url": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800",
     "description": "Lightweight running sneakers with responsive cushioning."},
    {"name": "Leather Crossbody Bag", "category": "fashion", "price": "145.00", "stock": 35,
     "sku": "FASH-003", "image_url": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
     "description": "Genuine leather crossbody bag with adjustable strap."},
    {"name": "Unisex Wool Beanie", "category": "fashion", "price": "24.99", "stock": 100,
     "sku": "FASH-004", "image_url": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800",
     "description": "Soft wool-blend beanie for cold weather."},
    {"name": "Ergonomic Office Chair", "category": "home-living", "price": "249.00", "stock": 25,
     "sku": "HOME-001", "image_url": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800",
     "description": "Adjustable ergonomic chair with lumbar support and breathable mesh."},
    {"name": "Ceramic Cookware Set (10-Piece)", "category": "home-living", "price": "189.99", "stock": 40,
     "sku": "HOME-002", "image_url": "https://images.unsplash.com/photo-1584990347449-a2d4c2b0d7d5?w=800",
     "description": "Non-stick ceramic cookware set including pots, pans and lids."},
    {"name": "Minimalist Table Lamp", "category": "home-living", "price": "45.00", "stock": 55,
     "sku": "HOME-003", "image_url": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
     "description": "Modern LED table lamp with adjustable brightness."},
    {"name": "Memory Foam Mattress Queen", "category": "home-living", "price": "399.00", "stock": 15,
     "sku": "HOME-004", "image_url": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
     "description": "Queen-size memory foam mattress for pressure-relieving comfort."},
    {"name": "Yoga Mat with Carry Strap", "category": "sports-outdoors", "price": "34.99", "stock": 90,
     "sku": "SPRT-001", "image_url": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800",
     "description": "Non-slip extra-thick yoga mat with carrying strap."},
    {"name": "Insulated Camping Tent (4-Person)", "category": "sports-outdoors", "price": "159.00", "stock": 18,
     "sku": "SPRT-002", "image_url": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800",
     "description": "Weatherproof 4-person tent for camping in all seasons."},
    {"name": "Adjustable Dumbbell Set", "category": "sports-outdoors", "price": "229.00", "stock": 22,
     "sku": "SPRT-003", "image_url": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
     "description": "Space-saving adjustable dumbbells from 5 to 52.5 lbs."},
    {"name": "Stainless Steel Water Bottle", "category": "sports-outdoors", "price": "22.00", "stock": 120,
     "sku": "SPRT-004", "image_url": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
     "description": "Insulated water bottle that keeps drinks cold for 24 hours."},
    {"name": "The Art of Clean Code", "category": "books", "price": "34.99", "stock": 65,
     "sku": "BOOK-001", "image_url": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800",
     "description": "A practical guide to writing maintainable, readable software."},
    {"name": "Modern Web Architecture", "category": "books", "price": "39.99", "stock": 40,
     "sku": "BOOK-002", "image_url": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800",
     "description": "An in-depth look at building scalable full-stack applications."},
    {"name": "Mindful Living: A Journal", "category": "books", "price": "18.50", "stock": 75,
     "sku": "BOOK-003", "image_url": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800",
     "description": "A guided journal for daily mindfulness and reflection."},
]


def slugify(value: str) -> str:
    return value.lower().replace("&", "and").replace("'", "").replace('"', "").replace(",", "").replace(".", "").replace("(", "").replace(")", "").replace("/", "-").replace(" ", "-")


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        category_map = {}
        for cat in CATEGORIES:
            existing = db.query(Category).filter(Category.slug == cat["slug"]).first()
            if not existing:
                existing = Category(**cat)
                db.add(existing)
                db.flush()
            category_map[cat["slug"]] = existing
        db.commit()

        for prod in PRODUCTS:
            existing = db.query(Product).filter(Product.sku == prod["sku"]).first()
            if existing:
                continue
            category = category_map[prod["category"]]
            db.add(
                Product(
                    name=prod["name"],
                    slug=slugify(prod["name"]),
                    description=prod["description"],
                    price=Decimal(prod["price"]),
                    stock=prod["stock"],
                    image_url=prod["image_url"],
                    sku=prod["sku"],
                    category_id=category.id,
                )
            )
        db.commit()
        print(f"Seed complete: {len(CATEGORIES)} categories, {len(PRODUCTS)} products ensured.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
