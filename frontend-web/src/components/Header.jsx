import React from 'react';

const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAKASe16NoyoaNsB-BuGdtywd1l5MlTPMs-txp6SPa8dEUz_5-S2a0V1J3DzcuDQTuplyzZOe61IfE8gkGB6Vc0hhfse_SuSKzLykqtiVvI6XL6rbJxmoMgnSGI1hGNLLDxJCiip1a51652wkpY3DEboawIcu8V0fwdeavaIKlQlR6KLTBDS5uBJYXNChhNh7XgBuRllTUH_tQRWU3hRcEgIRD0JmIaM6WVZVibYPOFfxJ8pJ1584p8';

const PROFILE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARSFSolZFJo3ynTA4XJ2ZCit7173QonSQDvhIjWVasimZ34BA5if5fvap3yE1lv79JCGQPXYIZrox_gXXQKxTrdO92GKJuGUoec7lL6F8ipeo_V5lmkChbL7Vo1NOJioffPFMRlSEOaTpEH0MpEa1CE9VDHOzw4gMc9E_-6oYH8zo6nNNq6W4M3FlJk_kFIbTyBVdk3ID2reMVcS8DqVzJqb7OS6blhYM1qzc282E9GQ6OLj1P6dEt';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 max-w-container-max mx-auto px-margin-desktop flex items-center justify-between gap-gutter">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <img
              alt="Eventzy Logo"
              className="h-8 w-auto object-contain"
              src={LOGO_URL}
            />
            <span className="text-headline-md text-primary tracking-tight">
              Eventzy
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-primary font-bold transition-colors"
            >
              Discover
            </a>
            <a
              href="#"
              className="text-body-md text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Host an Event
            </a>
          </nav>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-md relative hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
            search
          </span>
          <input
            className="w-full bg-surface-container-low border border-outline-variant rounded-xl py-2 pl-10 pr-4 focus:outline-none focus:border-primary transition-colors"
            placeholder="Search events..."
            type="text"
          />
        </div>

        {/* Right: CTA + Profile */}
        <div className="flex items-center gap-6">
          <button className="bg-secondary text-on-secondary px-6 py-2.5 rounded-xl text-label-caps font-bold hover:shadow-lg transition-all">
            CREATE EVENT
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant">
            <img
              alt="Profile"
              className="w-full h-full object-cover"
              src={PROFILE_URL}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
