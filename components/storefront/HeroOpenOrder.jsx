'use client';

import { ArrowRight, Flower2 } from 'lucide-react';

export default function HeroOpenOrder({ onExploreCatalog, onOpenStudio }) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_bottom_right,_#CFE3FF_0%,_#E5F0FF_32%,_#F6FAFF_68%,_#FFFFFF_100%)] px-4 pb-12 pt-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Boutique Front Facade Card */}
        <div className="relative overflow-hidden rounded-[2rem] border border-[#DBEAFE] bg-gradient-to-br from-white via-[#F6FAFF] to-[#DCEBFF] p-6 shadow-[0_24px_70px_rgba(30,58,138,0.12)] sm:p-10">
          {/* Top-left Circular Navy Sign + Right Door Canopy */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Side: Circular Sign + Glass Display Window + Ticker */}
            <div className="lg:col-span-8">
              {/* Circular Navy Sign */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-white bg-[#1E3A8A] p-2 text-center text-white shadow-lg ring-4 ring-[#1E3A8A]/90 sm:h-32 sm:w-32">
                  <span className="font-display text-lg font-bold tracking-[0.14em] sm:text-xl">
                    AVELORA
                  </span>
                  <span className="mt-1 text-[7px] font-semibold uppercase tracking-[0.16em] text-[#DBEAFE] sm:text-[8px]">
                    FLORIST &amp; GIFT STUDIO • SEMARANG
                  </span>
                </div>
              </div>

              {/* Glass Display Window */}
              <div className="overflow-hidden rounded-xl border-[6px] border-[#4B423B] bg-gradient-to-b from-[#E5E7EB]/80 to-[#CBD5E1]/70 p-4 shadow-inner">
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {[
                    { img: '/images/bouquets/flower-bouquet.jpg', label: 'Seasonal' },
                    { img: '/images/bouquets/money-bouquet.jpg', label: 'Signature' },
                    { img: '/images/bouquets/snack-bouquet.jpg', label: 'Hand-Tied' },
                    { img: '/images/bouquets/chocolate-bouquet.jpg', label: 'Gift Box' },
                    { img: '/images/bouquets/beauty-bouquet.jpg', label: 'Preserved' },
                  ].map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={onExploreCatalog}
                      className={`group flex flex-col items-center ${idx >= 3 ? 'hidden sm:flex' : ''}`}
                    >
                      <div className="w-full overflow-hidden rounded-lg border border-white/80 bg-white/90 p-1 shadow-md transition group-hover:-translate-y-1">
                        <img
                          src={item.img}
                          alt={item.label}
                          className="aspect-square w-full rounded-md object-cover"
                        />
                      </div>
                      <div className="mt-1.5 h-6 w-4/5 rounded-t-sm bg-gradient-to-b from-white to-[#E2E8F0] shadow-sm" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Frosted Glass Ticker Bar */}
              <div className="mt-4 rounded-xl border border-white/80 bg-white/65 px-4 py-2.5 text-center text-[11px] font-medium text-[#0F172A] shadow-sm backdrop-blur-md sm:text-xs">
                <strong className="font-bold tracking-wide text-[#1E3A8A]">FRESH TODAY:</strong>{' '}
                Seasonal Blooms • Hand-Tied Bouquet • Preserved Box • 08.00 – 20.00 WIB
              </div>
            </div>

            {/* Right Side: Glass Boutique Door with BUKA Sign + Decorative Vases */}
            <div className="flex flex-col items-center justify-end lg:col-span-4">
              <button
                type="button"
                onClick={onOpenStudio}
                className="group relative flex h-72 w-44 flex-col items-center justify-center rounded-t-lg border-[6px] border-[#4B423B] bg-gradient-to-b from-[#94A3B8]/40 via-[#CBD5E1]/35 to-[#64748B]/40 p-4 shadow-xl backdrop-blur-xs transition hover:scale-[1.02] sm:h-80 sm:w-48"
              >
                {/* Hanging BUKA Sign */}
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rotate-45 border-l-2 border-t-2 border-[#FF4D67]" />
                  <span className="-mt-1 rounded-md bg-[#FF4D67] px-5 py-1.5 text-xs font-extrabold tracking-widest text-white shadow-md transition group-hover:bg-[#F43F5E]">
                    BUKA
                  </span>
                </div>
                <span className="mt-2.5 text-[10px] font-bold tracking-[0.2em] text-[#0F172A]/80">
                  SEJAK 2022
                </span>
                <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold text-[#1E3A8A] opacity-0 shadow-sm transition group-hover:opacity-100">
                  <Flower2 className="h-3 w-3" />
                  Masuk Studio
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Centered Coral-Pink CTA */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF4D67] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_10px_25px_rgba(255,77,103,0.35)] transition hover:-translate-y-0.5 hover:bg-[#F43F5E]"
            >
              JELAJAHI KOLEKSI
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
