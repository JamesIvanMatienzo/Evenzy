import React, { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEvents } from '../context/EventContext';

const CATEGORIES = ['All', 'Technology', 'AI & ML', 'Web3', 'Design', 'GreenTech'];
const SORT_OPTIONS = [
  { value: 'date-asc', label: 'Date (Soonest)' },
  { value: 'date-desc', label: 'Date (Latest)' },
  { value: 'price-asc', label: 'Price (Low → High)' },
  { value: 'price-desc', label: 'Price (High → Low)' },
  { value: 'popularity', label: 'Most Popular' },
];

export default function DiscoveryPage() {
  const { events, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useEvents();
  const navigate = useNavigate();
  const resultsRef = useRef(null);
  const [sortBy, setSortBy] = useState('date-asc');

  const filteredEvents = useMemo(() => {
    const filtered = events.filter((event) => {
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case 'date-asc':
        sorted.sort((a, b) => (a.startDate || a.date || '').localeCompare(b.startDate || b.date || ''));
        break;
      case 'date-desc':
        sorted.sort((a, b) => (b.startDate || b.date || '').localeCompare(a.startDate || a.date || ''));
        break;
      case 'price-asc':
        sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price-desc':
        sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'popularity':
        sorted.sort((a, b) => (b.registeredCount || 0) - (a.registeredCount || 0));
        break;
      default:
        break;
    }
    return sorted;
  }, [events, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="min-w-0 bg-surface font-inter text-on-surface text-body-md min-h-screen flex flex-col">
      <Header />

      <main className="pt-20 flex-1">
        {/* Discovery Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary to-primary-container text-white py-16 md:py-24 px-4 md:px-margin-desktop">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
          <div className="max-w-container-max mx-auto relative z-10 flex flex-col items-center text-center">
            <span className="bg-secondary-fixed/20 text-secondary-fixed text-xs uppercase font-bold tracking-widest px-4 py-1.5 rounded-full mb-4 border border-secondary-fixed/30 backdrop-blur-sm">
              Explore 2024 - 2025 Tech Ecosystem
            </span>
            <h1 className="text-display-lg-mobile md:text-display-lg font-extrabold max-w-3xl text-white tracking-tight leading-tight">
              Discover Extraordinary Events &amp; Conferences
            </h1>
            <p className="text-body-lg text-white/80 max-w-2xl mt-4 font-normal">
              Browse world-class keynotes, hackathons, workshops, and builder mixers. Instant seat reservation and digital QR tickets.
            </p>

            {/* Quick Hero Search */}
            <div className="mt-8 w-full max-w-2xl bg-white/10 p-2 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl flex flex-col sm:flex-row gap-2">
              <div className="flex-1 relative flex items-center">
                <span className="material-symbols-outlined text-white/70 absolute left-4 text-xl">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by keyword, city, or topic..."
                  className="w-full bg-white/10 text-white placeholder:text-white/60 pl-12 pr-4 py-3.5 rounded-xl text-sm focus:outline-none focus:bg-white/20 transition-all"
                />
              </div>
              <button
                onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-secondary text-on-secondary px-8 py-3.5 rounded-xl font-bold hover:bg-secondary-container transition-all flex items-center justify-center gap-2 shadow-md shrink-0"
              >
                <span>Find Events</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === category
                      ? 'bg-white text-primary shadow-lg scale-105'
                      : 'bg-white/10 text-white/90 hover:bg-white/20 border border-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Events Grid Section */}
        <section ref={resultsRef} className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-12 md:py-16">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h2 className="text-headline-md font-bold text-on-surface">
                {selectedCategory === 'All' ? 'All Upcoming Events' : `${selectedCategory} Events`}
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-outline">sort</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/50 rounded-xl px-3 py-2 text-xs text-on-surface font-medium focus:outline-none focus:border-primary transition-all cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <Link
                to="/create-event"
                className="hidden sm:flex items-center gap-2 text-secondary font-bold text-sm hover:underline"
              >
                <span>Host your own event</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="bg-surface-container-low rounded-3xl p-12 text-center flex flex-col items-center justify-center border border-outline-variant/30">
              <span className="material-symbols-outlined text-5xl text-outline mb-3">
                event_busy
              </span>
              <h3 className="text-headline-md font-bold text-on-surface">No events found</h3>
              <p className="text-sm text-on-surface-variant max-w-md mt-2">
                We couldn't find any events matching "{searchQuery}". Try searching with different keywords or reset your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-6 px-6 py-2.5 rounded-xl bg-primary text-on-primary font-medium hover:bg-primary-container transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => {
                const percentFull = Math.min(
                  100,
                  Math.round(((event.registeredCount || 0) / (event.capacity || 1000)) * 100)
                );

                return (
                  <div
                    key={event.id}
                    className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col group"
                  >
                    {/* Event Banner */}
                    <div className="relative h-48 w-full overflow-hidden bg-surface-container">
                      <img
                        src={event.bannerUrl}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-primary/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                          {event.category}
                        </span>
                      </div>

                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-on-surface font-extrabold text-sm px-3.5 py-1 rounded-xl shadow-md">
                        {event.price === 0 ? 'Free' : `$${event.price}`}
                      </div>

                      <div className="absolute bottom-3 left-4 text-white flex items-center gap-1.5 text-xs font-semibold">
                        <span className="material-symbols-outlined text-sm text-secondary-fixed">
                          calendar_today
                        </span>
                        <span>{event.date}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                          {event.title}
                        </h3>
                        <p className="text-sm text-on-surface-variant line-clamp-2 mt-2 leading-relaxed">
                          {event.description}
                        </p>
                      </div>

                      {/* Location & Time */}
                      <div className="flex flex-col gap-1.5 text-xs text-on-surface-variant/80 border-t border-outline-variant/20 pt-3">
                        <div className="flex items-center gap-2 truncate">
                          <span className="material-symbols-outlined text-sm text-primary shrink-0">
                            location_on
                          </span>
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm text-outline shrink-0">
                            schedule
                          </span>
                          <span>{event.time}</span>
                        </div>
                      </div>

                      {/* Capacity Progress Bar */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[11px] text-on-surface-variant font-medium">
                          <span>{event.registeredCount || 0} registered</span>
                          <span className="font-bold text-secondary">{percentFull}% filled</span>
                        </div>
                        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                            style={{ width: `${percentFull}%` }}
                          />
                        </div>
                      </div>

                      {/* Action */}
                      <button
                        onClick={() => navigate(`/event/${event.id}`)}
                        className="w-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-primary font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm border border-outline-variant/40 hover:border-primary group/btn cursor-pointer"
                      >
                        <span>View Details &amp; Register</span>
                        <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
