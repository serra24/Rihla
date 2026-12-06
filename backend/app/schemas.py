from typing import List, Literal, Optional
from pydantic import BaseModel, Field


class LocalizedTextSchema(BaseModel):
    en: str
    ar: str


class UserOut(BaseModel):
    id: str
    name: str
    email: str
    role: Literal["guest", "host"]
    avatar: str


class RegisterRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: str = Field(min_length=3, max_length=150)
    password: str = Field(min_length=4, max_length=128)
    role: Literal["guest", "host"] = "guest"


class LoginRequest(BaseModel):
    email: str
    password: str
    role: Optional[Literal["guest", "host"]] = None


class AuthResponse(BaseModel):
    token: str
    user: UserOut


class CreateStayRequest(BaseModel):
    category: Literal["desert", "coastal", "mountain", "heritage", "eco", "wellness"]
    title: LocalizedTextSchema
    subtitle: Optional[LocalizedTextSchema] = None
    location: LocalizedTextSchema
    country: LocalizedTextSchema
    pricePerNight: int = Field(ge=20)
    maxGuests: int = Field(ge=1, le=20)
    bedrooms: Optional[int] = None
    beds: Optional[int] = None
    baths: Optional[float] = None
    architecturalStyle: Optional[LocalizedTextSchema] = None


class CreateBookingRequest(BaseModel):
    stayId: str
    checkIn: str
    checkOut: str
    guests: int = Field(ge=1, le=20)
    addOnExperienceIds: List[str] = Field(default_factory=list)
    promoCode: Optional[str] = None
    guestName: Optional[str] = None
    guestEmail: Optional[str] = None
    guestPhone: Optional[str] = None
    specialRequest: Optional[str] = None
    paymentMethod: Literal["card", "apple_pay", "arrival"] = "card"


class UpdateBookingRequest(BaseModel):
    checkIn: str
    checkOut: str
    guests: int = Field(ge=1, le=20)


class CreateReviewRequest(BaseModel):
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=2, max_length=1000)


class CreateMessageRequest(BaseModel):
    text: str = Field(min_length=1, max_length=1000)
    lang: Literal["en", "ar"] = "en"
