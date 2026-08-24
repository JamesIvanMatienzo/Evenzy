import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import LocationSection from '../components/LocationSection';
import CommunityHub from '../components/CommunityHub';
import WhosAttending from '../components/WhosAttending';
import TicketSidebar from '../components/TicketSidebar';
import Footer from '../components/Footer';
import { useEvents } from '../context/EventContext';

export default function EventDetailPage() {
  const { id } = useParams();
  const { events } = useEvents();

  const event = events.find((e) => e.id === id) || events[0];

  return (
    <div className="min-w-0 bg-surface font-inter text-on-surface text-body-md min-h-screen flex flex-col">
      <Header />

      <main className="pt-20 flex-1">
        {/* Breadcrumb / Back Navigation Bar */}
        <div className="bg-surface-container-low border-b border-outline-variant/30 py-3 px-4 md:px-margin-desktop">
          <div className="max-w-container-max mx-auto flex items-center justify-between">
            <Link
              to="/discover"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span>Back to Discover</span>
            </Link>

            <span className="text-xs text-on-surface-variant font-medium hidden sm:inline">
              Category: <strong className="text-on-surface">{event.category}</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-col w-full relative">
          {/* Hero */}
          <HeroSection event={event} />

          {/* Main two-column layout */}
          <div className="max-w-container-max mx-auto w-full px-4 md:px-margin-desktop py-section-gap flex flex-col lg:flex-row items-start gap-gutter relative -mt-32 z-10">
            {/* Left: Content sections */}
            <div className="w-full lg:w-[70%] flex flex-col gap-section-gap">
              <AboutSection event={event} />
              <LocationSection event={event} />
              <CommunityHub />
              <WhosAttending />
            </div>

            {/* Right: Sticky ticket sidebar */}
            <TicketSidebar event={event} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
