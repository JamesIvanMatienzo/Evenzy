"""
Evenzy API Routes

REST API endpoints for authentication, events, tickets, check-in, and dashboard.
"""

from datetime import datetime, timezone
from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity,
)
from .models import db, User, Event, Ticket, Waitlist
from .services import (
    generate_qr_code,
    generate_ticket_hash,
    generate_ticket_code,
    check_capacity,
    process_waitlist_upgrade,
    calculate_order_total,
)

api = Blueprint("api", __name__, url_prefix="/api")


# ─── Auth ────────────────────────────────────────────────────────


@api.route("/auth/register", methods=["POST"])
def register():
    """Register a new user account."""
    data = request.get_json()

    if not data or not data.get("email") or not data.get("password") or not data.get("name"):
        return jsonify({"message": "Name, email, and password are required."}), 400

    if User.query.filter_by(email=data["email"]).first():
        return jsonify({"message": "An account with this email already exists."}), 409

    user = User(
        name=data["name"],
        email=data["email"],
        role=data.get("role", ""),
        company=data.get("company", ""),
        avatar_url=data.get("avatar_url", ""),
    )
    user.set_password(data["password"])

    db.session.add(user)
    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": user.to_dict()}), 201


@api.route("/auth/login", methods=["POST"])
def login():
    """Authenticate and return a JWT token."""
    data = request.get_json()

    if not data or not data.get("email") or not data.get("password"):
        return jsonify({"message": "Email and password are required."}), 400

    user = User.query.filter_by(email=data["email"]).first()
    if not user or not user.check_password(data["password"]):
        return jsonify({"message": "Invalid email or password."}), 401

    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": user.to_dict()}), 200


@api.route("/auth/me", methods=["GET"])
@jwt_required()
def get_me():
    """Get the currently authenticated user's profile."""
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return jsonify({"message": "User not found."}), 404
    return jsonify({"user": user.to_dict()}), 200


# ─── Events ──────────────────────────────────────────────────────


@api.route("/events", methods=["GET"])
def list_events():
    """Browse all events with optional category/search filtering."""
    category = request.args.get("category")
    search = request.args.get("search", "").lower()
    sort_by = request.args.get("sort", "date-asc")

    query = Event.query

    if category and category != "All":
        query = query.filter_by(category=category)

    if search:
        query = query.filter(
            db.or_(
                Event.title.ilike(f"%{search}%"),
                Event.description.ilike(f"%{search}%"),
                Event.location.ilike(f"%{search}%"),
            )
        )

    # Sorting
    if sort_by == "date-desc":
        query = query.order_by(Event.start_date.desc().nullslast())
    elif sort_by == "price-asc":
        query = query.order_by(Event.price.asc())
    elif sort_by == "price-desc":
        query = query.order_by(Event.price.desc())
    elif sort_by == "popularity":
        query = query.order_by(Event.registered_count.desc())
    else:  # date-asc (default)
        query = query.order_by(Event.start_date.asc().nullslast())

    events = query.all()
    return jsonify({"events": [e.to_dict() for e in events]}), 200


@api.route("/events/<string:slug>", methods=["GET"])
def get_event(slug):
    """Get a single event by its slug."""
    event = Event.query.filter_by(slug=slug).first()
    if not event:
        return jsonify({"message": "Event not found."}), 404
    return jsonify({"event": event.to_dict()}), 200


@api.route("/events", methods=["POST"])
@jwt_required()
def create_event():
    """Create a new event (organizer only)."""
    data = request.get_json()
    user_id = int(get_jwt_identity())

    if not data or not data.get("title"):
        return jsonify({"message": "Event title is required."}), 400

    # Generate slug
    import re
    slug = re.sub(r"[^a-z0-9]+", "-", data["title"].lower()).strip("-")
    slug = f"{slug}-{int(datetime.now(timezone.utc).timestamp()) % 1000}"

    event = Event(
        slug=slug,
        title=data["title"],
        subtitle=data.get("subtitle", ""),
        category=data.get("category", "Technology"),
        date_display=data.get("date", ""),
        start_date=datetime.strptime(data["startDate"], "%Y-%m-%d").date() if data.get("startDate") else None,
        end_date=datetime.strptime(data["endDate"], "%Y-%m-%d").date() if data.get("endDate") else None,
        time=data.get("time", "9:00 AM - 5:00 PM"),
        location=data.get("location", ""),
        is_online=data.get("isOnline", False),
        price=float(data.get("price", 0)),
        capacity=int(data.get("capacity", 500)),
        banner_url=data.get("bannerUrl", ""),
        description=data.get("description", ""),
        organizer_id=user_id,
    )

    db.session.add(event)
    db.session.commit()

    return jsonify({"event": event.to_dict(), "message": f'"{event.title}" published successfully!'}), 201


