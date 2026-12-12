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
} from 'lucide-react';

const MENU_ITEMS = [
  { label: 'Flower Bouquet', price: '135K – 365K' },
  { label: 'Money Bouquet', price: '150K – 285K' },
  { label: 'Snack & Choco', price: '135K – 289K' },
  { label: 'Doll & Beauty', price: '198K – 310K' },
  { label: 'Custom Buket Studio', price: 'Mulai 85K' },
];

const SHOWCASE_ITEMS = [
  { id: 'flower', name: 'Flower', img: '/images/bouquets/Buket Bunga Nuansa Biru.jpg' },
  { id: 'money', name: 'Money', img: '/images/bouquets/birthday-bouquet.jpg' },
  { id: 'snack', name: 'Snack', img: '/images/bouquets/Buket bumbu dapur.jpg' },
  { id: 'chocolate', name: 'Chocolate', img: '/images/bouquets/birthday-bouquet.jpg' },
  { id: 'doll', name: 'Doll', img: '/images/bouquets/anniversary-bouquet.svg' },
  { id: 'beauty', name: 'Beauty', img: '/images/bouquets/beauty-bouquet.jpg' },
];

export default function AveloraStudio3D({ onNavigateZone }) {
  const [isWarmLight, setIsWarmLight] = useState(false);
  const [bellToast, setBellToast] = useState(false);

  const goCatalog = () => onNavigateZone && onNavigateZone('catalog');
  const goBuilder = () => onNavigateZone && onNavigateZone('builder');
  const goKasir = () => onNavigateZone && onNavigateZone('cart');

  const handleRingBell = () => {
    setBellToast(true);
    setTimeout(() => setBellToast(false), 2200);
  };

  return (
    <section
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-hidden pt-20 select-none"
      style={{
        backgroundImage: isWarmLight
          ? 'repeating-linear-gradient(90deg, #F5EFE6 0px, #F5EFE6 48px, #EFE5D8 48px, #EFE5D8 96px)'
          : 'repeating-linear-gradient(90deg, #FDFBF7 0px, #FDFBF7 48px, #F7F1E5 48px, #F7F1E5 96px)',
      }}
    >
      {bellToast && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-[#1E3A8A] px-4 py-1.5 text-xs font-bold text-white shadow-lg">
          🔔 Ting! Florist siap membantu di Meja Kasir.
        </div>
      )}

      {/* Main Boutique Interior Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-end gap-5 px-4 pb-0 pt-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* LEFT COLUMN: PAPAN MENU + LIVE ASSISTANT + MEJA KASIR */}
        <div className="flex flex-col items-center justify-between gap-4 lg:col-span-3">
          {/* Hanging Papan Menu */}
          <div className="w-full max-w-[260px]">
            <div className="rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] p-3.5 text-white shadow-lg ring-1 ring-white/20">
              <div className="border-b border-white/15 pb-1.5 text-center">
                <p className="font-display text-sm font-bold tracking-[0.22em] text-[#EFF6FF]">
                  PAPAN MENU
                </p>
                <p className="text-[10px] text-blue-100/80">
                  Avelora Florist · Pesan di sini
                </p>
              </div>

              <ul className="mt-2 space-y-1 text-[11px]">
                {MENU_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-2 border-b border-white/10 pb-1 last:border-none"
                  >
                    <span className="font-medium text-white">{item.label}</span>
                    <span className="font-semibold text-blue-100">{item.price}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={goCatalog}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#1E3A8A] shadow-xs transition hover:bg-[#EFF6FF]"
              >
                <span>Lihat Katalog &amp; Pesan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Live Studio Assistant + Meja Kasir */}
          <div className="w-full max-w-[260px]">
            <div className="mb-1.5 flex w-full items-end justify-between gap-2 px-1">
              <button
                type="button"
                onClick={goBuilder}
                className="group flex items-center gap-2 text-left focus:outline-none"
              >
                <div className="relative shrink-0">
                  <img
                    src="/images/bouquets/Buket Bunga Nuansa Biru.jpg"
                    alt="Live Studio Assistant"
                    className="h-11 w-11 rounded-full border-2 border-white object-cover shadow-md"
                  />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                </div>
                <div className="rounded-2xl rounded-bl-xs border border-blue-100 bg-white px-2.5 py-1.5 text-[10px] font-semibold leading-tight text-[#1E3A8A] shadow-sm transition group-hover:bg-[#EFF6FF]">
                  Halo! Mau dibantu pilih buket hari ini?
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsWarmLight((v) => !v)}
                className="flex shrink-0 flex-col items-center rounded-md bg-white/95 px-2 py-1 text-[8px] font-semibold text-[#1E3A8A] shadow-xs transition hover:bg-white"
              >
                {isWarmLight ? (
                  <Moon className="mb-0.5 h-3 w-3 text-[#1E3A8A]" />
                ) : (
                  <Sun className="mb-0.5 h-3 w-3 text-[#1E3A8A]" />
                )}
                <span>{isWarmLight ? 'Malam' : 'Pagi'}</span>
              </button>
            </div>

            <div className="h-2 w-full rounded-t-md bg-[#EFF6FF] shadow-xs" />
            <div className="w-full bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] px-3.5 py-2.5 text-center text-white shadow-md">
              <p className="font-display text-xs font-bold tracking-[0.22em] text-[#EFF6FF]">
                MEJA KASIR
              </p>
              <p className="text-[10px] text-blue-100/80">QRIS · Transfer · E-Wallet</p>

              <div className="mt-2 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={goKasir}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#1E3A8A] transition hover:bg-[#EFF6FF]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Kasir &amp; Checkout</span>
                </button>
                <button
                  type="button"
                  onClick={handleRingBell}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-1 text-[10px] font-medium text-white transition hover:bg-white/20"
                >
                  <Bell className="h-3 w-3 text-blue-200" />
                  <span>Bunyikan Bel</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: AVELORA SIGN + ARCHED GLASS ETALASE */}
        <div className="flex flex-col items-center justify-between gap-4 lg:col-span-6">
          <div className="flex w-full items-center justify-center gap-3 pt-1">
            <div className="hidden h-14 w-11 flex-col items-center justify-center rounded-t-full bg-white/85 p-1 shadow-xs sm:flex">
              <Flower2 className="h-4 w-4 text-[#1E3A8A]" />
              <div className="mt-1 h-2.5 w-0.5 bg-emerald-600" />
            </div>

            <div className="rounded-2xl bg-white/95 px-7 py-2 text-center shadow-md ring-1 ring-slate-200">
              <h1 className="font-display text-lg font-bold tracking-[0.28em] text-[#0F172A] sm:text-xl">
                AVELORA
              </h1>
              <p className="text-[9px] font-semibold tracking-[0.24em] text-slate-500">
                FLORIST &amp; GIFT STUDIO
              </p>
              <button
                type="button"
                onClick={goCatalog}
                className="mt-1 rounded-full bg-[#EFF6FF] px-3 py-0.5 text-[10px] font-semibold text-[#1E3A8A] transition hover:bg-blue-100"
              >
                Tentang Avelora
              </button>
            </div>

            <div className="hidden h-14 w-11 flex-col items-center justify-center rounded-t-full bg-white/85 p-1 shadow-xs sm:flex">
              <Sparkles className="h-4 w-4 text-[#1E3A8A]" />
              <div className="mt-1 h-2.5 w-0.5 bg-emerald-600" />
            </div>
          </div>

          {/* Arched Glass Showcase */}
          <div className="flex w-full flex-col overflow-hidden rounded-t-[44px] bg-white/65 shadow-lg ring-1 ring-slate-200/80 backdrop-blur-md">
            <div className="flex items-center justify-between bg-white/70 px-5 py-1.5">
              <span className="text-[11px] font-semibold text-[#0F172A]">
                Etalase Segar · 6 Kategori
              </span>
              <button
                type="button"
                onClick={goCatalog}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#1E3A8A] shadow-xs transition hover:bg-white"
              >
                <Eye className="h-3 w-3 text-[#1E3A8A]" />
                <span>Intip Etalase Dekat</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 px-5 py-3 sm:grid-cols-3">
              {SHOWCASE_ITEMS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={goCatalog}
                  className="group flex flex-col items-center text-center focus:outline-none"
                >
                  <div className="relative h-20 w-full overflow-hidden rounded-t-full bg-white/80 p-1 shadow-xs transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_25px_rgba(30,58,138,0.22)] xl:h-24">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="h-full w-full rounded-t-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-1 text-[11px] font-bold text-[#0F172A] group-hover:text-[#1E3A8A]">
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] px-6 py-2 text-[#EFF6FF]">
              <span className="font-display text-[10px] tracking-[0.25em]">AVELORA</span>
              <span className="font-display text-[10px] tracking-[0.3em]">EST. 2022</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CUSTOM BOUQUET STUDIO + ARCHED WORKSHOP DOOR */}
        <div className="flex flex-col items-center justify-between gap-2 lg:col-span-3">
          <div className="w-full max-w-[260px] rounded-2xl bg-white/95 px-4 py-2 text-center shadow-md ring-1 ring-slate-200">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-[#0F172A]">
              CUSTOM BOUQUET STUDIO
            </p>
            <p className="mt-0.5 text-[10px] text-slate-500">
              Rangkai Buket Sendiri · Mulai 85K
            </p>
          </div>

          <div className="mt-1 flex w-full max-w-[260px] flex-1 flex-col justify-end">
            <div className="relative flex flex-col items-center justify-between rounded-t-[110px] bg-gradient-to-b from-[#1E3A8A] to-[#0F172A] px-4 pb-4 pt-8 text-center text-white shadow-lg ring-1 ring-white/20">
              <div className="w-full rounded-xl bg-white/95 px-3 py-2 text-[#0F172A] shadow-xs">
                <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#1E3A8A]">
                  WORKSHOP OPEN
                </p>
                <p className="text-[10px] font-medium text-slate-500">
                  Buka · Rangkai Buket
                </p>
              </div>

              <div className="relative my-3 h-24 w-full overflow-hidden rounded-2xl border border-white/20 shadow-inner">
                <img
                  src="/images/bouquets/Buket Bunga Nuansa Biru.jpg"
                  alt="Florist merangkai buket"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold text-[#0F172A] shadow-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>Florist Ready • Siap Rangkai</span>
                </div>
              </div>

              <button
                type="button"
                onClick={goBuilder}
                className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-[11px] font-bold text-[#1E3A8A] shadow-xs transition hover:bg-[#EFF6FF]"
              >
                <DoorOpen className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  Masuk Studio
                </span>
              </button>
            </div>

            <div className="mx-auto w-full rounded-t-xs bg-[#EFF6FF] py-0.5 text-center text-[8px] font-bold tracking-[0.25em] text-[#1E3A8A]">
              SELAMAT DATANG
            </div>
          </div>
        </div>
      </div>

      {/* Compact Footer Info */}
      <footer className="relative z-10 border-t border-slate-200/70 bg-white/95 px-4 py-1.5 text-center text-[11px] text-slate-600">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-[#0F172A]">AVELORA Florist &amp; Gift Studio</strong> · Buka setiap hari 08.00–20.00 WIB · Same-day delivery siap 2 jam
          </span>
          <span className="text-slate-500">
            Lampu: <strong className="text-[#0F172A]">{isWarmLight ? 'Malam Hangat' : 'Pagi Cerah'}</strong>
          </span>
        </div>
      </footer>
    </section>
  );
}
