'use client';

import { useEffect, useRef, useState } from 'react';

function CornerFloralSVG({ className }) {
  return (
    <svg
      viewBox="0 0 260 260"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Watercolor Pastel Wash */}
      <circle cx="205" cy="55" r="75" fill="#F5D5D8" fillOpacity="0.45" />
      <circle cx="155" cy="45" r="55" fill="#D5E3F0" fillOpacity="0.55" />
      <circle cx="220" cy="115" r="50" fill="#D5E3F0" fillOpacity="0.45" />

      {/* Gold Botanical Leaves */}
      <g stroke="#C9A96E" strokeWidth="1.2" fill="#E9DEC9" fillOpacity="0.45">
        <path d="M130,30 Q105,15 95,35 Q115,42 130,30 Z" />
        <path d="M115,48 Q88,42 85,62 Q105,62 115,48 Z" />
        <path d="M225,135 Q242,160 222,172 Q212,152 225,135 Z" />
        <path d="M208,150 Q215,178 195,182 Q192,162 208,150 Z" />
        <path d="M175,20 C145,25 120,40 95,58" fill="none" />
        <path d="M235,95 C230,125 218,155 198,180" fill="none" />
      </g>

      {/* Pastel Pink Rose */}
      <g transform="translate(198, 56)">
        <circle cx="0" cy="0" r="24" fill="#F4C7CC" stroke="#C9A96E" strokeWidth="1" />
        <circle cx="0" cy="0" r="16" fill="#EFAEB6" stroke="#C9A96E" strokeWidth="0.9" />
        <path
          d="M-8,-4 C-4,-11 6,-10 8,-3 C10,4 2,10 -5,7 C-10,4 -9,-3 -2,-5 C3,-6 6,-1 3,3"
          stroke="#B87A82"
          strokeWidth="1.2"
          fill="none"
        />
      </g>

      {/* Pastel Blue Blossom 1 */}
      <g transform="translate(152, 42)">
        <circle cx="0" cy="-10" r="9" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="10" cy="-2" r="9" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="6" cy="9" r="9" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="-6" cy="9" r="9" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="-10" cy="-2" r="9" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="0" cy="0" r="4.5" fill="#F5E6C4" stroke="#C9A96E" strokeWidth="0.9" />
      </g>

      {/* Pastel Blue Blossom 2 */}
      <g transform="translate(216, 108)">
        <circle cx="0" cy="-9" r="8" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="9" cy="-2" r="8" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="5" cy="8" r="8" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="-5" cy="8" r="8" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="-9" cy="-2" r="8" fill="#C9DCF0" stroke="#C9A96E" strokeWidth="0.9" />
        <circle cx="0" cy="0" r="4" fill="#F5E6C4" stroke="#C9A96E" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

function LeafBranchSVG({ flip = false }) {
  return (
    <svg
      viewBox="0 0 64 28"
      className={`h-6 w-12 text-[#C9A96E] sm:h-7 sm:w-14 ${flip ? 'scale-x-[-1]' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M58,18 C40,16 24,13 6,10" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M44,15 C39,8 31,7 28,12 C33,15 39,16 44,15 Z"
        fill="#E5D3B3"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M30,13 C25,6 17,5 14,10 C19,13 25,14 30,13 Z"
        fill="#E5D3B3"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M38,16 C34,22 26,24 22,20 C27,17 33,16 38,16 Z"
        fill="#E5D3B3"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M22,13 C18,19 10,21 6,17 C11,14 17,13 22,13 Z"
        fill="#E5D3B3"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export default function AveloraStoryVideo() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const [imgSrc, setImgSrc] = useState('/hero-bouquet.png');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight || 800;
      if (rect.top < windowH * 0.85) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#FAF6EE] px-4 py-16 sm:px-8"
    >
      {/* Soft Pastel Watercolor Corner Glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#F5D5D8]/45 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#D5E3F0]/55 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#D5E3F0]/55 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#F5D5D8]/45 blur-3xl" />

      {/* Botanical Corner Illustrations */}
      <CornerFloralSVG className="pointer-events-none absolute right-2 top-2 z-10 h-44 w-44 sm:right-5 sm:top-5 sm:h-64 sm:w-64" />
      <CornerFloralSVG className="pointer-events-none absolute bottom-2 left-2 z-10 h-44 w-44 rotate-180 sm:bottom-5 sm:left-5 sm:h-64 sm:w-64" />

      {/* Double Gold Page Border Frame */}
      <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C9A96E]/65 sm:inset-6">
        <div className="absolute inset-1.5 rounded-xl border border-[#C9A96E]/35" />
      </div>

      {/* Main Centered Content */}
      <div
        className={`relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center text-center transition-all duration-700 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        {/* Avelora Title with Gold Leaf Branches */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <LeafBranchSVG />
          <h2 className="font-serif text-4xl font-bold tracking-wide text-[#1B2B44] sm:text-6xl">
            Avelora
          </h2>
          <LeafBranchSVG flip />
        </div>

        {/* Gold Dotted Divider */}
        <div className="mt-4 flex items-center gap-2 text-[#C9A96E]">
          <span className="h-[1px] w-12 bg-[#C9A96E]/60 sm:w-16" />
          <span className="text-[10px]">✦</span>
          <span className="h-[1px] w-12 bg-[#C9A96E]/60 sm:w-16" />
        </div>

        {/* Intro Paragraph with Sparkles */}
        <div className="mt-4 flex max-w-xl items-center justify-center gap-3 px-2">
          <span className="hidden text-xs text-[#C9A96E] sm:inline">✦</span>
          <p className="text-xs leading-relaxed text-[#334155] sm:text-sm">
            Setiap rangkaian menyimpan cerita istimewa. Gulir ke bawah untuk menjelajahi katalog
            buket, hadiah custom, dan kisah studio kami di Semarang.
          </p>
          <span className="hidden text-xs text-[#C9A96E] sm:inline">✦</span>
        </div>

        {/* Framed Center Bouquet Showcase */}
        <div className="relative mt-10 flex items-center justify-center">
          {/* Outer Side Leaf Sprigs */}
          <div className="pointer-events-none -mr-2 hidden text-[#C9A96E]/80 sm:block">
            <LeafBranchSVG />
          </div>

          {/* Double Gold Frame with Side Ribbon Accents */}
          <div className="relative w-[290px] sm:w-[350px]">
            {/* Left & Right Curved Gold Ribbon Accents */}
            <div className="pointer-events-none absolute -left-2.5 top-1/2 z-20 h-14 w-3 -translate-y-1/2 rounded-full border border-[#C9A96E] bg-gradient-to-b from-[#EAD9B7] via-[#C9A96E] to-[#EAD9B7] shadow-xs" />
            <div className="pointer-events-none absolute -right-2.5 top-1/2 z-20 h-14 w-3 -translate-y-1/2 rounded-full border border-[#C9A96E] bg-gradient-to-b from-[#EAD9B7] via-[#C9A96E] to-[#EAD9B7] shadow-xs" />

            <div className="rounded-2xl border-2 border-[#C9A96E]/80 bg-[#FFFDF9] p-2.5 shadow-[0_20px_50px_rgba(27,43,68,0.10)]">
              <div className="relative overflow-hidden rounded-xl border border-[#C9A96E]/55 bg-[#F4F7FA]">
                {/* Inner Gold Arch Line */}
                <div className="pointer-events-none absolute inset-x-3 top-2 z-10 h-24 rounded-t-full border-t-2 border-[#C9A96E]/75" />

                <img
                  src={imgSrc}
                  alt="Buket Utama Avelora Florist"
                  onError={() => {
                    if (imgSrc !== '/images/bouquets/flower-bouquet.jpg') {
                      setImgSrc('/images/bouquets/flower-bouquet.jpg');
                    }
                  }}
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Outer Side Leaf Sprig Right */}
          <div className="pointer-events-none -ml-2 hidden text-[#C9A96E]/80 sm:block">
            <LeafBranchSVG flip />
          </div>
        </div>
      </div>
    </section>
  );
}