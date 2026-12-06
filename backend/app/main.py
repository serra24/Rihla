import random
import time
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .auth import (
    create_access_token,
    get_current_user,
    hash_password,
    require_host,
    verify_password,
)
from .database import Base, SessionLocal, engine, get_db
from .models import (
    BookingModel,
    ExperienceModel,
    MessageModel,
    ReviewModel,
    StayModel,
    UserModel,
    WishlistModel,
)
from .schemas import (
    AuthResponse,
    CreateBookingRequest,
    CreateMessageRequest,
    CreateReviewRequest,
    CreateStayRequest,
    LoginRequest,
    RegisterRequest,
    UpdateBookingRequest,
    UserOut,
)
from .seed import seed_database


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="Rihla (رحلة) Booking Portal API",
    version="1.0.0",
    description="Python FastAPI backend for Rihla bilingual RTL/LTR booking portal.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def serialize_user(u: UserModel) -> UserOut:
    return UserOut(id=u.id, name=u.name, email=u.email, role=u.role, avatar=u.avatar)  # type: ignore[arg-type]


def serialize_stay(s: StayModel) -> dict:
    return {
        "id": s.id,
        "category": s.category,
        "title": s.title,
        "subtitle": s.subtitle,
        "location": s.location,
        "country": s.country,
        "pricePerNight": s.price_per_night,
        "rating": s.rating,
        "reviewCount": s.review_count,
        "maxGuests": s.max_guests,
        "bedrooms": s.bedrooms,
        "beds": s.beds,
        "baths": s.baths,
        "instantBook": s.instant_book,
        "superhost": s.superhost,
        "available": s.available,
        "architecturalStyle": s.architectural_style,
        "images": s.images,
        "amenities": s.amenities,
        "highlights": s.highlights,
        "description": s.description,
        "host": s.host,
        "coordinates": s.coordinates,
    }


def serialize_experience(e: ExperienceModel) -> dict:
    return {
        "id": e.id,
        "title": e.title,
        "category": e.category,
        "location": e.location,
        "duration": e.duration,
        "price": e.price,
        "rating": e.rating,
        "reviewCount": e.review_count,
        "image": e.image,
        "description": e.description,
        "included": e.included,
    }


def serialize_booking(b: BookingModel) -> dict:
    return {
        "id": b.id,
        "code": b.code,
        "stayId": b.stay_id,
        "checkIn": b.check_in,
        "checkOut": b.check_out,
        "nights": b.nights,
        "guests": b.guests,
        "addOnExperienceIds": b.add_on_experience_ids or [],
        "totalUsd": b.total_usd,
        "discountUsd": b.discount_usd,
        "promoCode": b.promo_code,
        "guestName": b.guest_name,
        "guestEmail": b.guest_email,
        "guestPhone": b.guest_phone,
        "specialRequest": b.special_request,
        "paymentMethod": b.payment_method,
        "status": b.status,
        "createdAt": b.created_at,
    }


def serialize_review(r: ReviewModel) -> dict:
    return {
        "id": r.id,
        "stayId": r.stay_id,
        "author": r.author,
        "rating": r.rating,
        "comment": r.comment,
        "date": r.date,
    }


def serialize_message(m: MessageModel) -> dict:
    return {
        "id": m.id,
        "stayId": m.stay_id,
        "sender": m.sender,
        "text": m.text,
        "timestamp": m.timestamp,
    }


def compute_nights(check_in: str, check_out: str) -> int:
    try:
        start = datetime.fromisoformat(check_in)
        end = datetime.fromisoformat(check_out)
        diff = (end - start).days
        return diff if diff > 0 else 1
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD.") from exc


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "rihla-api"}


