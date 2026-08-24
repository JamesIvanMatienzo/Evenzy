import React from 'react';

const DEFAULT_HERO_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAZghEnyxQTME3qpco4IbveLe5Uv4sS6h5RAxqnkjfAaj6QFuPQCoTTsVwNu5hsJKsSJZkOzC1lvHX2C3cX70Vm-RxXlM9iOesPBW8UU7pgA2GMuBUC-BtijYFmBhJfCCHlj7daBClukE1rRXgGKoQlSL6uJd5JGNZtSAtn2ZL0N0zJV0Djhfj_Dv3BsXPzCzWUXL1wrYS6-N_Z8Qk6VGiU261mqg6Hqzdg-_ymIs04DwGe_VMi4JxV';

export default function HeroSection({ event }) {
  const bgImage = event?.bannerUrl || DEFAULT_HERO_BG;
  const title = event?.title || "Tech Future Summit '24";
  const date = event?.date || "NOV 12-14, 2024";
  const category = event?.category || "IN-PERSON & VIRTUAL";
  const description =
    event?.subtitle ||
    event?.description ||
    "Architecting the next decade of intelligent systems. Join industry leaders for three days of immersive keynotes, workshops, and high-impact networking.";

  return (
    <div
      className="relative w-full h-[520px] md:h-[600px] overflow-hidden bg-on-surface bg-cover bg-center"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      {/* Gradient overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full">
        <div className="max-w-container-max mx-auto px-4 md:px-margin-desktop pb-section-gap">
          <div className="max-w-2xl flex flex-col gap-6">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-primary/90 text-white px-4 py-1.5 rounded-full text-label-caps font-bold backdrop-blur-sm shadow-md">
                {date}
              </span>
              <span className="bg-surface-variant/90 text-on-surface-variant px-4 py-1.5 rounded-full text-label-caps font-bold backdrop-blur-sm">
                {category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-display-lg-mobile md:text-display-lg text-on-surface font-extrabold drop-shadow-md">
              {title}
            </h1>

            {/* Description */}
            <p className="text-body-lg text-on-surface-variant max-w-xl drop-shadow-sm line-clamp-3">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
