'use client';

import { useEffect, useRef, useState } from 'react';
import { Flower2, Sparkles } from 'lucide-react';

export default function AveloraStoryVideo() {
  const sectionRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [imgSrc, setImgSrc] = useState('/hero-bouquet.png');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight || 800;
      // Trigger reveal once the section is scrolled partway into view
      if (rect.top < windowH * 0.35) {
        setIsRevealed(true);
      } else if (rect.top > windowH * 0.75) {
        setIsRevealed(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      onClick={() => setIsRevealed((v) => !v)}
      className="relative flex min-h-[92vh] cursor-pointer flex-col items-center justify-between overflow-hidden bg-[#F7F3EE] pt-14"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 45%, rgba(255, 253, 249, 0.75) 0%, rgba(247, 243, 238, 0.25) 60%, rgba(215, 200, 185, 0.38) 100%), repeating-linear-gradient(90deg, rgba(180, 155, 130, 0.06) 0px, rgba(180, 155, 130, 0.06) 2px, transparent 2px, transparent 56px)',
      }}
    >
      {/* Floating Delicate Petals / Sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Flower2
          className="absolute left-[14%] top-[24%] h-6 w-6 animate-bounce text-[#E8A598]/60"
          style={{ animationDuration: '4.2s' }}
        />
        <Sparkles
          className="absolute right-[18%] top-[28%] h-5 w-5 animate-pulse text-[#C8A96A]/70"
          style={{ animationDuration: '3s' }}
        />
        <Flower2
          className="absolute left-[22%] bottom-[32%] h-5 w-5 animate-bounce text-[#F2B5D4]/60"
          style={{ animationDuration: '5s' }}
        />
        <Flower2
          className="absolute right-[20%] bottom-[35%] h-6 w-6 animate-bounce text-[#E8A598]/55"
          style={{ animationDuration: '4.6s' }}
        />
      </div>

      {/* TOP AREA: Initial Title OR Revealed Greeting Card */}
      <div className="relative z-20 mx-auto flex min-h-[240px] w-full max-w-2xl items-center justify-center px-4 text-center sm:min-h-[260px]">
        {/* Initial Title (Scroll 0%) */}
        <div
          className={`absolute inset-x-4 flex flex-col items-center transition-all duration-700 ease-out ${
            isRevealed
              ? 'pointer-events-none -translate-y-8 opacity-0'
              : 'translate-y-0 opacity-100'
          }`}
        >
          <h2 className="font-serif text-4xl font-bold italic tracking-wide text-[#1E3A5F] sm:text-5xl">
            Unwrap Your Story
          </h2>
          <p className="mt-3 text-[11px] font-semibold tracking-[0.26em] text-[#8C7A6B] uppercase">
            GULIR PERLAHAN UNTUK MERANGKAI BUKET AVELORA
          </p>
        </div>

        {/* Revealed Greeting Card (Double Border, Ribbon Bow, EST. 2022) */}
        <div
          className={`relative w-full max-w-lg transition-all duration-700 ease-out ${
            isRevealed
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-6 scale-95 opacity-0'
          }`}
        >
          {/* Satin Ribbon Bow at Top Center */}
          <div className="pointer-events-none absolute -top-4 left-1/2 z-20 -translate-x-1/2">
            <svg viewBox="0 0 64 28" className="h-7 w-16 drop-shadow-xs" aria-hidden="true">
              <path d="M32,14 C16,2 8,20 30,17 Z" fill="#F4A896" stroke="#C8A96A" strokeWidth="1.2" />
              <path d="M32,14 C48,2 56,20 34,17 Z" fill="#F4A896" stroke="#C8A96A" strokeWidth="1.2" />
              <circle cx="32" cy="15" r="4" fill="#E88D72" />
            </svg>
          </div>

          {/* Small Round EST. 2022 Badge at Top-Right */}
          <div className="absolute -right-3 -top-3 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C8A96A] bg-[#FAF6F0] text-center shadow-sm">
            <span className="text-[8px] font-bold leading-tight tracking-wider text-[#1E3A5F]">
              EST.
              <br />
              2022
            </span>
          </div>

          {/* Outer & Inner Double Border */}
          <div className="rounded-3xl border-2 border-[#C8A96A]/80 bg-[#FFFDF9]/95 p-1.5 shadow-xl">
            <div className="rounded-[20px] border border-[#F4A896]/70 px-6 py-5 sm:px-8 sm:py-6">
              <h3 className="font-serif text-3xl font-bold italic text-[#1E3A5F]">
                Avelora
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Setiap rangkaian menyimpan cerita istimewa. Gulir ke bawah untuk menjelajahi katalog
                buket, hadiah custom, dan kisah studio kami di Semarang.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM CENTER: LARGE HERO BOUQUET IMAGE + RISING GLOW */}
      <div className="relative z-10 mt-4 flex w-full items-end justify-center px-4">
        {/* Soft Rising Light Glow */}
        <div
          className={`pointer-events-none absolute bottom-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#F9C5B5]/60 via-[#FDE68A]/50 to-transparent blur-2xl transition-all duration-1000 ${
            isRevealed ? 'scale-125 opacity-100' : 'scale-75 opacity-0'
          }`}
        />

        <img
          src={imgSrc}
          alt="Buket Utama Avelora Florist"
          onError={() => {
            if (imgSrc !== '/images/bouquets/flower-bouquet.jpg') {
              setImgSrc('/images/bouquets/flower-bouquet.jpg');
            }
          }}
          className="relative z-10 w-[340px] rounded-t-3xl object-contain drop-shadow-[0_18px_28px_rgba(30,58,95,0.18)] transition-transform duration-700 sm:w-[440px] lg:w-[500px]"
        />
      </div>
    </section>
  );
}