@api.route("/events/<string:slug>", methods=["PUT"])
@jwt_required()
def update_event(slug):
    """Update an existing event (owner only)."""
    event = Event.query.filter_by(slug=slug).first()
    if not event:
        return jsonify({"message": "Event not found."}), 404

    user_id = int(get_jwt_identity())
    if event.organizer_id != user_id:
        return jsonify({"message": "You are not authorized to edit this event."}), 403

    data = request.get_json()
    updatable_fields = [
        "title", "subtitle", "category", "time", "location",
        "is_online", "price", "capacity", "banner_url", "description",
    ]

    for field in updatable_fields:
        camel = field  # Simple mapping
        if camel in data:
            setattr(event, field, data[camel])

    if "date" in data:
        event.date_display = data["date"]

    db.session.commit()
    return jsonify({"event": event.to_dict(), "message": "Event updated successfully!"}), 200


@api.route("/events/<string:slug>", methods=["DELETE"])
@jwt_required()
def delete_event(slug):
    """Delete an event (owner only). Cascades to tickets and waitlist."""
    event = Event.query.filter_by(slug=slug).first()
    if not event:
        return jsonify({"message": "Event not found."}), 404

    user_id = int(get_jwt_identity())
    if event.organizer_id != user_id:
        return jsonify({"message": "You are not authorized to delete this event."}), 403

    title = event.title
    db.session.delete(event)
    db.session.commit()

    return jsonify({"message": f'"{title}" has been deleted.'}), 200


# ─── Tickets / Registration ─────────────────────────────────────


@api.route("/register", methods=["POST"])
@jwt_required()
def register_for_event():
    """Register (purchase tickets) for an event with capacity enforcement."""
    data = request.get_json()
    user_id = int(get_jwt_identity())

    event = Event.query.filter_by(slug=data.get("eventId")).first()
    if not event:
        return jsonify({"message": "Event not found."}), 404

    quantity = int(data.get("quantity", 1))
    tier = data.get("tier", "General Admission")

    # Capacity check
    capacity_result = check_capacity(event, quantity)

    if not capacity_result["available"]:
        if capacity_result["action"] == "waitlist":
            # Add to waitlist
            position = Waitlist.query.filter_by(event_id=event.id).count() + 1
            entry = Waitlist(
                event_id=event.id,
                user_id=user_id,
                attendee_name=data.get("attendeeName", ""),
                attendee_email=data.get("attendeeEmail", ""),
                quantity=quantity,
                tier=tier,
                position=position,
            )
            db.session.add(entry)
            db.session.commit()
            return jsonify({
                "status": "Waitlisted",
                "waitlist": entry.to_dict(),
                "message": f"{event.title} is sold out. You've been added to the waitlist!",
            }), 200

        return jsonify({"message": capacity_result["message"]}), 400

    # Generate ticket
    ticket_code = generate_ticket_code()
    qr_hash = generate_ticket_hash(event.slug, ticket_code)

    # Calculate price
    tier_multiplier = {"VIP Pass": 1.8, "Student Pass": 0.5}.get(tier, 1.0)
    base_price = event.price * tier_multiplier
    fee = current_app.config.get("PLATFORM_FEE", 14.50)
    order = calculate_order_total(base_price, quantity, fee)

    # Generate QR code
    qr_dir = current_app.config.get("QR_UPLOAD_FOLDER")
    qr_path, _ = generate_qr_code(qr_hash, save_dir=qr_dir)

    ticket = Ticket(
        ticket_code=ticket_code,
        event_id=event.id,
        user_id=user_id,
        tier=tier,
        quantity=quantity,
        total_price=order["total"],
        qr_hash=qr_hash,
        qr_image_path=qr_path or "",
        attendee_name=data.get("attendeeName", ""),
        attendee_email=data.get("attendeeEmail", ""),
        status="Confirmed",
    )

    event.registered_count += quantity

    db.session.add(ticket)
    db.session.commit()

    return jsonify({
        "status": "Confirmed",
        "ticket": ticket.to_dict(),
        "message": f"Successfully registered for {event.title}!",
    }), 201


