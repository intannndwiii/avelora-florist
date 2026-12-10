'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  DoorOpen,
  Eye,
  Flower2,
  Moon,
  ShoppingBag,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

const MENU_ITEMS = [
  { label: 'Flower Bouquet', price: '135K – 365K' },
  { label: 'Money Bouquet', price: '150K – 285K' },
  { label: 'Snack & Choco', price: '135K – 289K' },
  { label: 'Doll & Beauty', price: '198K – 310K' },
  { label: 'Custom Buket Studio', price: 'Mulai 85K' },
];

const ETALASE_CATEGORIES = [
  {
    id: 'flower',
    name: 'Flower',
    price: 'Mulai 135K',
    img: '/images/bouquets/flower-bouquet.jpg',
    desc: 'Rangkaian bunga segar pilihan dengan Korean wrap premium dan kartu ucapan.',
  },
  {
    id: 'money',
    name: 'Money',
    price: 'Mulai 150K',
    img: '/images/bouquets/money-bouquet.jpg',
    desc: 'Susunan uang rapi dengan aksen bunga kering dan pita satin mewah.',
  },
  {
    id: 'snack',
    name: 'Snack',
    price: 'Mulai 135K',
    img: '/images/bouquets/snack-bouquet.jpg',
    desc: 'Kombinasi camilan favorit yang dirangkai manis untuk segala momen.',
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    price: 'Mulai 165K',
    img: '/images/bouquets/chocolate-bouquet.jpg',
    desc: 'Buket cokelat premium dengan sentuhan floral yang romantis.',
  },
  {
    id: 'doll',
    name: 'Doll',
    price: 'Mulai 198K',
    img: '/images/bouquets/flower-bouquet.jpg',
    desc: 'Boneka beruang lembut dipadukan dengan bunga pastel yang manis.',
  },
  {
    id: 'beauty',
    name: 'Beauty',
    price: 'Mulai 210K',
    img: '/images/bouquets/beauty-bouquet.jpg',
    desc: 'Hadiah kecantikan dan parfum pilihan dalam balutan buket eksklusif.',
  },
];

const LORA_TIPS = [
  'Halo! Selamat datang di Avelora. Klik etalase untuk mengintip buket segar kami.',
  'Mau rangkai buket sesuai budget? Klik pintu Workshop di sebelah kanan ya!',
  'Coba klik tombol "Bunyikan Bel" di Meja Kasir untuk memanggil Kak Rani.',
  'Semua pesanan bisa dibayar lewat QRIS, Transfer Bank, atau COD.',
];

function playBellChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1046.5, now);
    osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.85);
  } catch {
    // Ignore audio errors if blocked
  }
}