# ---------------- AUTH ----------------
@app.post("/api/auth/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    email_norm = payload.email.strip().lower()
    existing = db.query(UserModel).filter(UserModel.email == email_norm).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")

    avatar = (
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
        if payload.role == "host"
        else "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    )
    user = UserModel(
        id=f"usr-{int(time.time() * 1000)}",
        name=payload.name.strip(),
        email=email_norm,
        password_hash=hash_password(payload.password),
        role=payload.role,
        avatar=avatar,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return AuthResponse(token=create_access_token(user), user=serialize_user(user))


@app.post("/api/auth/login", response_model=AuthResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    email_norm = payload.email.strip().lower()
    user = db.query(UserModel).filter(UserModel.email == email_norm).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    return AuthResponse(token=create_access_token(user), user=serialize_user(user))


@app.get("/api/auth/me", response_model=UserOut)
def get_me(user: UserModel = Depends(get_current_user)):
    return serialize_user(user)


# ---------------- STAYS & EXPERIENCES ----------------
@app.get("/api/stays")
def list_stays(
    q: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    guests: Optional[int] = Query(default=None),
    include_paused: bool = Query(default=False),
    db: Session = Depends(get_db),
):
    stays = db.query(StayModel).all()
    results = []
    q_low = q.strip().lower() if q else ""

    for s in stays:
        if not include_paused and not s.available:
            continue
        if category and category != "all" and s.category != category:
            continue
        if guests and s.max_guests < guests:
            continue
        if q_low:
            haystack = " ".join(
                [
                    s.title.get("en", ""),
                    s.title.get("ar", ""),
                    s.location.get("en", ""),
                    s.location.get("ar", ""),
                    s.country.get("en", ""),
                    s.country.get("ar", ""),
                    s.architectural_style.get("en", ""),
                    s.architectural_style.get("ar", ""),
                ]
            ).lower()
            if q_low not in haystack:
                continue
        results.append(serialize_stay(s))
    return results


@app.post("/api/stays", status_code=status.HTTP_201_CREATED)
def create_stay(
    payload: CreateStayRequest,
    host_user: UserModel = Depends(require_host),
    db: Session = Depends(get_db),
):
    stay = StayModel(
        id=f"stay-{int(time.time() * 1000)}",
        category=payload.category,
        title=payload.title.model_dump(),
        subtitle=(
            payload.subtitle.model_dump()
            if payload.subtitle
            else {
                "en": "Newly curated sanctuary added via Host Studio",
                "ar": "ملاذ معماري مضاف حديثاً عبر استوديو المضيف",
            }
        ),
        location=payload.location.model_dump(),
        country=payload.country.model_dump(),
        price_per_night=payload.pricePerNight,
        rating=5.0,
        review_count=1,
        max_guests=payload.maxGuests,
        bedrooms=payload.bedrooms or max(1, payload.maxGuests // 2),
        beds=payload.beds or max(1, payload.maxGuests // 2),
        baths=payload.baths or 2.0,
        instant_book=True,
        superhost=True,
        available=True,
        architectural_style=(
            payload.architecturalStyle.model_dump()
            if payload.architecturalStyle
            else {"en": "Modern Organic", "ar": "عمارة عضوية حديثة"}
        ),
        images=[
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
        ],
        amenities=[
            {"id": "pool", "label": {"en": "Private Plunge Pool", "ar": "مسبح خاص"}, "icon": "waves"},
            {"id": "wifi", "label": {"en": "High-Speed Wi-Fi", "ar": "إنترنت فائق السرعة"}, "icon": "wifi"},
        ],
        highlights=[
            {
                "en": "Designed with natural local stone and passive solar shading.",
                "ar": "مصمم بالحجر المحلي الطبيعي والتظليل الشمسي.",
            }
        ],
        description={
            "en": "A freshly published architectural retreat ready for slow-travel guests.",
            "ar": "ملاذ معماري منشور حديثاً لاستقبال ضيوف السفر الهادئ.",
        },
        host={
            "name": {"en": host_user.name, "ar": host_user.name},
            "avatar": host_user.avatar,
            "joinedYear": 2026,
            "responseRate": "100%",
        },
        coordinates={"x": 55, "y": 50, "lat": 26.6, "lng": 37.9},
    )
    db.add(stay)
    db.commit()
    db.refresh(stay)
    return serialize_stay(stay)


@app.patch("/api/stays/{stay_id}/availability")
def toggle_stay_availability(
    stay_id: str,
    _host_user: UserModel = Depends(require_host),
    db: Session = Depends(get_db),
):
    stay = db.query(StayModel).filter(StayModel.id == stay_id).first()
    if not stay:
        raise HTTPException(status_code=404, detail="Stay not found.")
    stay.available = not stay.available
    db.commit()
    db.refresh(stay)
    return serialize_stay(stay)


@app.get("/api/experiences")
def list_experiences(db: Session = Depends(get_db)):
    return [serialize_experience(e) for e in db.query(ExperienceModel).all()]


# ---------------- WISHLIST ----------------
@app.get("/api/wishlist")
def get_wishlist(user: UserModel = Depends(get_current_user), db: Session = Depends(get_db)):
    items = db.query(WishlistModel).filter(WishlistModel.user_id == user.id).all()
    return [item.stay_id for item in items]


@app.post("/api/wishlist/{stay_id}")
def toggle_wishlist(
    stay_id: str,
    user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    stay = db.query(StayModel).filter(StayModel.id == stay_id).first()
    if not stay:
        raise HTTPException(status_code=404, detail="Stay not found.")

    existing = (
        db.query(WishlistModel)
        .filter(WishlistModel.user_id == user.id, WishlistModel.stay_id == stay_id)
        .first()
    )
    if existing:
        db.delete(existing)
        saved = False
    else:
        db.add(WishlistModel(user_id=user.id, stay_id=stay_id))
        saved = True
    db.commit()

    items = db.query(WishlistModel).filter(WishlistModel.user_id == user.id).all()
    return {"saved": saved, "wishlist": [i.stay_id for i in items]}


# ---------------- BOOKINGS ----------------
@app.get("/api/bookings")
def list_bookings(user: UserModel = Depends(get_current_user), db: Session = Depends(get_db)):
    query = db.query(BookingModel)
    if user.role != "host":
        query = query.filter(BookingModel.user_id == user.id)
    rows = query.order_by(BookingModel.created_at.desc()).all()
    return [serialize_booking(b) for b in rows]


@app.post("/api/bookings", status_code=status.HTTP_201_CREATED)
def create_booking(
    payload: CreateBookingRequest,
    user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    stay = db.query(StayModel).filter(StayModel.id == payload.stayId).first()
    if not stay or not stay.available:
        raise HTTPException(status_code=404, detail="Stay not available.")
    if payload.guests > stay.max_guests:
        raise HTTPException(status_code=400, detail="Guest count exceeds stay capacity.")

    nights = compute_nights(payload.checkIn, payload.checkOut)
    accommodation_usd = stay.price_per_night * nights

    add_ons_usd = 0
    if payload.addOnExperienceIds:
        exps = (
            db.query(ExperienceModel)
            .filter(ExperienceModel.id.in_(payload.addOnExperienceIds))
            .all()
        )
        add_ons_usd = sum(e.price * payload.guests for e in exps)

    service_fee_usd = round((accommodation_usd + add_ons_usd) * 0.08)
    promo_norm = payload.promoCode.strip().upper() if payload.promoCode else None
    discount_usd = round((accommodation_usd + add_ons_usd) * 0.1) if promo_norm == "RIHLA10" else 0
    total_usd = max(0, accommodation_usd + add_ons_usd + service_fee_usd - discount_usd)

    booking = BookingModel(
        id=f"bk-{int(time.time() * 1000)}",
        code=f"RHL-{random.randint(1000, 9999)}",
        user_id=user.id,
        stay_id=stay.id,
        check_in=payload.checkIn,
        check_out=payload.checkOut,
        nights=nights,
        guests=payload.guests,
        add_on_experience_ids=payload.addOnExperienceIds,
        total_usd=total_usd,
        discount_usd=discount_usd,
        promo_code=promo_norm if discount_usd > 0 else None,
        guest_name=payload.guestName or user.name,
        guest_email=payload.guestEmail or user.email,
        guest_phone=payload.guestPhone,
        special_request=payload.specialRequest,
        payment_method=payload.paymentMethod,
        status="confirmed",
        created_at=datetime.now(timezone.utc).isoformat(),
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return serialize_booking(booking)


@app.patch("/api/bookings/{booking_id}")
def update_booking(
    booking_id: str,
    payload: UpdateBookingRequest,
    user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    booking = db.query(BookingModel).filter(BookingModel.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found.")
    if booking.user_id != user.id and user.role != "host":
        raise HTTPException(status_code=403, detail="Not authorized to modify this booking.")

    stay = db.query(StayModel).filter(StayModel.id == booking.stay_id).first()
    if not stay:
        raise HTTPException(status_code=404, detail="Stay not found.")

    nights = compute_nights(payload.checkIn, payload.checkOut)
    booking.check_in = payload.checkIn
    booking.check_out = payload.checkOut
    booking.nights = nights
    booking.guests = min(payload.guests, stay.max_guests)
    booking.total_usd = round(stay.price_per_night * nights * 1.08)
    db.commit()
    db.refresh(booking)
    return serialize_booking(booking)


@app.patch("/api/bookings/{booking_id}/status")
def toggle_booking_status(
    booking_id: str,
    user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    booking = db.query(BookingModel).filter(BookingModel.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found.")
    if booking.user_id != user.id and user.role != "host":
        raise HTTPException(status_code=403, detail="Not authorized to modify this booking.")

    booking.status = "cancelled" if booking.status == "confirmed" else "confirmed"
    db.commit()
    db.refresh(booking)
    return serialize_booking(booking)


# ---------------- REVIEWS ----------------
@app.get("/api/stays/{stay_id}/reviews")
def list_reviews(stay_id: str, db: Session = Depends(get_db)):
    rows = db.query(ReviewModel).filter(ReviewModel.stay_id == stay_id).all()
    return [serialize_review(r) for r in reversed(rows)]


@app.post("/api/stays/{stay_id}/reviews", status_code=status.HTTP_201_CREATED)
def create_review(
    stay_id: str,
    payload: CreateReviewRequest,
    user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    stay = db.query(StayModel).filter(StayModel.id == stay_id).first()
    if not stay:
        raise HTTPException(status_code=404, detail="Stay not found.")

    review = ReviewModel(
        id=f"rev-{int(time.time() * 1000)}",
        stay_id=stay_id,
        user_id=user.id,
        author=user.name,
        rating=payload.rating,
        comment=payload.comment.strip(),
        date=datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    )
    db.add(review)
    db.commit()
    db.refresh(review)
    return serialize_review(review)


# ---------------- HOST MESSAGES ----------------
@app.get("/api/stays/{stay_id}/messages")
def list_messages(
    stay_id: str,
    user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(MessageModel)
        .filter(MessageModel.stay_id == stay_id, MessageModel.user_id == user.id)
        .all()
    )
    return [serialize_message(m) for m in rows]


@app.post("/api/stays/{stay_id}/messages", status_code=status.HTTP_201_CREATED)
def send_message(
    stay_id: str,
    payload: CreateMessageRequest,
    user: UserModel = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    stay = db.query(StayModel).filter(StayModel.id == stay_id).first()
    if not stay:
        raise HTTPException(status_code=404, detail="Stay not found.")

    now_str = datetime.now().strftime("%H:%M")
    guest_msg = MessageModel(
        id=f"msg-{int(time.time() * 1000)}",
        stay_id=stay_id,
        user_id=user.id,
        sender="guest",
        text=payload.text.strip(),
        timestamp=now_str,
    )
    reply_text = (
        f"أهلاً بك {user.name}! يسعدني استضافتك في {stay.title.get('ar', '')}. سنتواصل معك لترتيب كافة التفاصيل."
        if payload.lang == "ar"
        else f"Welcome {user.name}! I'd be delighted to host you at {stay.title.get('en', '')}. Everything can be arranged prior to your arrival."
    )
    host_msg = MessageModel(
        id=f"msg-{int(time.time() * 1000) + 1}",
        stay_id=stay_id,
        user_id=user.id,
        sender="host",
        text=reply_text,
        timestamp=now_str,
    )
    db.add_all([guest_msg, host_msg])
    db.commit()
    return [serialize_message(guest_msg), serialize_message(host_msg)]


# ---------------- HOST DASHBOARD & USERS ----------------
@app.get("/api/dashboard/summary")
def get_dashboard_summary(
    _host_user: UserModel = Depends(require_host),
    db: Session = Depends(get_db),
):
    stays = db.query(StayModel).all()
    bookings = db.query(BookingModel).all()
    users = db.query(UserModel).all()

    confirmed = [b for b in bookings if b.status == "confirmed"]
    total_revenue_usd = sum(b.total_usd for b in confirmed)
    avg_rating = round(sum(s.rating for s in stays) / len(stays), 2) if stays else 0.0
    available_stays = sum(1 for s in stays if s.available)
    occupancy_rate = min(98, round((len(confirmed) / max(1, available_stays)) * 35 + 42))

    # Revenue per stay (dynamic from bookings)
    stay_rev_map: dict[str, int] = {}
    for b in confirmed:
        stay_rev_map[b.stay_id] = stay_rev_map.get(b.stay_id, 0) + b.total_usd

    revenue_by_stay = []
    for s in stays:
        rev = stay_rev_map.get(s.id, 0)
        revenue_by_stay.append(
            {
                "stayId": s.id,
                "title": s.title,
                "location": s.location,
                "revenueUsd": rev,
            }
        )
    revenue_by_stay.sort(key=lambda x: x["revenueUsd"], reverse=True)

    # Users summary
    users_out = []
    for u in users:
        user_bks = [b for b in confirmed if b.user_id == u.id]
        users_out.append(
            {
                "id": u.id,
                "name": u.name,
                "email": u.email,
                "role": u.role,
                "avatar": u.avatar,
                "bookingsCount": len(user_bks),
                "totalSpentUsd": sum(b.total_usd for b in user_bks),
            }
        )

    return {
        "totalRevenueUsd": total_revenue_usd,
        "activeBookingsCount": len(confirmed),
        "totalBookingsCount": len(bookings),
        "totalStaysCount": len(stays),
        "availableStaysCount": available_stays,
        "totalUsersCount": len(users),
        "occupancyRate": occupancy_rate,
        "avgRating": avg_rating,
        "revenueByStay": revenue_by_stay,
        "users": users_out,
    }


@app.patch("/api/dashboard/users/{user_id}/role")
def toggle_user_role(
    user_id: str,
    host_user: UserModel = Depends(require_host),
    db: Session = Depends(get_db),
):
    target = db.query(UserModel).filter(UserModel.id == user_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="User not found.")
    if target.id == host_user.id:
        raise HTTPException(status_code=400, detail="Cannot change your own active host role.")
    target.role = "host" if target.role == "guest" else "guest"
    db.commit()
    db.refresh(target)
    return serialize_user(target)
