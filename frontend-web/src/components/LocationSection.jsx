import React from 'react';

const MAP_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCK0KHr6acm8B3nrniN0BhtwwzMUOckOwRbIs7YICqjfeMiY5Tu9HkwTeK2W0I4KFWev2se7tybSNu85u0sqPIXIPwZAXmlHKmiNBh4GolNoLFhybJDuL5iKe3EkDZajgkOt3JcvkPKUKfzrOUt5zMHe3eoVgeW4FuJPFYagoCWCWdNfzFulnvFB4-zPX44Lq6I2PFRF_yC8P9Do5Z_USclVajXKKO6cl4IKMQt7eOjhs5kngu0WS7G';

export default function LocationSection() {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-headline-md text-on-surface">Location &amp; Venue</h2>
      <div className="relative w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-md group">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url('${MAP_BG}')` }}
        />
        <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 bg-surface-container-lowest/95 backdrop-blur-md rounded-2xl p-4 md:p-6 shadow-lg flex justify-between items-center">
          <div>
            <h3 className="text-body-lg text-on-surface font-bold">
              Moscone Center West
            </h3>
            <p className="text-body-md text-on-surface-variant mt-1">
              800 Howard St, San Francisco, CA 94103
            </p>
          </div>
          <button className="w-12 h-12 rounded-full bg-surface text-primary flex items-center justify-center shadow-sm hover:bg-surface-variant transition-colors shrink-0">
            <span className="material-symbols-outlined">directions</span>
          </button>
        </div>
      </div>
    </section>
  );
}
