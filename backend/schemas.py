from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class DestinationBase(BaseModel):
    name: str
    country: str
    description: str
    attractions: str
    best_season: str
    latitude: float
    longitude: float
    image_url: Optional[str] = None

class DestinationCreate(DestinationBase):
    pass

class DestinationUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    attractions: Optional[str] = None
    best_season: Optional[str] = None
    image_url: Optional[str] = None

class Destination(DestinationBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class TourBase(BaseModel):
    title: str
    destination_id: int
    description: str
    duration_days: int
    price: float
    difficulty_level: str
    included_activities: str
    max_participants: int

class TourCreate(TourBase):
    pass

class TourUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    duration_days: Optional[int] = None
    price: Optional[float] = None
    difficulty_level: Optional[str] = None
    included_activities: Optional[str] = None
    max_participants: Optional[int] = None

class Tour(TourBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class HotelBase(BaseModel):
    name: str
    destination_id: int
    description: str
    rating: float
    price_per_night: float
    amenities: str
    contact: str

class HotelCreate(HotelBase):
    pass

class HotelUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    rating: Optional[float] = None
    price_per_night: Optional[float] = None
    amenities: Optional[str] = None
    contact: Optional[str] = None

class Hotel(HotelBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class QueryRequest(BaseModel):
    query: str
    language: str = "en"

class QueryResponse(BaseModel):
    query: str
    response: str
    language: str
    sources: List[str]