export default function AveloraStudio3D({ onNavigateZone }) {
  const [tipIndex, setTipIndex] = useState(0);
  const [showLoraTip, setShowLoraTip] = useState(false);
  const [isWarmLight, setIsWarmLight] = useState(false);
  const [bellToast, setBellToast] = useState(false);
  const [isShowcaseOpen, setIsShowcaseOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleRingBell = () => {
    playBellChime();
    setBellToast(true);
    setTimeout(() => setBellToast(false), 3000);
  };

  const goCatalog = () => onNavigateZone?.('catalog');
  const goBuilder = () => onNavigateZone?.('builder');
  const goKasir = () => onNavigateZone?.('kasir-checkout');

  return (
    <section
      className={`relative flex min-h-screen flex-col justify-between overflow-x-hidden transition-colors duration-500 lg:h-screen lg:overflow-hidden ${
        isWarmLight ? 'bg-[#EFE2DC]' : 'bg-[#F6ECE8]'
      }`}
    >
      {/* UNIFIED 3-COLUMN INTERIOR ROOM (WARM BLUSH CREAM STRIPES) */}
      <div
        className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-14 sm:px-6 lg:min-h-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #F6ECE8 0px, #F6ECE8 48px, #EFE2DC 48px, #EFE2DC 96px)',
        }}
      >
        {/* Warm Ambient Glow from Pendant Lamps */}
        <div className="pointer-events-none absolute left-[20%] top-8 h-48 w-48 rounded-full bg-[#FDE68A]/35 blur-3xl" />
        <div className="pointer-events-none absolute right-[20%] top-8 h-48 w-48 rounded-full bg-[#FDE68A]/35 blur-3xl" />

        {/* Hanging Vine Garland & Brass Pendant Lights */}
        <div className="pointer-events-none relative mb-1 h-7 shrink-0 overflow-hidden">
          <svg
            viewBox="0 0 1200 60"
            className="h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,10 Q150,30 300,12 T600,15 T900,12 T1200,16"
              fill="none"
              stroke="#7A9A7E"
              strokeWidth="2"
            />
            {[60, 140, 220, 310, 410, 500, 610, 710, 810, 910, 1020, 1120].map((x, idx) => (
              <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 15 : 19})`}>
                <ellipse cx="-6" cy="4" rx="5.5" ry="3" transform="rotate(-30 -6 4)" fill="#96B59A" />
                <ellipse cx="6" cy="5" rx="5.5" ry="3" transform="rotate(25 6 5)" fill="#7A9A7E" />
                {idx % 3 === 0 && <circle cx="0" cy="9" r="2.5" fill="#E8A598" />}
              </g>
            ))}
            <line x1="250" y1="0" x2="250" y2="28" stroke="#C8A98E" strokeWidth="2" />
            <path d="M234,28 Q250,14 266,28 Z" fill="#C8A98E" />
            <circle cx="250" cy="31" r="3.5" fill="#FEF08A" />
            <line x1="950" y1="0" x2="950" y2="28" stroke="#C8A98E" strokeWidth="2" />
            <path d="M934,28 Q950,14 966,28 Z" fill="#C8A98E" />
            <circle cx="950" cy="31" r="3.5" fill="#FEF08A" />
          </svg>
        </div>

        {/* Bell Toast */}
        {bellToast && (
          <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-white/95 px-5 py-2 text-xs font-semibold text-[#5A3D40] shadow-md">
            🔔 Ting! Kak Rani siap membantu di Meja Kasir.
          </div>
        )}

        {/* 3-COLUMN INTERIOR SCENE (FLUSH TO FLOOR BASELINE) */}
        <div className="grid flex-1 grid-cols-1 items-stretch gap-4 lg:min-h-0 lg:grid-cols-12">
          {/* 1. LEFT COLUMN: PAPAN MENU (TOP) + MEJA KASIR (FLOOR) */}
          <div className="flex flex-col justify-between lg:col-span-3">
            {/* Hanging Papan Menu */}
            <div className="mx-auto w-full max-w-[260px]">
              <div className="mx-auto flex w-28 justify-between px-3">
                <div className="h-2 w-0.5 bg-[#C8A98E]" />
                <div className="h-2 w-0.5 bg-[#C8A98E]" />
              </div>
              <div className="rounded-2xl bg-[#6E474B] p-3 text-[#FAF6F0] shadow-md shadow-[#5A3D40]/15 ring-1 ring-[#C8A98E]/40">
                <div className="border-b border-[#C8A98E]/30 pb-1.5 text-center">
                  <p className="font-serif text-sm font-bold tracking-[0.22em] text-[#F5E6D3]">
                    PAPAN MENU
                  </p>
                  <p className="text-[10px] text-[#E6D5CC]">
                    Avelora Florist · Pesan di sini
                  </p>
                </div>

                <ul className="mt-2 space-y-1 text-[11px]">
                  {MENU_ITEMS.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-2 border-b border-white/10 pb-1 last:border-none"
                    >
                      <span className="font-medium text-[#FAF6F0]">{item.label}</span>
                      <span className="font-semibold text-[#F5E6D3]">{item.price}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={goCatalog}
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C87D7B] px-3 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#B56A68]"
                >
                  <span>Lihat Katalog & Pesan</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Meja Kasir Counter + Rani Standing Behind */}
            <div className="mx-auto mt-2 flex w-full max-w-[260px] flex-col items-center">
              <div className="flex w-full items-end justify-between px-2">
                <svg viewBox="0 0 90 85" className="h-16 w-16 shrink-0" aria-hidden="true">
                  <path d="M22,52 Q22,16 45,16 Q68,16 68,52 L72,82 L18,82 Z" fill="#F2D7D5" />
                  <circle cx="45" cy="40" r="13.5" fill="#FDE6D8" />
                  <circle cx="40" cy="39" r="1.4" fill="#5A3D40" />
                  <circle cx="50" cy="39" r="1.4" fill="#5A3D40" />
                  <path d="M41,45 Q45,48.5 49,45" fill="none" stroke="#C87D7B" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M28,58 L62,58 L65,85 L25,85 Z" fill="#6E474B" />
                  <rect x="35" y="66" width="20" height="8" rx="2" fill="#FAF6F0" />
                  <text x="45" y="72" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill="#5A3D40">
                    RANI
                  </text>
                </svg>

                <div className="mb-1 flex items-end gap-1.5">
                  <div className="rounded-md bg-white/90 px-2 py-0.5 text-center shadow-xs">
                    <div className="mx-auto mb-0.5 h-3 w-3 rounded-xs bg-[#6E474B]/20" />
                    <span className="block text-[7px] font-bold text-[#5A3D40]">QRIS</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsWarmLight((v) => !v)}
                    className="flex flex-col items-center rounded-md bg-white/90 px-2 py-1 text-[8px] font-semibold text-[#5A3D40] shadow-xs transition hover:bg-white"
                  >
                    {isWarmLight ? (
                      <Moon className="mb-0.5 h-3 w-3 text-[#C8A98E]" />
                    ) : (
                      <Sun className="mb-0.5 h-3 w-3 text-[#C8A98E]" />
                    )}
                    <span>{isWarmLight ? 'Malam' : 'Pagi Cerah'}</span>
                  </button>
                </div>
              </div>

              {/* Counter Top Lip */}
              <div className="h-2 w-full rounded-t-md bg-[#FAF6F0] shadow-xs" />

              {/* Counter Body (Dusty Rosewood, flush to floor) */}
              <div className="w-full bg-[#6E474B] px-3.5 py-2.5 text-center text-[#FAF6F0] shadow-md shadow-[#5A3D40]/15">
                <p className="font-serif text-xs font-bold tracking-[0.22em] text-[#F5E6D3]">
                  MEJA KASIR
                </p>
                <p className="text-[10px] text-[#E6D5CC]">QRIS · Transfer · COD</p>

                <div className="mt-2 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={goKasir}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C87D7B] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#B56A68]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Kasir & Checkout</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRingBell}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-1 text-[10px] font-medium text-[#FAF6F0] transition hover:bg-white/20"
                  >
                    <Bell className="h-3 w-3 text-[#F5E6D3]" />
                    <span>Bunyikan Bel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2. CENTER COLUMN: AVELORA SIGN + ARCHED GLASSMORPHISM ETALASE */}
          <div className="flex flex-col items-center justify-between lg:col-span-6">
            {/* AVELORA Sign + Botanical Frames */}
            <div className="flex w-full items-center justify-center gap-3 pt-1">
              <div className="hidden h-14 w-11 flex-col items-center justify-center rounded-t-full bg-white/80 p-1 shadow-xs sm:flex">
                <Flower2 className="h-4 w-4 text-[#C87D7B]" />
                <div className="mt-1 h-2.5 w-0.5 bg-[#7A9A7E]" />
              </div>

              <div className="rounded-2xl bg-[#FFFDF9]/95 px-7 py-2 text-center shadow-md shadow-[#5A3D40]/10 ring-1 ring-[#C8A98E]/40">
                <h1 className="font-serif text-lg font-bold tracking-[0.28em] text-[#5A3D40] sm:text-xl">
                  AVELORA
                </h1>
                <p className="text-[9px] font-semibold tracking-[0.24em] text-[#8C7A6B]">
                  FLORIST & GIFT STUDIO
                </p>
                <button
                  type="button"
                  onClick={() => setIsAboutOpen(true)}
                  className="mt-1 rounded-full bg-[#F6ECE8] px-3 py-0.5 text-[10px] font-semibold text-[#5A3D40] transition hover:bg-[#EFE2DC]"
                >
                  Tentang Avelora
                </button>
              </div>

              <div className="hidden h-14 w-11 flex-col items-center justify-center rounded-t-full bg-white/80 p-1 shadow-xs sm:flex">
                <Sparkles className="h-4 w-4 text-[#C8A98E]" />
                <div className="mt-1 h-2.5 w-0.5 bg-[#7A9A7E]" />
              </div>
            </div>

            {/* ARCHED GLASSMORPHISM ETALASE DISPLAY */}
            <div className="mt-2 flex w-full flex-col overflow-hidden rounded-t-[44px] bg-white/55 shadow-lg shadow-[#5A3D40]/10 ring-1 ring-[#C8A98E]/40 backdrop-blur-md">
              {/* Rack Header */}
              <div className="flex items-center justify-between bg-white/50 px-5 py-1.5">
                <span className="text-[11px] font-semibold text-[#5A3D40]">
                  Etalase Segar · 6 Kategori
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory(null);
                    setIsShowcaseOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#5A3D40] shadow-xs transition hover:bg-white"
                >
                  <Eye className="h-3 w-3 text-[#C87D7B]" />
                  <span>Intip Etalase Dekat</span>
                </button>
              </div>

              {/* Tiered Glass Shelves (3x2) */}
              <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 px-5 py-3 sm:grid-cols-3">
                {ETALASE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsShowcaseOpen(true);
                    }}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    <div className="relative h-20 w-full overflow-hidden rounded-t-full bg-white/70 p-1 shadow-xs transition group-hover:-translate-y-0.5 group-hover:shadow-md xl:h-24">
                      <img
                        src={cat.img}
                        alt={cat.name}
                        className="h-full w-full rounded-t-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-1 text-[11px] font-bold text-[#5A3D40] group-hover:text-[#C87D7B]">
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Rack Base (Dusty Rosewood, EST. 2022) */}
              <div className="flex items-center justify-between bg-[#6E474B] px-6 py-2 text-[#F5E6D3]">
                <span className="font-serif text-[10px] tracking-[0.25em]">AVELORA</span>
                <span className="font-serif text-[10px] tracking-[0.3em]">EST. 2022</span>
              </div>
            </div>
          </div>

          {/* 3. RIGHT COLUMN: CUSTOM BOUQUET STUDIO SIGN + ARCHED DOOR */}
          <div className="flex flex-col items-center justify-between lg:col-span-3">
            <div className="w-full max-w-[260px] rounded-2xl bg-[#FFFDF9]/95 px-4 py-2 text-center shadow-md shadow-[#5A3D40]/10 ring-1 ring-[#C8A98E]/40">
              <p className="font-serif text-xs font-bold tracking-[0.18em] text-[#5A3D40]">
                CUSTOM BOUQUET STUDIO
              </p>
              <p className="mt-0.5 text-[10px] text-[#8C7A6B]">
                Rangkai Buket Sendiri · Mulai 85K
              </p>
            </div>

            {/* Tall Arched Workshop Door */}
            <div className="mt-2 flex w-full max-w-[260px] flex-1 flex-col justify-end">
              <div className="relative flex flex-1 flex-col items-center justify-between rounded-t-[110px] bg-[#6E474B] px-4 pb-4 pt-8 text-center text-[#FAF6F0] shadow-lg shadow-[#5A3D40]/15 ring-1 ring-[#C8A98E]/50">
                <div className="w-full rounded-xl bg-[#FFFDF9]/95 px-3 py-2 text-[#5A3D40] shadow-xs">
                  <p className="font-serif text-[11px] font-bold tracking-[0.18em] text-[#C87D7B]">
                    WORKSHOP OPEN
                  </p>
                  <p className="text-[10px] font-medium text-[#8C7A6B]">
                    Buka · Rangkai Buket
                  </p>
                </div>

                {/* Champagne Gold Handle on Left + "Masuk Studio" Plaque in Center */}
                <div className="relative my-3 flex w-full items-center justify-center">
                  <div className="absolute left-0 h-3 w-6 rounded-full bg-[#C8A98E]" />
                  <button
                    type="button"
                    onClick={goBuilder}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C87D7B] px-4 py-2 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#B56A68]"
                  >
                    <DoorOpen className="h-3.5 w-3.5" />
                    <span>Masuk Studio</span>
                  </button>
                </div>

                <div className="h-8 w-full rounded-lg bg-white/10" />
              </div>

              {/* Integrated Doormat on Floor */}
              <div className="mx-auto w-full rounded-t-xs bg-[#C8A98E] py-0.5 text-center text-[8px] font-bold tracking-[0.25em] text-[#5A3D40]">
                SELAMAT DATANG
              </div>
            </div>
          </div>
        </div>

        {/* LORA MASCOT STANDING FULL-HEIGHT ON FLOOR (NO BLACK OUTLINES) */}
        <div className="relative z-20 mt-2 flex flex-col items-center gap-1 lg:pointer-events-none lg:absolute lg:-bottom-3 lg:right-[21.5%] lg:mt-0">
          {showLoraTip && (
            <button
              type="button"
              onClick={() => setTipIndex((prev) => (prev + 1) % LORA_TIPS.length)}
              className="pointer-events-auto max-w-[190px] rounded-2xl bg-white/95 p-2.5 text-left shadow-md ring-1 ring-[#C8A98E]/40 transition hover:bg-white"
            >
              <p className="text-[10px] leading-snug text-[#5A3D40]">
                <span className="font-bold text-[#C87D7B]">Lora: </span>
                {LORA_TIPS[tipIndex]}
              </p>
              <span className="mt-0.5 block text-[9px] font-medium text-[#8C7A6B]">
                Klik untuk tips berikutnya
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (showLoraTip) setTipIndex((prev) => (prev + 1) % LORA_TIPS.length);
              setShowLoraTip((v) => !v);
            }}
            title="Klik Lora untuk melihat tips"
            className="pointer-events-auto flex flex-col items-center focus:outline-none"
          >
            <svg viewBox="0 0 80 120" className="h-32 w-20 shrink-0 drop-shadow-sm transition hover:scale-105" aria-hidden="true">
              {/* Soft Hair */}
              <circle cx="40" cy="28" r="17" fill="#5A3D40" />
              <circle cx="25" cy="34" r="6.5" fill="#5A3D40" />
              <circle cx="55" cy="34" r="6.5" fill="#5A3D40" />
              {/* Bow */}
              <circle cx="48" cy="13" r="4" fill="#C87D7B" />
              {/* Face */}
              <circle cx="40" cy="31" r="12.5" fill="#FDE6D8" />
              <circle cx="35.5" cy="30" r="1.4" fill="#5A3D40" />
              <circle cx="44.5" cy="30" r="1.4" fill="#5A3D40" />
              <path d="M36.5,35.5 Q40,39 43.5,35.5" fill="none" stroke="#C87D7B" strokeWidth="1.5" strokeLinecap="round" />
              {/* Dress & Apron */}
              <path d="M24,48 L56,48 L62,88 L18,88 Z" fill="#6E474B" />
              <path d="M30,52 L50,52 L52,82 L28,82 Z" fill="#FAF6F0" />
              {/* Legs & Shoes standing on floor */}
              <rect x="33" y="88" width="4.5" height="22" rx="2" fill="#FDE6D8" />
              <rect x="42.5" y="88" width="4.5" height="22" rx="2" fill="#FDE6D8" />
              <ellipse cx="35" cy="111" rx="5.5" ry="3" fill="#C87D7B" />
              <ellipse cx="45" cy="111" rx="5.5" ry="3" fill="#C87D7B" />
              {/* Flower in hand */}
              <circle cx="20" cy="60" r="5" fill="#F9C5B5" />
              <line x1="20" y1="65" x2="20" y2="76" stroke="#7A9A7E" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>

      {/* WARM PASTEL WOODEN FLOOR (#D8C3B8) */}
      <div
        className="h-6 w-full shrink-0 bg-[#D8C3B8]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(110, 71, 75, 0.06) 0px, rgba(110, 71, 75, 0.06) 1px, transparent 1px, transparent 64px)',
        }}
      />

      {/* COMPACT FOOTER INFO */}
      <footer className="relative z-10 bg-[#FFFDF9]/95 px-4 py-1.5 text-center text-[11px] text-[#5C5650]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-[#5A3D40]">AVELORA Florist & Gift Studio</strong> · Buka setiap hari 08.00–20.00 WIB · Same-day delivery siap 2 jam
          </span>
          <span className="text-[#8C7A6B]">
            Lampu: <strong className="text-[#5A3D40]">{isWarmLight ? 'Malam Hangat' : 'Pagi Cerah'}</strong>
          </span>
        </div>
      </footer>

      {/* MODAL: INTIP ETALASE DEKAT */}
      {isShowcaseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#5A3D40]/40 p-4 backdrop-blur-xs">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#FFFDF9] p-6 shadow-xl ring-1 ring-[#C8A98E]/50">
            <button
              type="button"
              onClick={() => setIsShowcaseOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#8C7A6B] hover:bg-[#F6ECE8] hover:text-[#5A3D40]"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-serif text-xl font-bold text-[#5A3D40]">
              {selectedCategory ? `Etalase ${selectedCategory.name}` : 'Etalase Segar Avelora'}
            </h2>
            <p className="mt-1 text-xs text-[#8C7A6B]">
              Pilih kategori buket untuk melihat koleksi lengkap di katalog kami.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(selectedCategory ? [selectedCategory] : ETALASE_CATEGORIES).map((cat) => (
                <div
                  key={cat.id}
                  className="flex gap-3 rounded-2xl bg-[#FAF6F0] p-3 ring-1 ring-[#C8A98E]/30"
                >
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#5A3D40]">{cat.name}</h3>
                        <span className="text-[11px] font-semibold text-[#C87D7B]">
                          {cat.price}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[#5C5650]">{cat.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsShowcaseOpen(false);
                        goCatalog();
                      }}
                      className="mt-2 self-start text-[11px] font-bold text-[#6E474B] underline hover:text-[#C87D7B]"
                    >
                      Lihat di Katalog →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TENTANG AVELORA */}
      {isAboutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#5A3D40]/40 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-3xl bg-[#FFFDF9] p-6 text-center shadow-xl ring-1 ring-[#C8A98E]/50">
            <button
              type="button"
              onClick={() => setIsAboutOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#8C7A6B] hover:bg-[#F6ECE8] hover:text-[#5A3D40]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#6E474B] text-[#F5E6D3]">
              <Flower2 className="h-6 w-6" />
            </div>
            <h2 className="mt-3 font-serif text-xl font-bold tracking-wider text-[#5A3D40]">
              AVELORA
            </h2>
            <p className="text-[11px] font-semibold tracking-widest text-[#8C7A6B]">
              FLORIST & GIFT STUDIO · EST. 2022
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#5C5650]">
              Avelora menghadirkan rangkaian buket bunga segar, buket uang, snack, cokelat,
              boneka, hingga hadiah kecantikan yang dirangkai penuh perhatian untuk setiap
              momen spesial Anda.
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsAboutOpen(false);
                  goCatalog();
                }}
                className="rounded-xl bg-[#C87D7B] px-4 py-2 text-xs font-bold text-white hover:bg-[#B56A68]"
              >
                Jelajahi Katalog
              </button>
              <button
                type="button"
                onClick={() => setIsAboutOpen(false)}
                className="rounded-xl bg-[#F6ECE8] px-4 py-2 text-xs font-semibold text-[#5A3D40] hover:bg-[#EFE2DC]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
