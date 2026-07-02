import uuid
from decimal import Decimal
from datetime import datetime
from typing import List

from pydantic import BaseModel, ConfigDict, Field

from app.models.order import OrderStatus


class CheckoutRequest(BaseModel):
    shipping_full_name: str = Field(..., min_length=2, max_length=255)
    shipping_address: str = Field(..., min_length=5, max_length=500)
    shipping_phone: str = Field(..., min_length=5, max_length=50)
    payment_method: str = "card"


class OrderItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: uuid.UUID
    product_id: uuid.UUID
    product_name: str
    product_image: str
    unit_price: Decimal
    quantity: int


class OrderOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: uuid.UUID
    order_number: str
    status: OrderStatus
    total_amount: Decimal
    shipping_address: str
    shipping_full_name: str
    shipping_phone: str
    payment_method: str
    created_at: datetime
    items: List[OrderItemOut]
