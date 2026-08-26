"""
Evenzy Database Models

SQLAlchemy models for Users, Events, Tickets, and Waitlist.
"""

from datetime import datetime, timezone
from werkzeug.security import generate_password_hash, check_password_hash
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class User(db.Model):
    """Registered platform user (attendee or organizer)."""

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(256), nullable=False)
    role = db.Column(db.String(100), default="")
    company = db.Column(db.String(200), default="")
    avatar_url = db.Column(db.Text, default="")
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    # Relationships
    events = db.relationship("Event", backref="organizer_user", lazy="dynamic")
    tickets = db.relationship("Ticket", backref="user", lazy="dynamic")
    waitlist_entries = db.relationship("Waitlist", backref="user", lazy="dynamic")

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "role": self.role,
            "company": self.company,
            "avatar_url": self.avatar_url,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class Event(db.Model):
    """An event listing created by an organizer."""

    __tablename__ = "events"

    id = db.Column(db.Integer, primary_key=True)
    slug = db.Column(db.String(255), unique=True, nullable=False, index=True)
    title = db.Column(db.String(300), nullable=False)
    subtitle = db.Column(db.String(500), default="")
    category = db.Column(db.String(100), nullable=False, index=True)
    date_display = db.Column(db.String(100), nullable=False)  # e.g. "Oct 24-26, 2024"
    start_date = db.Column(db.Date, nullable=True)
    end_date = db.Column(db.Date, nullable=True)
    time = db.Column(db.String(100), default="9:00 AM - 5:00 PM")
    location = db.Column(db.String(500), nullable=False)
    is_online = db.Column(db.Boolean, default=False)
    price = db.Column(db.Float, default=0.0)
    capacity = db.Column(db.Integer, default=500)
    registered_count = db.Column(db.Integer, default=0)
    banner_url = db.Column(db.Text, default="")
    description = db.Column(db.Text, default="")
    organizer_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    # Relationships
    tickets = db.relationship("Ticket", backref="event", lazy="dynamic", cascade="all, delete-orphan")
    waitlist_entries = db.relationship("Waitlist", backref="event", lazy="dynamic", cascade="all, delete-orphan")

    @property
    def available_seats(self):
        return max(0, self.capacity - self.registered_count)

    @property
    def is_sold_out(self):
        return self.available_seats <= 0

    @property
    def percent_full(self):
        if self.capacity <= 0:
            return 100
        return min(100, round((self.registered_count / self.capacity) * 100))

    def to_dict(self):
        return {
            "id": self.slug,
            "title": self.title,
            "subtitle": self.subtitle,
            "category": self.category,
            "date": self.date_display,
            "startDate": self.start_date.isoformat() if self.start_date else None,
            "endDate": self.end_date.isoformat() if self.end_date else None,
            "time": self.time,
            "location": self.location,
            "isOnline": self.is_online,
            "price": self.price,
            "capacity": self.capacity,
            "registeredCount": self.registered_count,
            "bannerUrl": self.banner_url,
            "description": self.description,
            "organizer": {
                "name": self.organizer_user.name if self.organizer_user else "",
                "avatar": self.organizer_user.avatar_url if self.organizer_user else "",
                "role": "Event Host",
            },
            "percentFull": self.percent_full,
            "isSoldOut": self.is_sold_out,
            "availableSeats": self.available_seats,
            "createdAt": self.created_at.isoformat() if self.created_at else None,
        }


class Ticket(db.Model):
    """A purchased/reserved ticket for an event."""

    __tablename__ = "tickets"

    id = db.Column(db.Integer, primary_key=True)
    ticket_code = db.Column(db.String(20), unique=True, nullable=False, index=True)
    event_id = db.Column(db.Integer, db.ForeignKey("events.id"), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    tier = db.Column(db.String(50), default="General Admission")
    quantity = db.Column(db.Integer, default=1)
    total_price = db.Column(db.Float, default=0.0)
    qr_hash = db.Column(db.String(100), unique=True, nullable=False)
    qr_image_path = db.Column(db.Text, default="")
    attendee_name = db.Column(db.String(200), nullable=False)
    attendee_email = db.Column(db.String(255), nullable=False)
    status = db.Column(db.String(20), default="Confirmed", index=True)  # Confirmed, Cancelled, CheckedIn
    checked_in_at = db.Column(db.DateTime, nullable=True)
    purchase_date = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {
            "id": self.ticket_code,
            "eventId": self.event.slug if self.event else None,
            "eventTitle": self.event.title if self.event else "",
            "eventDate": self.event.date_display if self.event else "",
            "eventTime": self.event.time if self.event else "",
            "eventLocation": self.event.location if self.event else "",
            "tier": self.tier,
            "quantity": self.quantity,
            "totalPrice": self.total_price,
            "attendeeName": self.attendee_name,
            "attendeeEmail": self.attendee_email,
            "qrHash": self.qr_hash,
            "purchaseDate": self.purchase_date.isoformat() if self.purchase_date else None,
            "status": self.status,
            "checkedInAt": self.checked_in_at.isoformat() if self.checked_in_at else None,
        }


class Waitlist(db.Model):
    """Waitlist entry for a sold-out event."""

    __tablename__ = "waitlist"

    id = db.Column(db.Integer, primary_key=True)
    event_id = db.Column(db.Integer, db.ForeignKey("events.id"), nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    attendee_name = db.Column(db.String(200), nullable=False)
    attendee_email = db.Column(db.String(255), nullable=False)
    quantity = db.Column(db.Integer, default=1)
    tier = db.Column(db.String(50), default="General Admission")
    position = db.Column(db.Integer, nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {
            "id": self.id,
            "eventId": self.event.slug if self.event else None,
            "eventTitle": self.event.title if self.event else "",
            "attendeeName": self.attendee_name,
            "attendeeEmail": self.attendee_email,
            "quantity": self.quantity,
            "tier": self.tier,
            "position": self.position,
            "joinedAt": self.created_at.isoformat() if self.created_at else None,
        }
