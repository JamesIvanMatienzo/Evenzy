import React from 'react';

export default function AboutSection() {
  return (
    <section className="bg-surface-container-lowest rounded-3xl p-6 md:p-12 shadow-xl flex flex-col gap-8">
      <div>
        <h2 className="text-headline-md text-on-surface mb-4">
          About the Summit
        </h2>
        <div className="text-body-md text-on-surface-variant space-y-4">
          <p>
            The Tech Future Summit is the premier gathering for engineers,
            product architects, and visionaries building tomorrow's
            infrastructure. This year's focus is on generative AI integration,
            sustainable compute, and decentralized architectures.
          </p>
          <p>
            Expect deep-dive technical sessions, hands-on labs with emerging
            frameworks, and candid discussions on the ethical implications of
            autonomous systems at scale.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 relative before:absolute before:top-0 before:left-0 before:w-full before:h-[1px] before:bg-outline-variant/30">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary">mic</span>
          </div>
          <div>
            <h3 className="text-body-lg text-on-surface mb-1 font-bold">
              40+ Speakers
            </h3>
            <p className="text-body-md text-on-surface-variant">
              Global tech leaders
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-secondary">
              handshake
            </span>
          </div>
          <div>
            <h3 className="text-body-lg text-on-surface mb-1 font-bold">
              Networking
            </h3>
            <p className="text-body-md text-on-surface-variant">
              Curated 1:1 sessions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
