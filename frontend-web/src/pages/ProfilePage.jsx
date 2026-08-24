import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEvents } from '../context/EventContext';

export default function ProfilePage() {
  const { currentUser, setCurrentUser, tickets, cancelTicket, showToast } = useEvents();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    role: currentUser.role,
    company: currentUser.company,
  });

  const handleProfileSave = (e) => {
    e.preventDefault();
    setCurrentUser((prev) => ({
      ...prev,
      ...profileForm,
    }));
    setIsEditing(false);
    showToast('Profile information updated!');
  };

  const handlePrintTicket = (ticket) => {
    window.print();
  };

  return (
    <div className="min-w-0 bg-surface font-inter text-on-surface text-body-md min-h-screen flex flex-col">
      <Header />

      <main className="pt-20 flex-1">
        {/* Profile Header */}
        <section className="bg-surface-container-low py-10 px-4 md:px-margin-desktop border-b border-outline-variant/30">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
              />
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface">
                  {currentUser.name}
                </h1>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  {currentUser.role} at {currentUser.company}
                </p>
                <p className="text-xs text-outline mt-0.5">{currentUser.email}</p>
              </div>
            </div>

            <button
              onClick={() => setIsEditing((prev) => !prev)}
              className="px-5 py-2.5 rounded-xl border border-outline-variant/60 bg-surface-container hover:bg-surface-container-high text-on-surface font-bold text-sm transition-colors flex items-center gap-2 self-start md:self-auto"
            >
              <span className="material-symbols-outlined text-sm">
                {isEditing ? 'close' : 'edit'}
              </span>
              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
          </div>
        </section>

        <section className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-10 flex flex-col gap-10">
          {/* Edit Profile Form Modal/Accordion if toggled */}
          {isEditing && (
            <form
              onSubmit={handleProfileSave}
              className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 border border-secondary/30 shadow-md flex flex-col gap-4 animate-fade-in"
            >
              <h3 className="text-headline-md font-bold text-on-surface">Edit Profile Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">
                    Professional Role
                  </label>
                  <input
                    type="text"
                    value={profileForm.role}
                    onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={profileForm.company}
                    onChange={(e) => setProfileForm({ ...profileForm, company: e.target.value })}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button
                  type="submit"
                  className="bg-secondary text-on-secondary px-6 py-2.5 rounded-xl font-bold hover:bg-secondary-container transition-colors text-sm"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface hover:bg-surface-container text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Tickets Section */}
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h2 className="text-headline-md font-bold text-on-surface flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary">badge</span>
                  My Digital Tickets &amp; QR Passes
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">
                  Present your scannable QR pass at the event entrance for instantaneous check-in.
                </p>
              </div>

              <span className="bg-primary/10 text-primary font-bold text-sm px-4 py-1.5 rounded-full">
                {tickets.length} {tickets.length === 1 ? 'Pass' : 'Passes'} Registered
              </span>
            </div>

            {tickets.length === 0 ? (
              <div className="bg-surface-container-low rounded-3xl p-12 text-center flex flex-col items-center justify-center border border-outline-variant/30">
                <span className="material-symbols-outlined text-5xl text-outline mb-3">
                  confirmation_number
                </span>
                <h3 className="text-headline-md font-bold text-on-surface">No tickets yet</h3>
                <p className="text-sm text-on-surface-variant max-w-md mt-2">
                  You have not registered for any upcoming events. Explore our discovery catalog and claim your spot.
                </p>
                <Link
                  to="/discover"
                  className="mt-6 px-6 py-3 rounded-xl bg-secondary text-on-secondary font-bold hover:bg-secondary-container transition-all shadow-md"
                >
                  Browse Upcoming Events
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="bg-surface-container-lowest rounded-3xl border border-outline-variant/40 shadow-xl overflow-hidden flex flex-col"
                  >
                    {/* Ticket Header Banner */}
                    <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 relative overflow-hidden flex justify-between items-start">
                      <div className="relative z-10">
                        <span className="bg-white/20 text-white text-[11px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full">
                          {ticket.tier}
                        </span>
                        <h3 className="text-xl font-bold text-white mt-2 line-clamp-1">
                          {ticket.eventTitle}
                        </h3>
                        <p className="text-xs text-white/80 mt-1 flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-sm">calendar_today</span>
                          {ticket.eventDate} • {ticket.eventTime}
                        </p>
                      </div>

                      <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-xl text-center border border-white/20">
                        <span className="block text-[10px] text-white/70 uppercase">Ticket ID</span>
                        <span className="font-mono font-bold text-secondary-fixed text-xs">
                          {ticket.id}
                        </span>
                      </div>
                    </div>

                    {/* Ticket Body & QR Section */}
                    <div className="p-6 flex flex-col sm:flex-row items-center gap-6 bg-surface-container-lowest">
                      {/* High-Contrast Scannable QR Block */}
                      <div className="bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/30 flex flex-col items-center justify-center shrink-0 shadow-inner">
                        <svg className="w-32 h-32" viewBox="0 0 100 100" fill="currentColor">
                          <rect x="10" y="10" width="25" height="25" fill="#1a146b" rx="2" />
                          <rect x="15" y="15" width="15" height="15" fill="#ffffff" />
                          <rect x="18" y="18" width="9" height="9" fill="#1a146b" />

                          <rect x="65" y="10" width="25" height="25" fill="#1a146b" rx="2" />
                          <rect x="70" y="15" width="15" height="15" fill="#ffffff" />
                          <rect x="73" y="18" width="9" height="9" fill="#1a146b" />

                          <rect x="10" y="65" width="25" height="25" fill="#1a146b" rx="2" />
                          <rect x="15" y="70" width="15" height="15" fill="#ffffff" />
                          <rect x="18" y="73" width="9" height="9" fill="#1a146b" />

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
                        </svg>
                        <span className="font-mono text-[9px] text-outline font-bold mt-1 tracking-wider uppercase">
                          {ticket.qrHash}
                        </span>
                      </div>

                      {/* Ticket Details */}
                      <div className="flex-1 flex flex-col gap-2.5 w-full">
                        <div>
                          <span className="text-[11px] text-on-surface-variant block uppercase font-bold tracking-wider">
                            Attendee
                          </span>
                          <span className="font-bold text-on-surface text-sm">{ticket.attendeeName}</span>
                          <span className="text-xs text-on-surface-variant block truncate">
                            {ticket.attendeeEmail}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] text-on-surface-variant block uppercase font-bold tracking-wider">
                            Venue / Location
                          </span>
                          <span className="text-xs font-semibold text-on-surface line-clamp-2">
                            {ticket.eventLocation}
                          </span>
                        </div>

                        <div className="flex justify-between items-center text-xs pt-2 border-t border-outline-variant/30">
                          <span className="text-on-surface-variant">Qty: {ticket.quantity}</span>
                          <span className="font-bold text-primary">Paid: ${ticket.totalPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions Footer */}
                    <div className="p-4 bg-surface-container-low border-t border-outline-variant/30 flex items-center justify-between gap-3">
                      <button
                        onClick={() => handlePrintTicket(ticket)}
                        className="text-xs font-bold text-primary hover:text-primary-container flex items-center gap-1.5 transition-colors"
                      >
                        <span className="material-symbols-outlined text-base">print</span>
                        Print Pass
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/event/${ticket.eventId}`)}
                          className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-xs font-bold text-on-surface transition-colors"
                        >
                          Event Page
                        </button>
                        <button
                          onClick={() => cancelTicket(ticket.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold text-error hover:bg-red-50 transition-colors"
                        >
                          Cancel Ticket
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
