import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEvents } from '../context/EventContext';

export default function HostDashboardPage() {
  const { events, tickets, currentUser, deleteEvent, showToast } = useEvents();
  const navigate = useNavigate();
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Only show events created by the current user
  const myEvents = useMemo(
    () => events.filter((e) => e.organizer?.name === currentUser.name),
    [events, currentUser.name]
  );

  // Derive live roster from actual ticket data (across the organizer's events)
  const myEventIds = useMemo(() => new Set(myEvents.map((e) => e.id)), [myEvents]);

  const attendeeRoster = useMemo(() => {
    return tickets
      .filter((t) => myEventIds.has(t.eventId))
      .map((t) => ({
        id: t.id,
        name: t.attendeeName,
        email: t.attendeeEmail,
        event: t.eventTitle,
        ticketId: t.id,
        status: t.status || 'Confirmed',
        checkInTime: '—',
        purchaseDate: t.purchaseDate,
      }));
  }, [tickets, myEventIds]);

  // Track check-in state locally (simulating scanner)
  const [checkedInIds, setCheckedInIds] = useState(new Set());

  const toggleCheckIn = (id) => {
    setCheckedInIds((prev) => {
      const next = new Set(prev);
      const wasCheckedIn = next.has(id);
      if (wasCheckedIn) {
        next.delete(id);
      } else {
        next.add(id);
      }
      const attendee = attendeeRoster.find((a) => a.id === id);
      showToast(
        `${attendee?.name || 'Attendee'} marked as ${wasCheckedIn ? 'Pending' : 'Checked In'}!`,
        wasCheckedIn ? 'info' : 'success'
      );
      return next;
    });
  };

  const totalRegistrations = myEvents.reduce((sum, e) => sum + (e.registeredCount || 0), 0);
  const totalRevenue = myEvents.reduce((sum, e) => sum + (e.registeredCount || 0) * (e.price || 0), 0);
  const totalCapacity = myEvents.reduce((sum, e) => sum + (e.capacity || 1000), 0);
  const overallOccupancy = totalCapacity > 0 ? Math.round((totalRegistrations / totalCapacity) * 100) : 0;
  const checkedInCount = checkedInIds.size;

  const handleDeleteEvent = (eventId) => {
    deleteEvent(eventId);
    setConfirmDeleteId(null);
  };

  return (
    <div className="min-w-0 bg-surface font-inter text-on-surface text-body-md min-h-screen flex flex-col">
      <Header />

      <main className="pt-20 flex-1">
        {/* Dashboard Header */}
        <section className="bg-surface-container-low py-10 px-4 md:px-margin-desktop border-b border-outline-variant/30">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-label-caps text-secondary font-bold uppercase tracking-wider">
                Organizer Portal
              </span>
              <h1 className="text-display-lg-mobile md:text-display-lg font-extrabold text-on-surface mt-1">
                Event Management Hub
              </h1>
              <p className="text-body-md text-on-surface-variant mt-1">
                Track real-time capacity, manage rosters, and inspect scanner check-in metrics.
              </p>
            </div>

            <Link
              to="/create-event"
              className="bg-secondary text-on-secondary px-6 py-3.5 rounded-xl font-bold hover:bg-secondary-container shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 self-start md:self-auto"
            >
              <span className="material-symbols-outlined text-sm">add_circle</span>
              <span>Create New Event</span>
            </Link>
          </div>
        </section>

        {/* Metrics Grid */}
        <section className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Metric 1 */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/30 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-table-header text-on-surface-variant">Total Registrations</span>
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">group</span>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-on-surface">
                {totalRegistrations.toLocaleString()}
              </span>
              <span className="text-xs text-on-surface-variant font-medium">
                Across {myEvents.length} hosted event{myEvents.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Metric 2 */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/30 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-table-header text-on-surface-variant">Gross Ticket Sales</span>
                <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">payments</span>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-primary">
                ${totalRevenue.toLocaleString()}
              </span>
              <span className="text-xs text-on-surface-variant font-medium">
                {myEvents.length > 0 ? `Avg $${Math.round(totalRevenue / myEvents.length).toLocaleString()} per event` : 'No events yet'}
              </span>
            </div>

            {/* Metric 3 */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/30 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-table-header text-on-surface-variant">Avg Occupancy</span>
                <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">pie_chart</span>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-on-surface">{overallOccupancy}%</span>
              <span className="text-xs text-on-surface-variant font-medium">
                Capacity limit: {totalCapacity.toLocaleString()} seats
              </span>
            </div>

            {/* Metric 4 */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/30 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-table-header text-on-surface-variant">Check-ins Today</span>
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">qr_code_scanner</span>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-on-surface">{checkedInCount}</span>
              <span className="text-xs text-green-700 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                Scanner ready for check-ins
              </span>
            </div>
          </div>

          {/* Hosted Events Table */}
          <div className="mt-12 bg-surface-container-lowest rounded-3xl border border-outline-variant/30 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-headline-md font-bold text-on-surface">Your Hosted Events</h3>
                <p className="text-sm text-on-surface-variant">
                  Manage listings, view real-time registrations, and inspect details.
                </p>
              </div>
              <span className="bg-surface-container text-on-surface font-bold text-xs px-3 py-1.5 rounded-xl">
                {myEvents.length} Total Events
              </span>
            </div>

            {myEvents.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-5xl text-outline mb-3">event_busy</span>
                <h3 className="text-headline-md font-bold text-on-surface">No events hosted yet</h3>
                <p className="text-sm text-on-surface-variant max-w-md mt-2">
                  You haven't created any events. Create your first event to start tracking registrations and check-ins.
                </p>
                <Link
                  to="/create-event"
                  className="mt-6 px-6 py-3 rounded-xl bg-secondary text-on-secondary font-bold hover:bg-secondary-container transition-all shadow-md"
                >
                  Create Your First Event
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-semibold">
                    <tr>
                      <th className="py-4 px-6">Event Name</th>
                      <th className="py-4 px-6">Category</th>
                      <th className="py-4 px-6">Date</th>
                      <th className="py-4 px-6">Capacity Fill</th>
                      <th className="py-4 px-6">Price</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20">
                    {myEvents.map((event) => {
                      const percent = Math.min(
                        100,
                        Math.round(((event.registeredCount || 0) / (event.capacity || 1000)) * 100)
                      );
                      const isSoldOut = percent >= 100;

                      return (
                        <tr key={event.id} className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <img
                                src={event.bannerUrl}
                                alt={event.title}
                                className="w-10 h-10 rounded-xl object-cover"
                              />
                              <div>
                                <span className="font-bold text-on-surface block line-clamp-1">
                                  {event.title}
                                </span>
                                <span className="text-xs text-on-surface-variant truncate block">
                                  {event.location}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="bg-surface-container text-on-surface text-xs font-medium px-2.5 py-1 rounded-lg">
                              {event.category}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-on-surface-variant font-medium whitespace-nowrap">
                            {event.date}
                          </td>
                          <td className="py-4 px-6 min-w-[180px]">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-semibold">{event.registeredCount || 0} / {event.capacity || 1000}</span>
                              <span className="text-secondary font-bold">{percent}%</span>
                            </div>
                            <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                          </td>
                          <td className="py-4 px-6 font-bold text-on-surface">
                            {event.price === 0 ? 'Free' : `$${event.price}`}
                          </td>
                          <td className="py-4 px-6">
                            {isSoldOut ? (
                              <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-1 rounded-full">
                                Sold Out
                              </span>
                            ) : (
                              <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 w-fit">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
                                Active
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="flex items-center gap-2 justify-end">
                              <button
                                onClick={() => navigate(`/event/${event.id}`)}
                                className="text-primary hover:text-secondary font-bold text-xs flex items-center gap-1"
                              >
                                <span>View</span>
                                <span className="material-symbols-outlined text-sm">open_in_new</span>
                              </button>
                              {confirmDeleteId === event.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => handleDeleteEvent(event.id)}
                                    className="text-error hover:bg-red-50 font-bold text-xs px-2 py-1 rounded-lg transition-colors"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="text-on-surface-variant hover:bg-surface-container font-bold text-xs px-2 py-1 rounded-lg transition-colors"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setConfirmDeleteId(event.id)}
                                  className="text-error/60 hover:text-error font-bold text-xs flex items-center gap-0.5 transition-colors"
                                >
                                  <span className="material-symbols-outlined text-sm">delete</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Attendee Live Roster */}
          <div className="mt-12 bg-surface-container-lowest rounded-3xl border border-outline-variant/30 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-headline-md font-bold text-on-surface">Live Check-in Roster</h3>
                <p className="text-sm text-on-surface-variant">
                  Scan QR tickets or manually check in attendees for your events.
                </p>
              </div>
              <span className="bg-green-50 text-green-700 border border-green-200 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                {checkedInCount} / {attendeeRoster.length} Checked In
              </span>
            </div>

            {attendeeRoster.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-5xl text-outline mb-3">how_to_reg</span>
                <h3 className="text-headline-md font-bold text-on-surface">No attendees yet</h3>
                <p className="text-sm text-on-surface-variant max-w-md mt-2">
                  Once attendees register for your events, they will appear here for check-in management.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-semibold">
                    <tr>
                      <th className="py-4 px-6">Attendee</th>
                      <th className="py-4 px-6">Event</th>
                      <th className="py-4 px-6">Ticket Code</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Manual Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20">
                    {attendeeRoster.map((att) => {
                      const isChecked = checkedInIds.has(att.id);

                      return (
                        <tr key={att.id} className="hover:bg-surface-container-low/50 transition-colors">
                          <td className="py-4 px-6">
                            <div>
                              <span className="font-bold text-on-surface block">{att.name}</span>
                              <span className="text-xs text-on-surface-variant">{att.email}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 font-medium text-on-surface-variant truncate max-w-[200px]">
                            {att.event}
                          </td>
                          <td className="py-4 px-6 font-mono text-xs font-bold text-secondary">
                            {att.ticketId}
                          </td>
                          <td className="py-4 px-6">
                            {isChecked ? (
                              <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
                                <span className="material-symbols-outlined text-xs">check</span>
                                Checked In
                              </span>
                            ) : (
                              <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
                                <span className="material-symbols-outlined text-xs">schedule</span>
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-6 text-right">
                            <button
                              onClick={() => toggleCheckIn(att.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                isChecked
                                  ? 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                                  : 'bg-green-600 text-white hover:bg-green-700 shadow-sm'
                              }`}
                            >
                              {isChecked ? 'Reset Status' : 'Mark Checked In'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
