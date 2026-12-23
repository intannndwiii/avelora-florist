'use client';

import { useEffect, useState } from 'react';
import { LogIn, Moon, Sun, User } from 'lucide-react';

// 6 buket di jendela kiri (2 rak x 3 kolom)
const LEFT_WINDOW_ITEMS = [
  { id: 'flower', label: 'Fresh Flower', img: '/images/bouquets/flower-bouquet.jpg' },
  { id: 'rose', label: 'Red Rose', img: '/images/bouquets/flower-bouquet.jpg' },
  { id: 'tulip', label: 'Pastel Tulip', img: '/images/bouquets/flower-bouquet.jpg' },
  { id: 'money', label: 'Money Bouquet', img: '/images/bouquets/money-bouquet.jpg' },
  { id: 'snack', label: 'Snack Tower', img: '/images/bouquets/snack-bouquet.jpg' },
  { id: 'balloon', label: 'Balloon Gift', img: '/images/bouquets/snack-bouquet.jpg' },
];

// 6 buket di jendela kanan (2 rak x 3 kolom)
const RIGHT_WINDOW_ITEMS = [
  { id: 'chocolate', label: 'Chocolate', img: '/images/bouquets/chocolate-bouquet.jpg' },
  { id: 'ferrero', label: 'Ferrero Gold', img: '/images/bouquets/chocolate-bouquet.jpg' },
  { id: 'doll', label: 'Graduation Doll', img: '/images/bouquets/flower-bouquet.jpg' },
  { id: 'beauty', label: 'Skincare Set', img: '/images/bouquets/beauty-bouquet.jpg' },
  { id: 'perfume', label: 'Perfume Box', img: '/images/bouquets/beauty-bouquet.jpg' },
  { id: 'hamper', label: 'VIP Hampers', img: '/images/bouquets/chocolate-bouquet.jpg' },
];

function WallLantern({ isWarm }) {
  return (
    <div className="relative flex flex-col items-center">
      {isWarm && (
        <div className="pointer-events-none absolute top-4 h-14 w-14 rounded-full bg-amber-300/35 blur-md transition-opacity duration-500" />
      )}
      <svg viewBox="0 0 36 56" className="relative z-10 h-11 w-7 drop-shadow-sm" aria-hidden="true">
        <path d="M18,0 L18,12" stroke="#1E3A5F" strokeWidth="2" />
        <circle cx="18" cy="12" r="2.5" fill="#C8A96A" />
        <path d="M9,14 L27,14 L24,18 L12,18 Z" fill="#1E3A5F" />
        <polygon
          points="11,18 25,18 22,38 14,38"
          fill={isWarm ? '#FDE047' : '#FEF9C3'}
          stroke="#1E3A5F"
          strokeWidth="1.5"
          className="transition-colors duration-500"
        />
        <path d="M14,38 L22,38 L18,45 Z" fill="#1E3A5F" />
      </svg>
    </div>
  );
}

function FlowerRackSVG() {
  return (
    <svg viewBox="0 0 110 132" className="h-28 w-24 drop-shadow-sm" aria-hidden="true">
      <ellipse cx="55" cy="126" rx="44" ry="4" fill="#1E3A5F" fillOpacity="0.12" />
      <line x1="20" y1="28" x2="14" y2="124" stroke="#8C6D46" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="90" y1="28" x2="96" y2="124" stroke="#8C6D46" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="15" y="42" width="80" height="4.5" rx="2" fill="#A68559" />
      <rect x="13" y="75" width="84" height="4.5" rx="2" fill="#A68559" />
      <rect x="11" y="108" width="88" height="4.5" rx="2" fill="#A68559" />

      <circle cx="32" cy="30" r="8.5" fill="#F4A2B8" />
      <circle cx="55" cy="28" r="9.5" fill="#E15B7C" />
      <circle cx="78" cy="31" r="8" fill="#FDE68A" />
      <rect x="24" y="34" width="16" height="8" rx="2" fill="#1E3A5F" />
      <rect x="47" y="34" width="16" height="8" rx="2" fill="#C8A96A" />
      <rect x="70" y="34" width="16" height="8" rx="2" fill="#1E3A5F" />

      <circle cx="30" cy="63" r="8" fill="#86B69B" />
      <circle cx="55" cy="62" r="9" fill="#F9C5D5" />
      <circle cx="80" cy="64" r="8" fill="#A3C9B2" />
      <rect x="22" y="67" width="16" height="8" rx="2" fill="#8C6D46" />
      <rect x="47" y="67" width="16" height="8" rx="2" fill="#8C6D46" />
      <rect x="72" y="67" width="16" height="8" rx="2" fill="#8C6D46" />

      <circle cx="32" cy="96" r="8" fill="#F4A2B8" />
      <circle cx="56" cy="95" r="9" fill="#86B69B" />
      <circle cx="78" cy="96" r="8" fill="#E15B7C" />
      <rect x="24" y="100" width="16" height="8" rx="2" fill="#1E3A5F" />
      <rect x="48" y="100" width="16" height="8" rx="2" fill="#C8A96A" />
      <rect x="70" y="100" width="16" height="8" rx="2" fill="#1E3A5F" />
    </svg>
  );
}

