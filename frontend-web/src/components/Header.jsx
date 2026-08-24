import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useEvents } from '../context/EventContext';

export default function Header() {
  const { currentUser, searchQuery, setSearchQuery, tickets } = useEvents();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const profileDropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== '/discover' && location.pathname !== '/') {
      navigate('/discover');
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/20">
      <div className="h-20 max-w-container-max mx-auto px-4 md:px-margin-desktop flex items-center justify-between gap-4 md:gap-gutter">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-6 lg:gap-10">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl font-bold">confirmation_number</span>
            </div>
            <div className="flex flex-col">
              <span className="text-headline-md text-primary tracking-tight font-extrabold flex items-center">
                Evenzy<span className="text-secondary">.</span>
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <NavLink
              to="/discover"
              className={({ isActive }) =>
                `text-body-md font-medium transition-colors ${
                  isActive || location.pathname === '/'
                    ? 'text-primary font-bold border-b-2 border-primary pb-0.5'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              Discover
            </NavLink>
            <NavLink
              to="/organizer"
              className={({ isActive }) =>
                `text-body-md font-medium transition-colors ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary pb-0.5'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              Host an Event
            </NavLink>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `text-body-md font-medium transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary pb-0.5'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              <span>My Tickets</span>
              {tickets.length > 0 && (
                <span className="bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {tickets.length}
                </span>
              )}
            </NavLink>
          </nav>
        </div>

        {/* Center: Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-md relative hidden md:block"
        >
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (location.pathname !== '/discover' && location.pathname !== '/') {
                navigate('/discover');
              }
            }}
            placeholder="Search tech conferences, hackathons, mixers..."
            className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl py-2 pl-10 pr-4 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-sm">cancel</span>
            </button>
          )}
        </form>

        {/* Right: CTA + Profile + Mobile Hamburger */}
        <div className="flex items-center gap-3 md:gap-5">
          <Link
            to="/create-event"
            className="hidden sm:flex items-center gap-1.5 bg-secondary text-on-secondary px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider hover:bg-secondary-container hover:shadow-md transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">add_circle</span>
            CREATE EVENT
          </Link>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileDropdownRef}>
            <button
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-label="User Profile"
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-outline-variant/60 hover:border-secondary transition-all p-0.5 focus:outline-none focus:ring-2 focus:ring-secondary/30"
            >
              <img
                alt={currentUser.name}
                className="w-full h-full rounded-full object-cover"
                src={currentUser.avatar}
              />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-72 bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/40 py-2 z-50 animate-fade-in">
                <div className="px-4 py-3 border-b border-outline-variant/20 flex items-center gap-3">
                  <img
                    alt={currentUser.name}
                    className="w-10 h-10 rounded-full object-cover border border-outline-variant/40"
                    src={currentUser.avatar}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-on-surface truncate">
                      {currentUser.name}
                    </span>
                    <span className="text-xs text-on-surface-variant truncate">
                      {currentUser.email}
                    </span>
                  </div>
                </div>

                <div className="py-1">
                  <Link
                    to="/profile"
                    className="flex items-center justify-between px-4 py-2.5 text-sm text-on-surface hover:bg-surface-container-low transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-base text-primary">
                        badge
                      </span>
                      My Digital Tickets
                    </span>
                    <span className="bg-primary/10 text-primary font-bold text-xs px-2 py-0.5 rounded-full">
                      {tickets.length}
                    </span>
                  </Link>

                  <Link
                    to="/organizer"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-on-surface hover:bg-surface-container-low transition-colors"
                  >
                    <span className="material-symbols-outlined text-base text-secondary">
                      dashboard
                    </span>
                    Organizer Dashboard
                  </Link>

                  <Link
                    to="/create-event"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-on-surface hover:bg-surface-container-low transition-colors"
                  >
                    <span className="material-symbols-outlined text-base text-secondary">
                      add_box
                    </span>
                    Create New Event
                  </Link>
                </div>

                <div className="pt-1 border-t border-outline-variant/20">
                  <button
                    onClick={() => {
                      setIsProfileOpen(false);
                      navigate('/profile');
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors flex items-center gap-2.5"
                  >
                    <span className="material-symbols-outlined text-base text-outline">
                      settings
                    </span>
                    Account Settings
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-outline-variant/30 px-6 py-5 flex flex-col gap-4 animate-fade-in shadow-xl">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events..."
              className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl py-2.5 pl-10 pr-4 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
            />
          </form>

          <nav className="flex flex-col gap-2">
            <NavLink
              to="/discover"
              className={({ isActive }) =>
                `px-3 py-2 rounded-xl text-base font-medium transition-colors ${
                  isActive || location.pathname === '/'
                    ? 'bg-primary/10 text-primary font-bold'
                    : 'text-on-surface hover:bg-surface-container'
                }`
              }
            >
              Discover Events
            </NavLink>
            <NavLink
              to="/organizer"
              className={({ isActive }) =>
                `px-3 py-2 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary font-bold'
                    : 'text-on-surface hover:bg-surface-container'
                }`
              }
            >
              Organizer Dashboard
            </NavLink>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `px-3 py-2 rounded-xl text-base font-medium flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary font-bold'
                    : 'text-on-surface hover:bg-surface-container'
                }`
              }
            >
              <span>My Tickets</span>
              {tickets.length > 0 && (
                <span className="bg-secondary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {tickets.length}
                </span>
              )}
            </NavLink>
            <Link
              to="/create-event"
              className="mt-2 bg-secondary text-on-secondary px-4 py-3 rounded-xl text-center font-bold tracking-wider hover:bg-secondary-container transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">add_circle</span>
              CREATE EVENT
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
