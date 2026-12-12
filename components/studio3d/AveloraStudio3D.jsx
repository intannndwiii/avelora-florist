'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, DoorOpen, Eye, Flower2, ShoppingBag, Sparkles, X } from 'lucide-react';

const CANDIDATE_BG_IMAGES = [
  '/images/studio-blue.jpg',
  '/images/studio-blue.png',
  '/images/studio-bg.jpg',
];

const SHOWCASE_ITEMS = [
  { id: 'flower', name: 'Flower', img: '/images/bouquets/Buket Bunga Nuansa Biru.jpg' },
  { id: 'money', name: 'Money', img: '/images/bouquets/birthday-bouquet.jpg' },
  { id: 'snack', name: 'Snack', img: '/images/bouquets/Buket bumbu dapur.jpg' },
  { id: 'chocolate', name: 'Chocolate', img: '/images/bouquets/birthday-bouquet.jpg' },
  { id: 'doll', name: 'Doll', img: '/images/bouquets/anniversary-bouquet.svg' },
  { id: 'beauty', name: 'Beauty', img: '/images/bouquets/beauty-bouquet.jpg' },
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
    // Abaikan jika audio diblokir browser
  }
}

export default function AveloraStudio3D({ onNavigateZone }) {
  const sceneRef = useRef(null);
  const [bgIndex, setBgIndex] = useState(0);
  const [bubble, setBubble] = useState(null);
  const [isShowcaseOpen, setIsShowcaseOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isDoorOpen, setIsDoorOpen] = useState(false);
  const [kasirTapCount, setKasirTapCount] = useState(0);
  const [floristTapCount, setFloristTapCount] = useState(0);
  const [pointer, setPointer] = useState({ nx: 0, ny: 0 });

  const showBubble = (who, text) => {
    setBubble({ who, text });
    setTimeout(() => {
      setBubble((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const handlePointerMove = (e) => {
    const rect = sceneRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const relX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const relY = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    setPointer({
      nx: (relX - 0.5) * 2,
      ny: (relY - 0.5) * 2,
    });
  };

  const handlePointerLeave = () => {
    setPointer({ nx: 0, ny: 0 });
  };

  const handleRingBell = () => {
    playBellChime();
    setKasirTapCount((c) => c + 1);
    showBubble('kasir', 'Ting! Kak Rani siap di meja kasir. Mau pesan buket apa?');
  };

  const handleTapKasir = () => {
    playBellChime();
    setKasirTapCount((c) => c + 1);
    const replies = [
      'Halo! Selamat datang di Avelora. Klik Kasir kalau mau langsung checkout!',
      'Buket segar & money bouquet ready hari ini. Yuk intip etalase dulu!',
      'Ciee kepencet lagi! Mau sekalian bunyikan bel kasir?',
    ];
    showBubble('kasir', replies[kasirTapCount % replies.length]);
  };

  const handleTapFlorist = () => {
    setFloristTapCount((c) => c + 1);
    const replies = [
      'Hai! Yuk rangkai buket custom mulai 85K di Custom Bouquet Studio!',
      'Bisa request warna wrap biru, bunga segar, snack, sampai boneka lho!',
      'Klik pintu studio di belakangku kalau mau langsung masuk ke ruang rangkai!',
    ];
    showBubble('florist', replies[floristTapCount % replies.length]);
  };

  const goCatalog = () => onNavigateZone?.('catalog');
  const goKasir = () => onNavigateZone?.('kasir-checkout');

  const handleOpenDoorAndEnter = () => {
    if (isDoorOpen) return;
    setIsDoorOpen(true);
    showBubble('florist', 'Pintu studio terbuka... masuk ke Custom Bouquet Studio!');
    setTimeout(() => {
      onNavigateZone?.('builder');
    }, 750);
  };

  const currentBgSrc = CANDIDATE_BG_IMAGES[bgIndex];

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#13264A] pt-14">
      {/* SCENE UTAMA */}
      <div
        ref={sceneRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: '1400px' }}
        className="relative aspect-video w-full max-w-[1440px] overflow-hidden rounded-2xl border border-[#7FB3FF]/40 bg-[#1B3664] shadow-2xl"
      >
        {/* LAYER 1: BACKGROUND TOKO BIRU (DIAM) */}
        <img
          src={currentBgSrc}
          alt="AVELORA Florist & Gift Studio"
          onError={() =>
            setBgIndex((prev) => (prev + 1 < CANDIDATE_BG_IMAGES.length ? prev + 1 : prev))
          }
          className="h-full w-full select-none object-cover"
        />

        {/* LAYER 2: KARAKTER KASIR DI LATAR (Gerak hidup + ngikut kursor + melompat saat diklik) */}
        <motion.div
          animate={{
            x: [0, 5, 0, -5, 0],
            y: [0, -4, 0, -2, 0],
            rotate: [-1.5, 2, -1.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 3.4,
            ease: 'easeInOut',
          }}
          style={{
            clipPath: 'inset(55% 78% 24% 11% round 24px)',
            translateX: pointer.nx * 7,
            translateY: pointer.ny * 4,
            transformOrigin: '17% 72%',
          }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <motion.img
            key={`kasir-${kasirTapCount}`}
            src={currentBgSrc}
            alt=""
            animate={kasirTapCount > 0 ? { y: [-8, 0, -4, 0], scale: [1, 1.05, 1] } : { y: 0, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="h-full w-full select-none object-cover"
          />
        </motion.div>

        {/* LAYER 3: KARAKTER FLORIST DI LATAR (Gerak hidup + ngikut kursor + melompat saat diklik) */}
        <motion.div
          animate={{
            x: [0, -6, 0, 6, 0],
            y: [0, -5, 0, -3, 0],
            rotate: [1.5, -2, 1.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 3.1,
            ease: 'easeInOut',
          }}
          style={{
            clipPath: 'inset(66% 14% 7% 71% round 24px)',
            translateX: pointer.nx * 8,
            translateY: pointer.ny * 5,
            transformOrigin: '78% 88%',
          }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <motion.img
            key={`florist-${floristTapCount}`}
            src={currentBgSrc}
            alt=""
            animate={
              floristTapCount > 0 ? { y: [-10, 0, -5, 0], scale: [1, 1.06, 1] } : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.45 }}
            className="h-full w-full select-none object-cover"
          />
        </motion.div>

        {/* LAYER 4: DAUN PINTU STUDIO KANAN (Terbuka 3D saat diklik) */}
        <div
          style={{
            clipPath: 'inset(32% 8% 10% 72% round 90px 90px 0 0)',
            transformOrigin: '88% 60%',
            transform: isDoorOpen ? 'rotateY(68deg)' : 'rotateY(0deg)',
          }}
          className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out will-change-transform"
        >
          <img
            src={currentBgSrc}
            alt=""
            className="h-full w-full select-none object-cover"
          />
        </div>
      )}

        {/* BALON DIALOG KARAKTER */}
        <AnimatePresence>
          {bubble && (
            <motion.div
              key={bubble.text}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.92 }}
              className={`pointer-events-none absolute z-30 max-w-xs rounded-2xl border-2 border-[#E2C275] bg-[#15284B]/95 px-4 py-2.5 text-xs font-semibold text-[#FCE6A6] shadow-2xl ${
                bubble.who === 'kasir'
                  ? 'bottom-[34%] left-[12%]'
                  : 'bottom-[38%] right-[12%]'
              }`}
            >
              {bubble.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= AREA KLIK / PENCET INTERAKTIF ================= */}

        {/* Pencet Karakter Kasir Kiri */}
        <button
          type="button"
          onClick={handleTapKasir}
          aria-label="Pencet Karakter Kasir"
          className="group absolute left-[11.5%] top-[55%] h-[21%] w-[10.5%] cursor-pointer rounded-2xl bg-transparent transition hover:bg-sky-300/15"
        >
          <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E2C275] bg-[#15284B]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#FCE6A6] opacity-0 shadow transition group-hover:opacity-100">
            👋 Pencet Kak Rani
          </span>
        </button>

        {/* Pencet Karakter Florist Kanan */}
        <button
          type="button"
          onClick={handleTapFlorist}
          aria-label="Pencet Karakter Florist"
          className="group absolute left-[71.5%] top-[66%] h-[27%] w-[14.5%] cursor-pointer rounded-2xl bg-transparent transition hover:bg-sky-300/15"
        >
          <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E2C275] bg-[#15284B]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#FCE6A6] opacity-0 shadow transition group-hover:opacity-100">
            💐 Pencet Florist
          </span>
        </button>

        {/* Tentang Avelora */}
        <button
          type="button"
          onClick={() => setIsAboutOpen(true)}
          aria-label="Tentang Avelora"
          className="absolute left-[45.5%] top-[21%] h-[5%] w-[9%] cursor-pointer rounded-full bg-transparent transition hover:bg-sky-300/20"
        />

        {/* Papan Menu -> Katalog */}
        <button
          type="button"
          onClick={goCatalog}
          aria-label="Lihat Katalog dan Pesan"
          className="absolute left-[11%] top-[39%] h-[6%] w-[16%] cursor-pointer rounded-full bg-transparent transition hover:bg-sky-300/20"
        />

        {/* Etalase Segar -> Intip Detail */}
        <button
          type="button"
          onClick={() => setIsShowcaseOpen(true)}
          aria-label="Etalase Segar"
          className="absolute left-[31%] top-[40%] h-[49%] w-[38%] cursor-pointer rounded-2xl bg-transparent transition hover:bg-sky-300/10"
        />

        {/* Meja Kasir -> Checkout */}
        <button
          type="button"
          onClick={goKasir}
          aria-label="Kasir dan Checkout"
          className="absolute left-[11%] top-[81%] h-[5%] w-[16%] cursor-pointer rounded-lg bg-transparent transition hover:bg-sky-300/20"
        />

        {/* Bunyikan Bel */}
        <button
          type="button"
          onClick={handleRingBell}
          aria-label="Bunyikan Bel"
          className="absolute left-[11%] top-[86.5%] h-[4.5%] w-[16%] cursor-pointer rounded-lg bg-transparent transition hover:bg-sky-300/20"
        />

        {/* Pintu Studio */}
        <button
          type="button"
          onClick={handleOpenDoorAndEnter}
          aria-label="Buka Pintu dan Masuk Studio"
          className="group absolute left-[75%] top-[32%] h-[57%] w-[17%] cursor-pointer rounded-t-[90px] bg-transparent transition hover:bg-sky-300/10"
        >
          <span className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E2C275] bg-[#15284B]/95 px-3 py-1 text-[11px] font-bold text-[#FCE6A6] opacity-0 shadow transition group-hover:opacity-100">
            Masuk Studio →
          </span>
        </button>
      </div>

      {/* BAR TOMBOL CEPAT */}
      <div className="z-20 mt-3 flex flex-wrap items-center justify-center gap-2 px-4 pb-4">
        <button
          type="button"
          onClick={goCatalog}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/50 bg-[#2563EB] px-4 py-1.5 text-xs font-bold text-white shadow transition hover:bg-[#1D4ED8]"
        >
          <Flower2 className="h-3.5 w-3.5" />
          <span>Lihat Katalog</span>
        </button>

        <button
          type="button"
          onClick={() => setIsShowcaseOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Intip Etalase</span>
        </button>

        <button
          type="button"
          onClick={goKasir}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Kasir & Checkout</span>
        </button>

        <button
          type="button"
          onClick={handleRingBell}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          <Bell className="h-3.5 w-3.5" />
          <span>Bunyikan Bel</span>
        </button>

        <button
          type="button"
          onClick={handleOpenDoorAndEnter}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E2C275] bg-[#E5C17B] px-4 py-1.5 text-xs font-bold text-[#15284B] shadow transition hover:bg-[#D8B467]"
        >
          <DoorOpen className="h-3.5 w-3.5" />
          <span>Buka Pintu & Masuk Studio</span>
        </button>
      </div>

      {/* MODAL: INTIP ETALASE DEKAT */}
      {isShowcaseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3A]/70 p-4 backdrop-blur-xs">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#7FB3FF]/60 bg-[#F0F6FF] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsShowcaseOpen(false)}
              className="absolute right-4 top-4 cursor-pointer rounded-full p-1.5 text-[#15284B]/70 hover:bg-sky-200/60 hover:text-[#15284B]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#2563EB]" />
              <h2 className="font-serif text-xl font-bold text-[#15284B]">
                Etalase Segar Avelora
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Pilih kategori buket untuk melihat koleksi lengkap di katalog kami.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ETALASE_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="flex gap-3 rounded-2xl border border-sky-200 bg-white p-3 shadow-xs transition hover:border-sky-400"
                >
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-[#15284B]">{cat.name}</h3>
                        <span className="text-[11px] font-semibold text-[#2563EB]">
                          {cat.price}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600">{cat.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsShowcaseOpen(false);
                        goCatalog();
                      }}
                      className="mt-2 cursor-pointer self-start text-[11px] font-bold text-[#1D4ED8] underline hover:text-[#15284B]"
                    >
                      Lihat di Katalog →
                    </button>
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

      {/* MODAL: TENTANG AVELORA */}
      {isAboutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3A]/70 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-3xl border-2 border-[#7FB3FF]/60 bg-[#F0F6FF] p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setIsAboutOpen(false)}
              className="absolute right-4 top-4 cursor-pointer rounded-full p-1.5 text-[#15284B]/70 hover:bg-sky-200/60 hover:text-[#15284B]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#7FB3FF] bg-[#15284B] text-sky-200">
              <Flower2 className="h-6 w-6" />
            </div>
            <h2 className="mt-3 font-serif text-xl font-bold tracking-wider text-[#15284B]">
              AVELORA
            </h2>
            <p className="text-[11px] font-semibold tracking-widest text-[#2563EB]">
              FLORIST & GIFT STUDIO · EST. 2022
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-600">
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
                className="cursor-pointer rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
              >
                Jelajahi Katalog
              </button>
              <button
                type="button"
                onClick={() => setIsAboutOpen(false)}
                className="cursor-pointer rounded-xl border border-sky-300 bg-white px-4 py-2 text-xs font-semibold text-[#15284B] hover:bg-sky-100"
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