function DisplayWindow({ title, items, onTriggerEnter, isWarm }) {
  const topShelf = items.slice(0, 3);
  const bottomShelf = items.slice(3, 6);

  const renderShelfRow = (rowItems) => (
    <div>
      <div className="grid grid-cols-3 gap-2 px-1">
        {rowItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={onTriggerEnter}
            className="group flex min-w-0 flex-col items-center focus:outline-none"
          >
            <div className="h-14 w-full overflow-hidden rounded-lg border border-[#C8A96A]/70 bg-white p-0.5 shadow-xs transition duration-300 group-hover:-translate-y-1 group-hover:border-[#1E3A5F] group-hover:shadow-md sm:h-16">
              <img
                src={item.img}
                alt={item.label}
                className="h-full w-full rounded-md object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <span className="mt-1 flex min-h-[24px] w-full items-center justify-center rounded-xl border border-[#C8A96A]/60 bg-white px-1.5 py-0.5 text-center text-[9px] font-bold leading-[1.15] tracking-tight text-[#1E3A5F] shadow-2xs transition group-hover:bg-[#1E3A5F] group-hover:text-[#FDE68A] sm:text-[10px]">
              <span className="line-clamp-2">{item.label}</span>
            </span>
          </button>
        ))}
      </div>
      {/* Wooden Display Shelf Ledge */}
      <div className="mt-1.5 h-1.5 w-full rounded-full border border-[#B89552] bg-gradient-to-b from-[#DFC48C] to-[#C8A96A] shadow-xs" />
    </div>
  );

  return (
    <div className="relative flex flex-1 flex-col items-center self-stretch pb-3 pt-5">
      <div
        className={`relative flex w-full flex-1 flex-col justify-between overflow-hidden rounded-t-[130px] border-[3.5px] border-[#C8A96A] px-3.5 pb-3 pt-9 shadow-inner transition-colors duration-500 sm:pt-10 ${
          isWarm
            ? 'bg-gradient-to-b from-[#FEF3C7] via-[#FDE68A]/70 to-[#F9E8C9]'
            : 'bg-gradient-to-b from-[#FFFDF7] via-[#FEF7E6] to-[#F7E8CC]'
        }`}
      >
        <div className="pointer-events-none absolute inset-1.5 rounded-t-[122px] border border-[#C8A96A]/35" />

        <div
          className={`pointer-events-none absolute inset-x-6 top-0 h-20 rounded-full blur-xl transition-opacity duration-500 ${
            isWarm ? 'bg-amber-300/50 opacity-100' : 'bg-amber-100/60 opacity-70'
          }`}
        />

        {/* Window Title */}
        <div className="relative z-10 flex flex-col items-center px-5">
          <span className="max-w-full rounded-full border border-[#C8A96A]/40 bg-white/85 px-3 py-1 text-center font-serif text-[11px] font-semibold italic leading-snug tracking-wide text-[#7A5C38] shadow-2xs">
            {title}
          </span>
        </div>

        {/* 2-Tier Display Shelves */}
        <div className="relative z-10 mt-2 flex flex-col gap-2.5">
          {renderShelfRow(topShelf)}
          {renderShelfRow(bottomShelf)}
        </div>
      </div>
    </div>
  );
}

