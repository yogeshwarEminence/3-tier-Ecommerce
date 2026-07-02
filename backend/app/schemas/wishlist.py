import uuid

from pydantic import BaseModel, ConfigDict

from app.schemas.product import ProductOut


class WishlistItemCreate(BaseModel):
    product_id: uuid.UUID


class WishlistItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: uuid.UUID
    product: ProductOut