@api.route("/tickets/my", methods=["GET"])
@jwt_required()
def my_tickets():
    """Get all tickets for the authenticated user."""
    user_id = int(get_jwt_identity())
    tickets = Ticket.query.filter_by(user_id=user_id, status="Confirmed").order_by(Ticket.purchase_date.desc()).all()
    return jsonify({"tickets": [t.to_dict() for t in tickets]}), 200


@api.route("/tickets/<string:ticket_code>", methods=["DELETE"])
@jwt_required()
def cancel_ticket(ticket_code):
    """Cancel a ticket and process waitlist auto-upgrade."""
    user_id = int(get_jwt_identity())

    ticket = Ticket.query.filter_by(ticket_code=ticket_code).first()
    if not ticket:
        return jsonify({"message": "Ticket not found."}), 404

    if ticket.user_id != user_id:
        return jsonify({"message": "You are not authorized to cancel this ticket."}), 403

    event = ticket.event
    quantity = ticket.quantity

    ticket.status = "Cancelled"
    event.registered_count = max(0, event.registered_count - quantity)

    # Process waitlist
    upgraded = process_waitlist_upgrade(event, db.session)

    db.session.commit()

    message = f"Ticket {ticket_code} cancelled."
    if upgraded:
        message += f" {upgraded['attendeeName']} has been promoted from the waitlist!"

    return jsonify({"message": message, "upgraded": upgraded}), 200


# ─── Check-in ────────────────────────────────────────────────────


@api.route("/checkin", methods=["POST"])
@jwt_required()
def checkin():
    """Validate a QR code hash and mark the ticket as checked in."""
    data = request.get_json()
    qr_hash = data.get("qrHash", "")

    if not qr_hash:
        return jsonify({"message": "QR hash is required.", "valid": False}), 400

    ticket = Ticket.query.filter_by(qr_hash=qr_hash).first()

    if not ticket:
        return jsonify({"message": "Invalid QR code. Ticket not found.", "valid": False}), 404

    if ticket.status == "Cancelled":
        return jsonify({"message": "This ticket has been cancelled.", "valid": False}), 400

    if ticket.status == "CheckedIn":
        return jsonify({
            "message": f"Already checked in at {ticket.checked_in_at.strftime('%I:%M %p') if ticket.checked_in_at else 'unknown'}.",
            "valid": False,
            "duplicate": True,
        }), 400

    ticket.status = "CheckedIn"
    ticket.checked_in_at = datetime.now(timezone.utc)
    db.session.commit()

    return jsonify({
        "message": f"{ticket.attendee_name} successfully checked in!",
        "valid": True,
        "ticket": ticket.to_dict(),
    }), 200


# ─── Dashboard ───────────────────────────────────────────────────


@api.route("/dashboard/stats", methods=["GET"])
@jwt_required()
def dashboard_stats():
    """Get aggregated metrics for the authenticated organizer."""
    user_id = int(get_jwt_identity())

    my_events = Event.query.filter_by(organizer_id=user_id).all()

    total_registrations = sum(e.registered_count for e in my_events)
    total_revenue = sum(e.registered_count * e.price for e in my_events)
    total_capacity = sum(e.capacity for e in my_events) or 1
    avg_occupancy = round((total_registrations / total_capacity) * 100)

    event_ids = [e.id for e in my_events]
    checked_in_count = Ticket.query.filter(
        Ticket.event_id.in_(event_ids),
        Ticket.status == "CheckedIn",
    ).count() if event_ids else 0

    return jsonify({
        "totalRegistrations": total_registrations,
        "totalRevenue": total_revenue,
        "avgOccupancy": avg_occupancy,
        "totalCapacity": total_capacity,
        "checkedInCount": checked_in_count,
        "eventCount": len(my_events),
        "events": [e.to_dict() for e in my_events],
    }), 200