export default function StorefrontPage({
  onEnterStudio,
  onOpenAuth,
  currentUser,
  cartCount = 0,
}) {
  const [isWarmLight, setIsWarmLight] = useState(false);
  const [isDoorOpen, setIsDoorOpen] = useState(false);
  const [isStoreOpen, setIsStoreOpen] = useState(true);

  // Cek jam buka toko otomatis (OPEN: 08.00 - 19.59, CLOSE: 20.00 - 07.59)
  useEffect(() => {
    const checkOperatingHours = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const openNow = currentHour >= 8 && currentHour < 20;
      setIsStoreOpen(openNow);
      // Otomatis nyalakan lampu hangat jika sudah malam / tutup
      if (!openNow) {
        setIsWarmLight(true);
      }
    };

    checkOperatingHours();
    const interval = setInterval(checkOperatingHours, 60000);
    return () => clearInterval(interval);
  }, []);

  // Fungsi memicu animasi pintu terbuka lalu masuk ke dalam studio
  const handleOpenDoorAndEnter = () => {
    if (isDoorOpen) return;
    setIsDoorOpen(true);
    setTimeout(() => {
      onEnterStudio?.();
    }, 850);
  };

  return (
    <div
      className={`relative flex min-h-screen flex-col justify-between overflow-hidden transition-colors duration-700 lg:h-screen ${
        isWarmLight
          ? 'bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#334155] text-white'
          : 'bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#E2E8F0] text-[#0F172A]'
      }`}
    >
      {/* Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-2">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8A96A]/50 bg-[#1E3A5F] font-serif text-base font-bold text-[#FDE68A] shadow-sm">
            A
          </div>
          <div>
            <p
              className={`font-serif text-base font-bold tracking-[0.2em] ${
                isWarmLight ? 'text-[#FDE68A]' : 'text-[#1E3A5F]'
              }`}
            >
              AVELORA
            </p>
            <p
              className={`text-[9px] font-semibold tracking-widest ${
                isWarmLight ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              FLORIST & GIFT STUDIO
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {currentUser ? (
            <button
              type="button"
              onClick={handleOpenDoorAndEnter}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E3A5F] shadow-xs transition hover:bg-slate-50"
            >
              <User className="h-3.5 w-3.5" />
              {currentUser.name || 'Akun Saya'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth?.('login')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E3A5F] shadow-xs transition hover:bg-slate-50"
            >
              <LogIn className="h-3.5 w-3.5" />
              Masuk
            </button>
          )}
          {cartCount > 0 && (
            <button
              type="button"
              onClick={handleOpenDoorAndEnter}
              className="rounded-lg bg-[#D6335C] px-3 py-1.5 text-xs font-bold text-white shadow-xs"
            >
              Keranjang ({cartCount})
            </button>
          )}
        </div>
      </header>

      {/* BOUTIQUE BUILDING FACADE */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-end px-4 lg:min-h-0">
        {/* Twinkling String Lights */}
        <div className="pointer-events-none flex w-full max-w-4xl items-center justify-between px-12 pb-1">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full bg-[#FDE047] animate-pulse ${
                isWarmLight ? 'shadow-[0_0_12px_#FDE047]' : 'shadow-[0_0_6px_#FACC15]'
              }`}
              style={{ animationDelay: `${i * 220}ms` }}
            />
          ))}
        </div>

        {/* Roof Cornice & Signboard */}
        <div className="relative w-full max-w-5xl rounded-t-xl border-x-2 border-t-2 border-[#C8A96A] bg-[#F7F3E9] px-6 pb-2 pt-2 shadow-md">
          <div className="mx-auto max-w-md rounded-xl border-2 border-[#C8A96A] bg-[#1E3A5F] px-6 py-1.5 text-center text-white shadow-md">
            <h1 className="font-serif text-2xl font-bold tracking-[0.25em] text-[#FDE68A] sm:text-3xl">
              AVELORA
            </h1>
            <p className="mt-0.5 text-[10px] tracking-[0.2em] text-slate-200">
              FLORIST & GIFT STUDIO · BUKA SETIAP HARI
            </p>
          </div>
        </div>

        {/* Striped Scalloped Awning */}
        <div className="relative z-20 w-full max-w-[1048px] drop-shadow-[0_8px_10px_rgba(15,23,42,0.22)]">
          <div
            className="h-8 w-full rounded-t-sm border-x-2 border-t-2 border-[#162447]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #1E3A5F 0px, #1E3A5F 36px, #F7F3E9 36px, #F7F3E9 72px)',
            }}
          />
          <div className="flex w-full overflow-hidden">
            {Array.from({ length: 28 }).map((_, i) => (
              <div
                key={i}
                className={`h-3 flex-1 rounded-b-full border-b-2 border-[#162447] ${
                  i % 2 === 0 ? 'bg-[#1E3A5F]' : 'bg-[#F7F3E9]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Building Main Facade */}
        <div className="relative flex w-full max-w-5xl flex-1 items-end justify-between gap-4 border-x-2 border-[#C8A96A] bg-[#F7F3E9] px-4 pb-0 pt-0 shadow-2xl sm:px-7 lg:min-h-0">
          {/* Hanging Wall Lanterns */}
          <div className="pointer-events-none absolute inset-x-10 top-0 z-20 flex justify-between px-4 sm:px-12">
            <WallLantern isWarm={isWarmLight} />
            <WallLantern isWarm={isWarmLight} />
            <WallLantern isWarm={isWarmLight} />
            <WallLantern isWarm={isWarmLight} />
          </div>

          {/* Left Flower Rack (Desktop) */}
          <div className="hidden shrink-0 items-end pb-1 xl:flex">
            <FlowerRackSVG />
          </div>

          {/* LEFT ARCHED DISPLAY WINDOW (6 Items) */}
          <DisplayWindow
            title="Etalase Buket · Koleksi Utama"
            items={LEFT_WINDOW_ITEMS}
            onTriggerEnter={handleOpenDoorAndEnter}
            isWarm={isWarmLight}
          />

          {/* CENTER INTERACTIVE FRENCH DOUBLE DOOR */}
          <div className="relative flex w-56 shrink-0 flex-col items-center self-end pt-2 sm:w-64">
            <button
              type="button"
              onClick={handleOpenDoorAndEnter}
              aria-label="Klik pintu untuk masuk ke studio"
              className="group relative flex w-full cursor-pointer flex-col items-center rounded-t-[64px] border-x-[5px] border-t-[5px] border-[#8C6D46] bg-[#162B47] px-2 pb-0 pt-2 text-left shadow-2xl focus:outline-none"
            >
              {/* Top Arched Fanlight Transom */}
              <div
                className={`relative mb-1.5 flex h-12 w-full items-end justify-center overflow-hidden rounded-t-[54px] border-2 border-[#C8A96A] transition-colors duration-500 ${
                  isWarmLight
                    ? 'bg-gradient-to-b from-[#FDE68A] to-[#FEF3C7] shadow-[0_0_20px_rgba(253,224,71,0.5)]'
                    : 'bg-gradient-to-b from-[#E0F2FE] to-[#FEF9EE]'
                }`}
              >
                <div className="h-full w-0.5 bg-[#C8A96A]" />
                <div className="absolute bottom-0 h-8 w-0.5 origin-bottom -rotate-45 bg-[#C8A96A]" />
                <div className="absolute bottom-0 h-8 w-0.5 origin-bottom rotate-45 bg-[#C8A96A]" />
              </div>

              {/* Doorway Interior Glow (Terlihat saat pintu berayun membuka) */}
              <div
                className="relative grid w-full grid-cols-2 gap-1 overflow-hidden bg-gradient-to-b from-[#FDE68A] via-[#FEF3C7] to-[#F59E0B]/40 p-1"
                style={{ perspective: '900px' }}
              >
                {/* Warm Interior Light Core */}
                <div
                  className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700 ${
                    isDoorOpen ? 'opacity-100' : 'opacity-20'
                  }`}
                >
                  <div className="h-24 w-24 rounded-full bg-amber-300/80 blur-xl" />
                  <span className="mt-16 font-serif text-[10px] font-bold tracking-widest text-[#78350F]">
                    WELCOME INSIDE
                  </span>
                </div>

                {/* LEFT DOOR LEAF (Swings inward left) */}
                <div
                  style={{
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    transform: isDoorOpen ? 'rotateY(-115deg)' : undefined,
                  }}
                  className={`relative z-10 flex origin-left flex-col justify-between rounded-tl-sm border border-[#C8A96A]/70 bg-[#1E3A5F] p-1.5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isDoorOpen
                      ? 'shadow-[6px_0_18px_rgba(15,23,42,0.35)]'
                      : 'shadow-md group-hover:[transform:rotateY(-18deg)]'
                  }`}
                >
                  <div
                    className={`h-24 w-full rounded-xs border border-[#C8A96A]/80 transition-colors duration-500 ${
                      isWarmLight
                        ? 'bg-gradient-to-b from-[#FEF3C7]/90 to-[#FDE68A]/50'
                        : 'bg-gradient-to-br from-[#F8FAFC]/90 via-[#E2E8F0]/70 to-[#CBD5E1]/60'
                    }`}
                  />
                  <div className="my-1.5 flex justify-end pr-0.5">
                    <div className="h-5 w-1 rounded-full bg-[#FDE68A] shadow-xs" />
                  </div>
                  <div className="h-12 w-full rounded-xs border border-[#C8A96A]/50 bg-[#162B47] shadow-inner" />
                </div>

                {/* RIGHT DOOR LEAF (Swings inward right) */}
                <div
                  style={{
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    transform: isDoorOpen ? 'rotateY(115deg)' : undefined,
                  }}
                  className={`relative z-10 flex origin-right flex-col justify-between rounded-tr-sm border border-[#C8A96A]/70 bg-[#1E3A5F] p-1.5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isDoorOpen
                      ? 'shadow-[-6px_0_18px_rgba(15,23,42,0.35)]'
                      : 'shadow-md group-hover:[transform:rotateY(18deg)]'
                  }`}
                >
                  <div
                    className={`h-24 w-full rounded-xs border border-[#C8A96A]/80 transition-colors duration-500 ${
                      isWarmLight
                        ? 'bg-gradient-to-b from-[#FEF3C7]/90 to-[#FDE68A]/50'
                        : 'bg-gradient-to-br from-[#F8FAFC]/90 via-[#E2E8F0]/70 to-[#CBD5E1]/60'
                    }`}
                  />
                  <div className="my-1.5 flex justify-start pl-0.5">
                    <div className="h-5 w-1 rounded-full bg-[#FDE68A] shadow-xs" />
                  </div>
                  <div className="h-12 w-full rounded-xs border border-[#C8A96A]/50 bg-[#162B47] shadow-inner" />
                </div>

                {/* Hanging OPEN / CLOSE Signboard (Otomatis sesuai jam) */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-5 z-20 flex flex-col items-center transition-all duration-500 ${
                    isDoorOpen ? 'scale-90 opacity-0' : 'opacity-100'
                  }`}
                >
                  {/* Hanging String */}
                  <div className="h-2.5 w-0.5 bg-[#C8A96A]" />
                  <div
                    className={`rounded-md border-2 px-4 py-1.5 text-center shadow-md transition-transform duration-300 group-hover:rotate-3 ${
                      isStoreOpen
                        ? 'border-[#8C6D46] bg-[#FAF7F2] text-[#1E3A5F]'
                        : 'border-[#FDE68A]/70 bg-[#881337] text-white'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isStoreOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-300'
                        }`}
                      />
                      <p className="text-xs font-extrabold tracking-widest">
                        {isStoreOpen ? 'OPEN' : 'CLOSE'}
                      </p>
                    </div>
                    <p
                      className={`mt-0.5 text-[8px] font-semibold ${
                        isStoreOpen ? 'text-slate-500' : 'text-rose-100'
                      }`}
                    >
                      08.00 - 20.00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </button>

            {/* Stone Threshold & Doormat */}
            <div className="h-1.5 w-[104%] rounded-t-xs bg-[#CBD5E1] shadow-xs" />
            <div className="w-4/5 border-x border-t border-[#8C6D46] bg-[#C8A96A] py-0.5 text-center text-[9px] font-bold tracking-[0.2em] text-[#1E3A5F]">
              SELAMAT DATANG
            </div>
          </div>

          {/* RIGHT ARCHED DISPLAY WINDOW (6 Items) */}
          <DisplayWindow
            title="Koleksi Hadiah & Hampers"
            items={RIGHT_WINDOW_ITEMS}
            onTriggerEnter={handleOpenDoorAndEnter}
            isWarm={isWarmLight}
          />

          {/* Right Flower Rack (Desktop) */}
          <div className="hidden shrink-0 items-end pb-1 xl:flex">
            <FlowerRackSVG />
          </div>
        </div>

        {/* Sidewalk */}
        <div className="h-3.5 w-full border-t-2 border-[#CBD5E1] bg-[#E2E8F0]" />
      </main>

      {/* Bottom Info Footer */}
      <footer className="relative z-20 border-t border-slate-200/80 bg-white/95 px-6 py-2 text-[11px] text-slate-600">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-[#1E3A5F]">AVELORA Florist & Gift Studio</strong> ·{' '}
            {isStoreOpen ? (
              <span className="font-semibold text-emerald-700">Sedang Buka (08.00 - 20.00 WIB)</span>
            ) : (
              <span className="font-semibold text-rose-700">
                Sedang Tutup (Buka kembali pukul 08.00 WIB)
              </span>
            )}{' '}
            · Klik pintu untuk masuk
          </span>
          <button
            type="button"
            onClick={() => setIsWarmLight((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-[11px] font-semibold text-[#1E3A5F] transition hover:bg-slate-100"
          >
            {isWarmLight ? (
              <Moon className="h-3.5 w-3.5 text-amber-500" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-amber-500" />
            )}
            <span>Lampu: {isWarmLight ? 'Malam Hangat' : 'Pagi Cerah'}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}