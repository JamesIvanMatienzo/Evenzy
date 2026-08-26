import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-inverse-surface text-inverse-on-surface mt-section-gap">
      <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-fixed to-secondary-fixed flex items-center justify-center text-primary shadow-md">
                <span className="material-symbols-outlined text-2xl font-bold">confirmation_number</span>
              </div>
              <span className="text-headline-md tracking-tight font-extrabold text-white">
                Evenzy<span className="text-secondary-fixed">.</span>
              </span>
            </Link>
            <p className="text-sm text-inverse-on-surface/70 leading-relaxed">
              Your easy access to any events nearby. Discover, register, and attend events seamlessly with digital QR tickets.
            </p>
          </div>

          {/* Platform */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-inverse-on-surface/50 mb-1">Platform</h4>
            <Link to="/discover" className="text-sm text-inverse-on-surface/80 hover:text-white transition-colors">
              Discover Events
            </Link>
            <Link to="/create-event" className="text-sm text-inverse-on-surface/80 hover:text-white transition-colors">
              Host an Event
            </Link>
            <Link to="/organizer" className="text-sm text-inverse-on-surface/80 hover:text-white transition-colors">
              Organizer Dashboard
            </Link>
            <Link to="/profile" className="text-sm text-inverse-on-surface/80 hover:text-white transition-colors">
              My Tickets
            </Link>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-inverse-on-surface/50 mb-1">Resources</h4>
            <span className="text-sm text-inverse-on-surface/80">Help Center</span>
            <span className="text-sm text-inverse-on-surface/80">Privacy Policy</span>
            <span className="text-sm text-inverse-on-surface/80">Terms of Service</span>
            <span className="text-sm text-inverse-on-surface/80">Contact Us</span>
          </div>

          {/* Stay Connected */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-inverse-on-surface/50 mb-1">Stay Connected</h4>
            <p className="text-sm text-inverse-on-surface/70 leading-relaxed">
              Get the latest event updates and announcements delivered to your inbox.
            </p>
            <div className="flex gap-2 mt-1">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-secondary-fixed transition-all"
              />
              <button className="bg-secondary-fixed text-on-secondary-fixed px-4 py-2 rounded-xl text-xs font-bold hover:opacity-90 transition-opacity shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-inverse-on-surface/50">
            © {currentYear} Evenzy. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-inverse-on-surface/50 hover:text-inverse-on-surface/80 transition-colors cursor-pointer">Privacy</span>
            <span className="text-xs text-inverse-on-surface/50 hover:text-inverse-on-surface/80 transition-colors cursor-pointer">Terms</span>
            <span className="text-xs text-inverse-on-surface/50 hover:text-inverse-on-surface/80 transition-colors cursor-pointer">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
