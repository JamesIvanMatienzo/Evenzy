import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEvents, PLATFORM_FEE } from '../context/EventContext';

export default function ReserveModal({ event, isOpen, onClose }) {
  const { currentUser, reserveTicket } = useEvents();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [tier, setTier] = useState('General Admission');
  const [attendeeName, setAttendeeName] = useState(currentUser.name);
  const [attendeeEmail, setAttendeeEmail] = useState(currentUser.email);
  const [confirmedTicket, setConfirmedTicket] = useState(null);

  if (!isOpen || !event) return null;

  const basePrice = tier === 'VIP Pass' ? event.price * 1.8 : tier === 'Student Pass' ? event.price * 0.5 : event.price;
  const subtotal = basePrice * quantity;
  const total = subtotal + PLATFORM_FEE;

  const handleConfirm = (e) => {
    e.preventDefault();
    const ticket = reserveTicket({
      event: { ...event, price: basePrice },
      quantity,
      tier,
      attendeeName,
      attendeeEmail,
    });
    setConfirmedTicket(ticket);
  };

  const handleViewTickets = () => {
    onClose();
    setConfirmedTicket(null);
    navigate('/profile');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-surface-container-low flex items-center justify-between border-b border-outline-variant/30">
          <div>
            <span className="text-label-caps text-secondary font-bold uppercase tracking-wider">
              {confirmedTicket ? 'Registration Confirmed' : 'Reserve Your Spot'}
            </span>
            <h3 className="text-headline-md text-on-surface mt-1 font-bold">
              {event.title}
            </h3>
          </div>
          <button
            onClick={() => {
              setConfirmedTicket(null);
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
          {!confirmedTicket ? (
            <form onSubmit={handleConfirm} className="flex flex-col gap-6">
              {/* Tier Selection */}
              <div>
                <label className="text-table-header text-on-surface mb-2 block">
                  Select Ticket Tier
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: 'General Admission', price: event.price },
                    { name: 'VIP Pass', price: Math.round(event.price * 1.8) },
                    { name: 'Student Pass', price: Math.round(event.price * 0.5) },
                  ].map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setTier(item.name)}
                      className={`p-3 rounded-xl border text-left flex flex-col transition-all ${
                        tier === item.name
                          ? 'border-secondary bg-secondary-fixed/30 text-on-secondary-fixed'
                          : 'border-outline-variant/50 bg-surface-container-low hover:border-outline'
                      }`}
                    >
                      <span className="text-xs font-bold truncate">{item.name}</span>
                      <span className="text-body-lg font-extrabold text-primary mt-1">
                        ${item.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between bg-surface-container-low rounded-2xl p-3 border border-outline-variant/30">
                <span className="text-table-header text-on-surface font-medium">Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center hover:bg-surface-container-high transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <span className="text-headline-md font-bold text-on-surface w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center hover:bg-surface-container-high transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>

              {/* Attendee Details */}
              <div className="flex flex-col gap-3">
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">
                    Attendee Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={attendeeName}
                    onChange={(e) => setAttendeeName(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">
                    Email for Digital QR Ticket
                  </label>
                  <input
                    type="email"
                    required
                    value={attendeeEmail}
                    onChange={(e) => setAttendeeEmail(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col gap-2 border border-outline-variant/30">
                <div className="flex justify-between text-body-md text-on-surface-variant">
                  <span>{tier} ({quantity}x)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-body-md text-on-surface-variant">
                  <span>Processing & Facility Fees</span>
                  <span>${PLATFORM_FEE.toFixed(2)}</span>
                </div>
                <div className="h-px bg-outline-variant/30 my-1" />
                <div className="flex justify-between text-body-lg font-bold text-on-surface">
                  <span>Total Amount</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-secondary text-on-secondary py-3.5 rounded-xl font-bold hover:bg-secondary-container shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Confirm & Generate Digital Ticket</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </form>
          ) : (
            /* Confirmation Pass with QR Code */
            <div className="flex flex-col items-center text-center gap-5">
              <div className="w-14 h-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>

              <div>
                <h4 className="text-headline-md font-bold text-on-surface">You're All Set!</h4>
                <p className="text-body-md text-on-surface-variant mt-1">
                  Your ticket has been generated and added to your wallet.
                </p>
              </div>

              {/* Realistic QR Ticket Card */}
              <div className="w-full bg-gradient-to-br from-primary to-secondary text-white rounded-3xl p-6 shadow-xl relative overflow-hidden text-left">
                <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-secondary-fixed font-bold">
                      Digital Admission Pass
                    </span>
                    <h5 className="text-lg font-bold mt-1 text-white">{confirmedTicket.eventTitle}</h5>
                  </div>
                  <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-bold">
                    {confirmedTicket.tier}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs text-white/80 my-3">
                  <div>
                    <span className="block text-white/60">Attendee</span>
                    <span className="font-semibold text-white">{confirmedTicket.attendeeName}</span>
                  </div>
                  <div>
                    <span className="block text-white/60">Ticket Ref</span>
                    <span className="font-mono font-bold text-secondary-fixed">{confirmedTicket.id}</span>
                  </div>
                  <div>
                    <span className="block text-white/60">Date & Time</span>
                    <span className="font-semibold text-white">{confirmedTicket.eventDate}</span>
                  </div>
                  <div>
                    <span className="block text-white/60">Location</span>
                    <span className="font-semibold text-white truncate block">{confirmedTicket.eventLocation}</span>
                  </div>
                </div>

                {/* QR Code Simulation Block */}
                <div className="bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 mt-4 text-on-surface shadow-inner">
                  {/* SVG QR Code Pattern */}
                  <svg className="w-36 h-36" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="10" y="10" width="25" height="25" fill="#1a146b" rx="2" />
                    <rect x="15" y="15" width="15" height="15" fill="#ffffff" />
                    <rect x="18" y="18" width="9" height="9" fill="#1a146b" />

                    <rect x="65" y="10" width="25" height="25" fill="#1a146b" rx="2" />
                    <rect x="70" y="15" width="15" height="15" fill="#ffffff" />
                    <rect x="73" y="18" width="9" height="9" fill="#1a146b" />

                    <rect x="10" y="65" width="25" height="25" fill="#1a146b" rx="2" />
                    <rect x="15" y="70" width="15" height="15" fill="#ffffff" />
                    <rect x="18" y="73" width="9" height="9" fill="#1a146b" />

                    {/* Data matrix dots */}
                    <rect x="42" y="12" width="6" height="6" fill="#712ae2" />
                    <rect x="52" y="12" width="6" height="6" fill="#1a146b" />
                    <rect x="42" y="24" width="6" height="6" fill="#1a146b" />
                    <rect x="52" y="30" width="6" height="6" fill="#712ae2" />

                    <rect x="12" y="42" width="6" height="6" fill="#1a146b" />
                    <rect x="24" y="48" width="6" height="6" fill="#712ae2" />
                    <rect x="36" y="42" width="6" height="6" fill="#1a146b" />
                    <rect x="48" y="48" width="6" height="6" fill="#1a146b" />
                    <rect x="60" y="42" width="6" height="6" fill="#712ae2" />
                    <rect x="72" y="48" width="6" height="6" fill="#1a146b" />
                    <rect x="84" y="42" width="6" height="6" fill="#712ae2" />

                    <rect x="42" y="65" width="6" height="6" fill="#1a146b" />
                    <rect x="52" y="72" width="6" height="6" fill="#712ae2" />
                    <rect x="42" y="82" width="6" height="6" fill="#712ae2" />
                    <rect x="65" y="65" width="6" height="6" fill="#1a146b" />
                    <rect x="75" y="72" width="6" height="6" fill="#1a146b" />
                    <rect x="85" y="80" width="6" height="6" fill="#712ae2" />
                  </svg>
                  <span className="font-mono text-[10px] text-outline font-bold tracking-widest uppercase">
                    {confirmedTicket.qrHash}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
                <button
                  onClick={handleViewTickets}
                  className="flex-1 bg-primary text-on-primary py-3 rounded-xl font-bold hover:bg-primary-container transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">confirmation_number</span>
                  View in My Tickets
                </button>
                <button
                  onClick={() => {
                    setConfirmedTicket(null);
                    onClose();
                  }}
                  className="px-6 py-3 rounded-xl border border-outline-variant hover:bg-surface-container font-medium text-on-surface transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
