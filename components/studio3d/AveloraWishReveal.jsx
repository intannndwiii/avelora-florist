"use client";
import React, { useEffect, useRef, useState } from "react";
import { Sparkles, ChevronDown, Heart } from "lucide-react";

export default function AveloraWishReveal() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0); // 0 (sudut layar) -> 1 (menyatu + bentuk love & tulisan)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      setProgress(rawProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fase 1 (0.0 -> 0.62): Bagian buket dari berbagai sudut bergerak menyatu ke tengah
  const assembleT = Math.min(1, progress / 0.62);
  const ease = 1 - Math.pow(1 - assembleT, 3);
  const spread = 1 - ease; // 1 = di sudut-sudut layar, 0 = menyatu di tengah

  // Fase 2 (0.58 -> 1.0): Bentuk LOVE cahaya menggambar & tulisan muncul
  const loveT = Math.max(0, Math.min(1, (progress - 0.58) / 0.37));
  const isAssembled = assembleT >= 0.96;

  return (
    <section
      ref={sectionRef}
      className="relative h-[280vh] w-full bg-gradient-to-b from-[#f7f4ef] via-[#f3ede5] to-[#eae1d5] select-none"
    >
      {/* LAYAR STICKY */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-between py-20 px-4">
        
        {/* PETUNJUK AWAL (Hilang saat mulai di-scroll) */}
        <div
          style={{
            opacity: Math.max(0, 1 - progress * 4.5),
            transform: `translateY(${-progress * 25}px)`,
          }}
          className="z-30 text-center pointer-events-none mt-2"
        >
          <span className="inline-block bg-white/85 border border-[#d8be8f] text-[#243b6b] text-[10px] font-bold uppercase tracking-[0.22em] px-3.5 py-1 rounded-full shadow-xs mb-1.5">
            ✦ Avelora Craft Story ✦
          </span>
          <h2 className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#243b6b]">
            Scroll untuk Merangkai Buket
          </h2>
          <div className="mt-1 flex items-center justify-center gap-1 text-xs text-stone-500 animate-bounce">
            <span>Gulir ke bawah</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        {/* AREA TENGAH: BENTUK LOVE CAHAYA + TULISAN + BUKET MENYATU */}
        <div className="relative flex-1 w-full max-w-2xl flex flex-col items-center justify-center my-auto">
          
          {/* BENTUK LOVE (HATI) CAHAYA & KARTU CERITA (Muncul setelah buket menyatu) */}
          <div
            style={{
              opacity: loveT,
              transform: `translateY(${(1 - loveT) * 24}px) scale(${0.92 + loveT * 0.08})`,
              pointerEvents: loveT > 0.5 ? "auto" : "none",
            }}
            className="relative z-30 w-full max-w-md flex flex-col items-center -mb-6"
          >
            {/* SVG Pita Cahaya Membentuk LOVE di Atas Kartu */}
            <svg
              viewBox="0 0 360 150"
              className="w-64 sm:w-72 h-28 -mb-12 pointer-events-none drop-shadow-[0_0_14px_rgba(244,114,182,0.55)]"
              fill="none"
            >
              <defs>
                <linearGradient id="loveRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f9a8d4" />
                  <stop offset="50%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#93c5fd" />
                </linearGradient>
              </defs>
              {/* Jalur Gambar Bentuk Hati (LOVE) */}
              <path
                d="M 180 132 C 180 132, 75 82, 75 42 C 75 18, 108 8, 134 24 C 154 36, 172 54, 180 66 C 188 54, 206 36, 226 24 C 252 8, 285 18, 285 42 C 285 82, 180 132, 180 132 Z"
                stroke="url(#loveRibbonGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="650"
                strokeDashoffset={(1 - loveT) * 650}
              />
              {/* Simpul Pita di Tengah Atas Love */}
              <circle
                cx="180"
                cy="66"
                r="5"
                fill="#f472b6"
                style={{ opacity: loveT }}
              />
            </svg>

            {/* Kartu Tulisan Avelora */}
            <div className="w-full bg-[#fbf8f3]/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-[0_18px_45px_rgba(140,115,85,0.22)] border-2 border-[#d8be8f]">
              <div className="border border-[#e4cfa8] rounded-xl p-3.5 sm:p-4 text-center">
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold tracking-[0.22em] text-[#c5a367] uppercase mb-1">
                  <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                  <span>Semarang • 24 Januari 2020</span>
                  <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                </div>
                <p className="font-serif text-stone-700 text-xs sm:text-[13.5px] leading-relaxed">
                  Berawal dari studio rangkaian bunga rumahan di{" "}
                  <span className="font-semibold text-[#243b6b]">Semarang</span> pada{" "}
                  <span className="font-semibold text-[#243b6b]">24 Januari 2020</span>,{" "}
                  <span className="font-semibold">Avelora</span> merangkai setiap kelopak
                  segar, lipatan kertas wrapping, dan simpul pita penuh cinta menjadi
                  buket istimewa untuk setiap momenmu.
                </p>
              </div>
            </div>
          </div>

          {/* PANGGUNG BUKET (Komponen terbang dari segala sudut layar) */}
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            
            {/* Cahaya Halo di Belakang Buket */}
            <div
              style={{
                opacity: isAssembled ? 0.95 : ease * 0.3,
                transform: `scale(${0.8 + ease * 0.25})`,
              }}
              className="absolute inset-2 rounded-full bg-gradient-to-tr from-sky-200/80 via-white to-pink-200/80 blur-md"
            />

            {/* 1. SUDUT BAWAH KIRI: Lembaran Wrapping Kiri */}
            <svg
              viewBox="0 0 300 320"
              style={{
                transform: `translate(${-spread * 230}px, ${spread * 130}px) rotate(${-spread * 35}deg)`,
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <polygon points="150,275 52,112 128,82" fill="#9cc2e6" opacity="0.95" />
              <polygon points="150,275 72,155 150,185" fill="#cfe4f7" />
            </svg>

            {/* 2. SUDUT BAWAH KANAN: Lembaran Wrapping Kanan */}
            <svg
              viewBox="0 0 300 320"
              style={{
                transform: `translate(${spread * 230}px, ${spread * 130}px) rotate(${spread * 35}deg)`,
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <polygon points="150,275 248,112 172,82" fill="#89b4de" opacity="0.95" />
              <polygon points="150,275 228,155 150,185" fill="#b9d7f2" />
            </svg>

            {/* 3. TENGAH BAWAH: Kertas Wrapping Tengah & Simpul Pita */}
            <svg
              viewBox="0 0 300 320"
              style={{
                transform: `translateY(${spread * 180}px) scale(${0.85 + ease * 0.15})`,
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <polygon points="150,275 95,68 205,68" fill="#b7d5f2" />
              <polygon points="150,280 112,188 188,188" fill="#e3f0fc" />
              {/* Simpul Pita Pink */}
              <path d="M146 208 L124 258 L136 254 L150 212 Z" fill="#f29cb0" />
              <path d="M154 208 L176 258 L164 254 L150 212 Z" fill="#e8879e" />
              <ellipse cx="132" cy="202" rx="18" ry="10" transform="rotate(-18 132 202)" fill="#f7b2c2" />
              <ellipse cx="168" cy="202" rx="18" ry="10" transform="rotate(18 168 202)" fill="#f7b2c2" />
              <rect x="143" y="196" width="14" height="14" rx="4" fill="#e56d89" />
            </svg>

            {/* 4. SUDUT KIRI ATAS: Mawar & Daun Kiri */}
            <svg
              viewBox="0 0 300 320"
              style={{
                transform: `translate(${-spread * 260}px, ${-spread * 165}px) rotate(${-spread * 40}deg)`,
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <ellipse cx="102" cy="120" rx="18" ry="9" transform="rotate(-35 102 120)" fill="#88b396" />
              <circle cx="90" cy="106" r="5" fill="#ffffff" />
              <circle cx="122" cy="125" r="22" fill="#f7a8b8" />
              <circle cx="122" cy="125" r="14" fill="#f2859c" />
              <circle cx="122" cy="125" r="7" fill="#e56380" />
              <circle cx="132" cy="152" r="19" fill="#fbc2ce" />
              <circle cx="132" cy="152" r="11" fill="#f497aa" />
            </svg>

            {/* 5. SUDUT KANAN ATAS: Mawar & Daun Kanan */}
            <svg
              viewBox="0 0 300 320"
              style={{
                transform: `translate(${spread * 260}px, ${-spread * 165}px) rotate(${spread * 40}deg)`,
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <ellipse cx="198" cy="120" rx="18" ry="9" transform="rotate(35 198 120)" fill="#88b396" />
              <circle cx="210" cy="106" r="5" fill="#ffffff" />
              <circle cx="178" cy="125" r="22" fill="#f7a8b8" />
              <circle cx="178" cy="125" r="14" fill="#f2859c" />
              <circle cx="178" cy="125" r="7" fill="#e56380" />
              <circle cx="168" cy="152" r="19" fill="#fbc2ce" />
              <circle cx="168" cy="152" r="11" fill="#f497aa" />
            </svg>

            {/* 6. TENGAH ATAS: Mawar Utama & Baby Breath Puncak */}
            <svg
              viewBox="0 0 300 320"
              style={{
                transform: `translateY(${-spread * 200}px) scale(${0.85 + ease * 0.15})`,
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <circle cx="134" cy="92" r="5" fill="#ffffff" />
              <circle cx="166" cy="92" r="5" fill="#ffffff" />
              <circle cx="150" cy="112" r="25" fill="#f9b4c2" />
              <circle cx="150" cy="112" r="16" fill="#f07d95" />
              <circle cx="150" cy="112" r="8" fill="#df5573" />
            </svg>

            {/* FOTO BUKET UTUH (Muncul halus begitu semua bagian menyatu di tengah) */}
            <div
              style={{
                opacity: isAssembled ? 1 : 0,
                transform: `scale(${isAssembled ? 1 : 0.9})`,
              }}
              className="relative z-10 w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-white shadow-xl transition-all duration-500"
            >
              <img
                src="/images/bouquets/flower-bouquet.jpg"
                alt="Rangkaian Buket Avelora"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Kilauan Bintang saat Buket Menyatu */}
            {isAssembled && (
              <>
                <Sparkles className="absolute -top-2 right-4 w-5 h-5 text-amber-400 animate-pulse pointer-events-none" />
                <Sparkles className="absolute bottom-2 left-4 w-4 h-4 text-rose-400 animate-pulse pointer-events-none" />
              </>
            )}
          </div>
        </div>

        {/* INDIKATOR PROGRES MERANGKAI DI BAGIAN BAWAH */}
        <div className="flex flex-col items-center gap-1 z-20">
          <div className="w-40 h-1.5 bg-stone-300/70 rounded-full overflow-hidden">
            <div
              style={{ width: `${Math.round(assembleT * 100)}%` }}
              className="h-full bg-gradient-to-r from-[#243b6b] to-[#e05a5a] transition-all duration-75"
            />
          </div>
          <span className="text-[11px] font-medium text-stone-500">
            {isAssembled
              ? "Rangkaian Buket Avelora Selesai ♥"
              : `Merangkai dari tiap sudut... ${Math.round(assembleT * 100)}%`}
          </span>
        </div>

      </div>
    </section>
  );
}