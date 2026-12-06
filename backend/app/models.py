from sqlalchemy import Boolean, Column, Float, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.orm import relationship

from .database import Base


class UserModel(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False, default="guest")  # "guest" | "host"
    avatar = Column(String, nullable=False)

    bookings = relationship("BookingModel", back_populates="user")
    wishlist_items = relationship("WishlistModel", back_populates="user")


class StayModel(Base):
    __tablename__ = "stays"

    id = Column(String, primary_key=True, index=True)
    category = Column(String, nullable=False, index=True)
    title = Column(JSON, nullable=False)  # {"en": ..., "ar": ...}
    subtitle = Column(JSON, nullable=False)
    location = Column(JSON, nullable=False)
    country = Column(JSON, nullable=False)
    price_per_night = Column(Integer, nullable=False)
    rating = Column(Float, nullable=False, default=5.0)
    review_count = Column(Integer, nullable=False, default=0)
    max_guests = Column(Integer, nullable=False, default=2)
    bedrooms = Column(Integer, nullable=False, default=1)
    beds = Column(Integer, nullable=False, default=1)
    baths = Column(Float, nullable=False, default=1.0)
    instant_book = Column(Boolean, nullable=False, default=True)
    superhost = Column(Boolean, nullable=False, default=True)
    available = Column(Boolean, nullable=False, default=True)
    architectural_style = Column(JSON, nullable=False)
    images = Column(JSON, nullable=False)
    amenities = Column(JSON, nullable=False)
    highlights = Column(JSON, nullable=False)
    description = Column(JSON, nullable=False)
    host = Column(JSON, nullable=False)
    coordinates = Column(JSON, nullable=False)


class ExperienceModel(Base):
    __tablename__ = "experiences"

    id = Column(String, primary_key=True, index=True)
    title = Column(JSON, nullable=False)
    category = Column(JSON, nullable=False)
    location = Column(JSON, nullable=False)
    duration = Column(JSON, nullable=False)
    price = Column(Integer, nullable=False)
    rating = Column(Float, nullable=False)
    review_count = Column(Integer, nullable=False)
    image = Column(String, nullable=False)
    description = Column(JSON, nullable=False)
    included = Column(JSON, nullable=False)


class WishlistModel(Base):
    __tablename__ = "wishlists"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    stay_id = Column(String, ForeignKey("stays.id", ondelete="CASCADE"), nullable=False, index=True)

    user = relationship("UserModel", back_populates="wishlist_items")


class BookingModel(Base):
    __tablename__ = "bookings"

    id = Column(String, primary_key=True, index=True)
    code = Column(String, unique=True, nullable=False)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    stay_id = Column(String, ForeignKey("stays.id", ondelete="CASCADE"), nullable=False, index=True)
    check_in = Column(String, nullable=False)
    check_out = Column(String, nullable=False)
    nights = Column(Integer, nullable=False)
    guests = Column(Integer, nullable=False)
    add_on_experience_ids = Column(JSON, nullable=False, default=list)
    total_usd = Column(Integer, nullable=False)
    discount_usd = Column(Integer, nullable=False, default=0)
    promo_code = Column(String, nullable=True)
    guest_name = Column(String, nullable=True)
    guest_email = Column(String, nullable=True)
    guest_phone = Column(String, nullable=True)
    special_request = Column(Text, nullable=True)
    payment_method = Column(String, nullable=True, default="card")
    status = Column(String, nullable=False, default="confirmed")  # "confirmed" | "cancelled"
    created_at = Column(String, nullable=False)

    user = relationship("UserModel", back_populates="bookings")


class ReviewModel(Base):
    __tablename__ = "reviews"

    id = Column(String, primary_key=True, index=True)
    stay_id = Column(String, ForeignKey("stays.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(String, ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    author = Column(String, nullable=False)
    rating = Column(Integer, nullable=False)
    comment = Column(Text, nullable=False)
    date = Column(String, nullable=False)


class MessageModel(Base):
    __tablename__ = "messages"

    id = Column(String, primary_key=True, index=True)
    stay_id = Column(String, ForeignKey("stays.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    sender = Column(String, nullable=False)  # "guest" | "host"
    text = Column(Text, nullable=False)
    timestamp = Column(String, nullable=False)
