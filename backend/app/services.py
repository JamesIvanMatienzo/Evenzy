"""
Evenzy Backend Services

Business logic for QR code generation, capacity management,
and waitlist processing.
"""

import os
import uuid
import qrcode
from io import BytesIO
from datetime import datetime, timezone


def generate_qr_code(data, save_dir=None):
    """
    Generate a QR code image from the given data string.

    Args:
        data: The string to encode in the QR code (e.g. ticket hash).
        save_dir: Optional directory to save the PNG. If None, returns bytes.

    Returns:
        tuple: (file_path_or_None, image_bytes)
    """
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=10,
        border=4,
    )
    qr.add_data(data)
    qr.make(fit=True)

    img = qr.make_image(fill_color="#1a146b", back_color="white")

    # Convert to bytes
    buffer = BytesIO()
    img.save(buffer, format="PNG")
    image_bytes = buffer.getvalue()

    file_path = None
    if save_dir:
        os.makedirs(save_dir, exist_ok=True)
        filename = f"{uuid.uuid4().hex}.png"
        file_path = os.path.join(save_dir, filename)
        with open(file_path, "wb") as f:
            f.write(image_bytes)

    return file_path, image_bytes


def generate_ticket_hash(event_slug, ticket_code):
    """
    Generate a unique, scannable hash for a ticket.

    Format: EVZ-{EVENT_PREFIX}-{TICKET_CODE}-VALID
    """
    prefix = event_slug[:5].upper().replace("-", "")
    return f"EVZ-{prefix}-{ticket_code}-VALID"


def generate_ticket_code():
    """Generate a unique ticket code like TKT-123456."""
    import random
    return f"TKT-{random.randint(100000, 999999)}"


def check_capacity(event, requested_quantity):
    """
    Validate whether an event has enough capacity for the requested quantity.

    Args:
        event: Event model instance
        requested_quantity: Number of seats requested

    Returns:
        dict with keys: 'available' (bool), 'seats_left' (int), 'message' (str)
    """
    available = event.capacity - event.registered_count

    if available <= 0:
        return {
            "available": False,
            "seats_left": 0,
            "message": f"{event.title} is sold out.",
            "action": "waitlist",
        }

    if requested_quantity > available:
        return {
            "available": False,
            "seats_left": available,
            "message": f"Only {available} seat{'s' if available != 1 else ''} remaining.",
            "action": "reduce_quantity",
        }

    return {
        "available": True,
        "seats_left": available - requested_quantity,
        "message": "Seats available.",
        "action": "proceed",
    }


def process_waitlist_upgrade(event, db_session):
    """
    When a ticket is cancelled, check if there's anyone on the waitlist
    who should be auto-upgraded.

    Args:
        event: Event model instance
        db_session: SQLAlchemy session

    Returns:
        Waitlist entry that was upgraded, or None
    """
    from .models import Waitlist

    if event.available_seats <= 0:
        return None

    # Get the next person in line (lowest position)
    next_in_line = (
        Waitlist.query
        .filter_by(event_id=event.id)
        .order_by(Waitlist.position.asc())
        .first()
    )

    if next_in_line and next_in_line.quantity <= event.available_seats:
        # Remove from waitlist — caller should create a ticket for them
        upgraded = next_in_line.to_dict()
        db_session.delete(next_in_line)
        return upgraded

    return None


def calculate_order_total(base_price, quantity, platform_fee):
    """
    Calculate the total order amount.

    Args:
        base_price: Per-ticket price
        quantity: Number of tickets
        platform_fee: Flat platform fee

    Returns:
        dict with subtotal, fee, and total
    """
    subtotal = base_price * quantity
    total = subtotal + platform_fee
    return {
        "subtotal": round(subtotal, 2),
        "fee": round(platform_fee, 2),
        "total": round(total, 2),
    }
