import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import LocationSection from '../components/LocationSection';
import CommunityHub from '../components/CommunityHub';
import WhosAttending from '../components/WhosAttending';
import TicketSidebar from '../components/TicketSidebar';
import Footer from '../components/Footer';

export default function EventDetailPage() {
  return (
    <div className="min-w-0 bg-surface font-inter text-on-surface text-body-md">
      <Header />

      <main className="pt-20">
        <div className="flex flex-col w-full relative">
          {/* Hero */}
          <HeroSection />

          {/* Main two-column layout */}
          <div className="max-w-container-max mx-auto w-full px-4 md:px-margin-desktop py-section-gap flex flex-col lg:flex-row items-start gap-gutter relative -mt-32 z-10">
            {/* Left: Content sections */}
            <div className="w-full lg:w-[70%] flex flex-col gap-section-gap">
              <AboutSection />
              <LocationSection />
              <CommunityHub />
              <WhosAttending />
            </div>

            {/* Right: Sticky ticket sidebar */}
            <TicketSidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
