import uuid
from decimal import Decimal
from typing import Optional, List

from pydantic import BaseModel, ConfigDict

from app.schemas.category import CategoryOut


class ProductOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: uuid.UUID
    name: str
    slug: str
    description: str
    price: Decimal
    stock: int
    image_url: str
    sku: str
    category: CategoryOut


class ProductListResponse(BaseModel):
    items: List[ProductOut]
    total: int
    page: int
    page_size: int
    total_pages: int
