import React from 'react';

export default function AboutSection({ event }) {
  const description =
    event?.description ||
    "The premier gathering for engineers, product architects, and visionaries building tomorrow's infrastructure. Expect deep-dive technical sessions, hands-on labs with emerging frameworks, and candid discussions.";

  return (
    <section className="bg-surface-container-lowest rounded-3xl p-6 md:p-12 shadow-xl flex flex-col gap-8 border border-outline-variant/30">
      <div>
        <h2 className="text-headline-md text-on-surface mb-4 font-bold">
          About this Event
        </h2>
        <div className="text-body-md text-on-surface-variant space-y-4 leading-relaxed">
          <p>{description}</p>
          <p>
            Connect with like-minded pioneers, explore cutting-edge implementations,
            and participate in live interactive breakout sessions.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 relative before:absolute before:top-0 before:left-0 before:w-full before:h-[1px] before:bg-outline-variant/30">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-container/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary">mic</span>
          </div>
          <div>
            <h3 className="text-body-lg text-on-surface mb-0.5 font-bold">
              Keynote Speakers
            </h3>
            <p className="text-body-md text-on-surface-variant">
              Industry leaders &amp; domain pioneers
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-secondary">
              handshake
            </span>
          </div>
          <div>
            <h3 className="text-body-lg text-on-surface mb-0.5 font-bold">
              Executive Networking
            </h3>
            <p className="text-body-md text-on-surface-variant">
              Curated 1:1 builder mixers &amp; lounges
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
