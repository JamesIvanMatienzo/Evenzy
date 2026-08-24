import React, { useState, useMemo } from 'react';
import ReserveModal from './ReserveModal';

const FEES = 14.5;

export default function TicketSidebar({ event }) {
  const [qty, setQty] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fallback if no event prop is passed
  const basePrice = event ? event.price : 199;
  const subtotal = useMemo(() => qty * basePrice, [qty, basePrice]);
  const total = useMemo(() => subtotal + FEES, [subtotal]);

  const updateQty = (change) => {
    setQty((prev) => Math.max(1, Math.min(10, prev + change)));
  };

  const currentEvent = event || {
    id: 'tech-future-summit-24',
    title: "Tech Future Summit '24",
    price: 199,
    date: 'Oct 24-26, 2024',
    location: 'Moscone Center, San Francisco, CA',
  };

  return (
    <>
      <div className="w-full lg:w-[30%]">
        <div className="sticky top-[120px] bg-surface-container-lowest rounded-3xl shadow-xl p-6 md:p-8 flex flex-col gap-6 border border-outline-variant/30">
          {/* Pricing header */}
          <div className="flex flex-col gap-1">
            <h3 className="text-headline-md text-on-surface">General Admission</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-display-lg text-primary tracking-tight">
                ${basePrice}
              </span>
              <span className="text-body-md text-on-surface-variant">
                / ticket
              </span>
            </div>
            <p className="text-sm text-error mt-2 font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                local_fire_department
              </span>
              Limited seats remaining
            </p>
          </div>

          <div className="h-px w-full bg-outline-variant/30" />

          {/* Quantity selector */}
          <div className="flex flex-col gap-4">
            <label className="text-table-header text-on-surface">Quantity</label>
            <div className="flex items-center justify-between bg-surface-container-low rounded-xl p-2 shadow-inner">
              <button
                onClick={() => updateQty(-1)}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="text-headline-md text-on-surface w-12 text-center">
                {qty}
              </span>
              <button
                onClick={() => updateQty(1)}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="bg-surface-variant/30 rounded-xl p-4 flex flex-col gap-2">
            <div className="flex justify-between text-body-md text-on-surface-variant">
              <span>Subtotal</span>
              <span className="font-medium text-on-surface">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-body-md text-on-surface-variant">
              <span>Taxes &amp; Fees</span>
              <span className="font-medium text-on-surface">
                ${FEES.toFixed(2)}
              </span>
            </div>
            <div className="h-px w-full bg-outline-variant/30 my-2" />
            <div className="flex justify-between text-body-lg text-on-surface font-bold">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-secondary text-on-secondary py-4 rounded-xl text-table-header font-bold shadow-md hover:shadow-lg hover:bg-secondary/90 transition-all active:scale-[0.98] mt-2 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Reserve Spot
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>

          <p className="text-center text-xs text-on-surface-variant/70 mt-2">
            Instant digital ticket &amp; QR pass generation. Cancel anytime.
          </p>
        </div>
      </div>

      <ReserveModal
        event={currentEvent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
