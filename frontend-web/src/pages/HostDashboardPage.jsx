import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEvents } from '../context/EventContext';

export default function HostDashboardPage() {
  const { events, tickets, showToast } = useEvents();
  const navigate = useNavigate();

  // Mock live check-in statuses
  const [attendeeRoster, setAttendeeRoster] = useState([
    {
      id: 'ATT-101',
      name: 'Sarah Jenkins',
      email: 'sarah.j@acme.ai',
      event: "Tech Future Summit '24",
      ticketId: 'TKT-892147',
      status: 'Checked In',
      checkInTime: '10:14 AM',
    },
    {
      id: 'ATT-102',
      name: 'Marcus Thorne',
      email: 'm.thorne@quantum.io',
      event: "Tech Future Summit '24",
      ticketId: 'TKT-781920',
      status: 'Pending',
      checkInTime: '—',
    },
    {
      id: 'ATT-103',
      name: 'Dr. Elena Rostova',
      email: 'elena@stanford.edu',
      event: 'AI & Machine Learning Expo 2024',
      ticketId: 'TKT-449102',
      status: 'Checked In',
      checkInTime: '08:45 AM',
    },
    {
      id: 'ATT-104',
      name: 'Kavita Patel',
      email: 'kavita@ethresearch.org',
      event: 'Web3 Global Hackathon & Mixer',
      ticketId: 'TKT-339182',
      status: 'Pending',
      checkInTime: '—',
    },
  ]);

  const totalRegistrations = events.reduce((sum, e) => sum + (e.registeredCount || 0), 0);
  const totalRevenue = events.reduce((sum, e) => sum + (e.registeredCount || 0) * (e.price || 0), 0);
  const totalCapacity = events.reduce((sum, e) => sum + (e.capacity || 1000), 0);
  const overallOccupancy = Math.round((totalRegistrations / totalCapacity) * 100);

  const toggleCheckIn = (id) => {
    setAttendeeRoster((prev) =>
      prev.map((att) => {
        if (att.id === id) {
          const isNowCheckedIn = att.status === 'Pending';
          const updated = {
            ...att,
            status: isNowCheckedIn ? 'Checked In' : 'Pending',
            checkInTime: isNowCheckedIn
              ? new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
              : '—',
          };
          showToast(
            `${att.name} marked as ${updated.status}!`,
            isNowCheckedIn ? 'success' : 'info'
          );
          return updated;
        }
        return att;
      })
    );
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
              <span className="text-xs text-green-700 font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_up</span>
                +14.2% from last cycle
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
                Across {events.length} active events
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
                <span className="text-table-header text-on-surface-variant">Mobile Scanner</span>
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">qr_code_scanner</span>
                </div>
              </div>
              <span className="text-3xl font-extrabold text-on-surface">Online</span>
              <span className="text-xs text-green-700 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                Ready for check-ins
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
                {events.length} Total Events
              </span>
            </div>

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
                  {events.map((event) => {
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
                          <button
                            onClick={() => navigate(`/event/${event.id}`)}
                            className="text-primary hover:text-secondary font-bold text-xs flex items-center gap-1 ml-auto"
                          >
                            <span>View Page</span>
                            <span className="material-symbols-outlined text-sm">open_in_new</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Attendee Live Roster */}
          <div className="mt-12 bg-surface-container-lowest rounded-3xl border border-outline-variant/30 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-headline-md font-bold text-on-surface">Live Check-in Roster</h3>
                <p className="text-sm text-on-surface-variant">
                  Simulate QR ticket scans from the mobile check-in app.
                </p>
              </div>
              <span className="bg-green-50 text-green-700 border border-green-200 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                Scanner Synchronized
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-semibold">
                  <tr>
                    <th className="py-4 px-6">Attendee</th>
                    <th className="py-4 px-6">Event</th>
                    <th className="py-4 px-6">Ticket Code</th>
                    <th className="py-4 px-6">Check-in Time</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Manual Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {attendeeRoster.map((att) => {
                    const isChecked = att.status === 'Checked In';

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
                        <td className="py-4 px-6 text-on-surface-variant text-xs">
                          {att.checkInTime}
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
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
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
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
