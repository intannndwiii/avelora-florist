'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Bell,
  Clock,
  Copy,
  Check,
  DoorOpen,
  ExternalLink,
  Eye,
  Flower2,
  MapPin,
  ShoppingBag,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';

const CANDIDATE_BG_IMAGES = [
  '/images/studio-blue.jpg',
  '/images/studio-blue.png',
  '/images/studio-bg.jpg',
];

const STUDIO_ADDRESS = 'Jl. Kemang Raya No. 48, Jakarta Selatan, 12730';
const STUDIO_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya+No.+48,+Jakarta+Selatan+12730';
const STUDIO_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Jl.+Kemang+Raya+No.+48,+Jakarta+Selatan&output=embed';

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

const CUSTOM_STEPS = [
  {
    step: '01',
    title: 'Pilih Jenis & Isian Buket',
    desc: 'Tentukan bunga segar, uang, snack, cokelat, boneka, atau kombinasi sesuai momen penerima.',
  },
  {
    step: '02',
    title: 'Pilih Warna Wrap & Pita',
    desc: 'Sesuaikan nuansa biru segar, pastel, atau warna favoritmu agar buket makin berkarakter.',
  },
  {
    step: '03',
    title: 'Tulis Kartu Ucapan',
    desc: 'Tambahkan pesan personal untuk wisuda, ulang tahun, anniversary, atau hadiah spesial.',
  },
  {
    step: '04',
    title: 'Checkout & Pengiriman',
    desc: 'Lanjutkan ke keranjang/kasir untuk bayar QRIS dan pilih ambil di studio atau GoSend.',
  },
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
  const bubbleTimerRef = useRef(null);
  const enterTimerRef = useRef(null);

  const [bgIndex, setBgIndex] = useState(0);
  const [bubble, setBubble] = useState(null);
  // 'etalase' | 'custom' | 'lokasi' | null
  const [activePanel, setActivePanel] = useState(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isEnteringBouquetWorld, setIsEnteringBouquetWorld] = useState(false);
  const [kasirTapCount, setKasirTapCount] = useState(0);
  const [floristTapCount, setFloristTapCount] = useState(0);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.6 });

  const kasirPointerX = useTransform(smoothX, [-1, 1], [-2, 2]);
  const kasirPointerY = useTransform(smoothY, [-1, 1], [-1.5, 1.5]);
  const floristPointerX = useTransform(smoothX, [-1, 1], [-2.5, 2.5]);
  const floristPointerY = useTransform(smoothY, [-1, 1], [-1.5, 1.5]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activePanel && !isAboutOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePanel(null);
        setIsAboutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePanel, isAboutOpen]);

  const showBubble = (who, text) => {
    setBubble({ who, text });
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => {
      setBubble((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const handlePointerMove = (e) => {
    const rect = sceneRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const relX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const relY = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    rawX.set((relX - 0.5) * 2);
    rawY.set((relY - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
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
      'Hai! Yuk buka pintu dan masuk ke dunia buket custom!',
      'Bisa pilih bunga segar, uang, snack, cokelat, boneka, sampai wrap biru!',
      'Klik pintu studio di kanan buat langsung masuk ke ruang buket!',
    ];
    showBubble('florist', replies[floristTapCount % replies.length]);
  };

  const goCatalog = () => {
    if (onNavigateZone) {
      onNavigateZone('catalog');
    } else if (typeof window !== 'undefined') {
      window.location.hash = '#/katalog';
    }
  };

  const goKasir = () => {
    if (onNavigateZone) {
      onNavigateZone('kasir-checkout');
    } else if (typeof window !== 'undefined') {
      window.location.hash = '#/kasir';
    }
  };

  const goBuilder = () => {
    if (onNavigateZone) {
      onNavigateZone('builder');
    } else if (typeof window !== 'undefined') {
      window.location.hash = '#/custom';
    }
  };

  const goLocation = () => {
    if (onNavigateZone) {
      onNavigateZone('location');
    } else if (typeof window !== 'undefined') {
      window.location.hash = '#/lokasi';
    }
  };

  const handleOpenDoorAndEnter = () => {
    if (isEnteringBouquetWorld) return;
    setIsEnteringBouquetWorld(true);
    showBubble('florist', 'Pintu terbuka... masuk ke dunia buket Avelora!');
    enterTimerRef.current = setTimeout(() => {
      goBuilder();
    }, 850);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard?.writeText(STUDIO_ADDRESS);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Abaikan jika clipboard ditolak
    }
  };

  const currentBgSrc = CANDIDATE_BG_IMAGES[bgIndex];

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#13264A] pt-14">
      {/* SCENE UTAMA */}
      <motion.div
        ref={sceneRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        animate={
          isEnteringBouquetWorld
            ? { scale: 1.18, x: '-4%', y: '-2%' }
            : { scale: 1, x: '0%', y: '0%' }
        }
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '83% 62%' }}
        className="relative aspect-video w-full max-w-[1440px] overflow-hidden rounded-2xl border border-[#7FB3FF]/40 bg-[#1B3664] shadow-2xl"
      >
        {/* 1. FOTO ASLI TOKO BIRU */}
        <img
          src={currentBgSrc}
          alt="AVELORA Florist & Gift Studio"
          onError={() =>
            setBgIndex((prev) => (prev + 1 < CANDIDATE_BG_IMAGES.length ? prev + 1 : prev))
          }
          className="h-full w-full select-none object-cover"
        />

        {/* 2. ORANG KASIR YANG SUDAH ADA DI FOTO */}
        <motion.div
          style={{
            x: kasirPointerX,
            y: kasirPointerY,
            WebkitMaskImage:
              'radial-gradient(ellipse 9% 12% at 15.8% 65%, #000 58%, transparent 98%)',
            maskImage:
              'radial-gradient(ellipse 9% 12% at 15.8% 65%, #000 58%, transparent 98%)',
            transformOrigin: '15.8% 74%',
          }}
          animate={{
            y: [0, -2.5, 0],
            rotate: [-0.8, 0.9, -0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: 3.1,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <motion.img
            key={`kasir-img-${kasirTapCount}`}
            src={currentBgSrc}
            alt=""
            animate={
              kasirTapCount > 0
                ? { y: [0, -4, 0, -1.5, 0], scale: [1, 1.018, 1] }
                : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.45, ease: 'easeOut' }}
            style={{ transformOrigin: '15.8% 74%' }}
            className="h-full w-full select-none object-cover"
          />
        </motion.div>

        {/* 3. ORANG FLORIST YANG SUDAH ADA DI FOTO */}
        <motion.div
          style={{
            x: floristPointerX,
            y: floristPointerY,
            WebkitMaskImage:
              'radial-gradient(ellipse 9% 15.5% at 79.2% 79%, #000 58%, transparent 98%)',
            maskImage:
              'radial-gradient(ellipse 9% 15.5% at 79.2% 79%, #000 58%, transparent 98%)',
            transformOrigin: '79.2% 91%',
          }}
          animate={{
            y: [0, -3, 0],
            rotate: [0.8, -0.9, 0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.8,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <motion.img
            key={`florist-img-${floristTapCount}`}
            src={currentBgSrc}
            alt=""
            animate={
              floristTapCount > 0
                ? { y: [0, -4.5, 0, -2, 0], scale: [1, 1.02, 1] }
                : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.45, ease: 'easeOut' }}
            style={{ transformOrigin: '79.2% 91%' }}
            className="h-full w-full select-none object-cover"
          />
        </motion.div>

        {/* TRANSISI BUKA PINTU MASUK KE DUNIA BUKET */}
        <AnimatePresence>
          {isEnteringBouquetWorld && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1.05 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-br from-[#2563EB]/75 via-[#1E3A8A]/85 to-[#0F172A]/95 text-center backdrop-blur-[2px]"
            >
              <motion.div
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.12, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-sky-200 bg-white/15 text-sky-100 shadow-xl"
              >
                <Flower2 className="h-8 w-8" />
              </motion.div>
              <p className="mt-3 font-serif text-xl font-bold tracking-wide text-white drop-shadow">
                Masuk ke Dunia Buket Avelora...
              </p>
              <p className="mt-1 text-xs font-medium text-sky-200">
                Menyiapkan meja rangkai &amp; pilihan buket spesialmu
              </p>
            </motion.div>
          )}
        </AnimatePresence>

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
        <button
          type="button"
          onClick={handleTapKasir}
          aria-label="Pencet Karakter Kasir"
          className="group absolute left-[11.5%] top-[55%] z-20 h-[21%] w-[10.5%] cursor-pointer rounded-2xl bg-transparent transition hover:bg-sky-300/10"
        >
          <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E2C275] bg-[#15284B]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#FCE6A6] opacity-0 shadow transition group-hover:opacity-100">
            👋 Pencet Kak Rani
          </span>
        </button>

        <button
          type="button"
          onClick={handleTapFlorist}
          aria-label="Pencet Karakter Florist"
          className="group absolute left-[72%] top-[65%] z-20 h-[28%] w-[14%] cursor-pointer rounded-2xl bg-transparent transition hover:bg-sky-300/10"
        >
          <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E2C275] bg-[#15284B]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#FCE6A6] opacity-0 shadow transition group-hover:opacity-100">
            💐 Pencet Florist
          </span>
        </button>

        <button
          type="button"
          onClick={() => setIsAboutOpen(true)}
          aria-label="Tentang Avelora"
          className="absolute left-[45.5%] top-[21%] h-[5%] w-[9%] cursor-pointer rounded-full bg-transparent transition hover:bg-sky-300/20"
        />

        <button
          type="button"
          onClick={goCatalog}
          aria-label="Lihat Katalog dan Pesan"
          className="absolute left-[11%] top-[39%] h-[6%] w-[16%] cursor-pointer rounded-full bg-transparent transition hover:bg-sky-300/20"
        />

        <button
          type="button"
          onClick={() => setActivePanel('etalase')}
          aria-label="Etalase Toko"
          className="absolute left-[31%] top-[40%] h-[49%] w-[38%] cursor-pointer rounded-2xl bg-transparent transition hover:bg-sky-300/10"
        />

        <button
          type="button"
          onClick={goKasir}
          aria-label="Kasir dan Checkout"
          className="absolute left-[11%] top-[81%] h-[5%] w-[16%] cursor-pointer rounded-lg bg-transparent transition hover:bg-sky-300/20"
        />

        <button
          type="button"
          onClick={handleRingBell}
          aria-label="Bunyikan Bel"
          className="absolute left-[11%] top-[86.5%] h-[4.5%] w-[16%] cursor-pointer rounded-lg bg-transparent transition hover:bg-sky-300/20"
        />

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
      </motion.div>

      {/* BAR TOMBOL CEPAT TERPISAH */}
      <div className="z-20 mt-3 flex flex-wrap items-center justify-center gap-2 px-4 pb-4">
        <button
          type="button"
          onClick={goCatalog}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/50 bg-[#2563EB] px-4 py-1.5 text-xs font-bold text-white shadow transition hover:bg-[#1D4ED8]"
        >
          <Flower2 className="h-3.5 w-3.5" />
          <span>Koleksi Signature</span>
        </button>

        <button
          type="button"
          onClick={() => setActivePanel((prev) => (prev === 'etalase' ? null : 'etalase'))}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold shadow transition ${
            activePanel === 'etalase'
              ? 'border-sky-200 bg-[#2563EB] text-white ring-2 ring-sky-300'
              : 'border-[#7FB3FF]/40 bg-[#1E3A6E] text-sky-100 hover:bg-[#284B8C]'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Etalase Toko</span>
        </button>

        <button
          type="button"
          onClick={goBuilder}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          <Wand2 className="h-3.5 w-3.5" />
          <span>Cara Pesan Custom</span>
        </button>

        <button
          type="button"
          onClick={goLocation}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>Lokasi &amp; Jam Buka</span>
        </button>

        <button
          type="button"
          onClick={goKasir}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Kasir &amp; Checkout</span>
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
          <span>Buka Pintu &amp; Masuk Studio</span>
        </button>
      </div>

      {/* PANEL 1: ETALASE TOKO */}
      <AnimatePresence>
        {activePanel === 'etalase' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePanel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3A]/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#7FB3FF]/60 bg-[#F0F6FF] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePanel(null)}
                aria-label="Tutup Etalase Toko"
                className="absolute right-4 top-4 cursor-pointer rounded-full p-1.5 text-[#15284B]/70 hover:bg-sky-200/60 hover:text-[#15284B]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#2563EB]" />
                <h2 className="font-serif text-xl font-bold text-[#15284B]">
                  Etalase Toko Avelora
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Koleksi etalase segar yang tersedia di toko kami.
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
                          setActivePanel(null);
                          goCatalog();
                        }}
                        className="mt-2 cursor-pointer self-start text-[11px] font-bold text-[#1D4ED8] underline hover:text-[#15284B]"
                      >
                        Lihat di Katalog →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PANEL 2: CARA PESAN CUSTOM */}
      <AnimatePresence>
        {activePanel === 'custom' && (
          <motion.div
            id="cara-pesan-custom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePanel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3A]/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#7FB3FF]/60 bg-[#F0F6FF] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePanel(null)}
                aria-label="Tutup Cara Pesan Custom"
                className="absolute right-4 top-4 cursor-pointer rounded-full p-1.5 text-[#15284B]/70 hover:bg-sky-200/60 hover:text-[#15284B]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-[#2563EB]" />
                <h2 className="font-serif text-xl font-bold text-[#15284B]">
                  Cara Pesan Custom
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Langkah mudah merangkai buket custom sesuai keinginanmu.
              </p>

              <div className="mt-5 space-y-3">
                {CUSTOM_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3.5 rounded-2xl border border-sky-200 bg-white p-3.5 shadow-2xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-xs font-extrabold text-white">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#15284B]">{item.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActivePanel(null);
                    goLocation();
                  }}
                  className="cursor-pointer rounded-xl border border-sky-300 bg-white px-4 py-2 text-xs font-semibold text-[#15284B] hover:bg-sky-100"
                >
                  Lokasi &amp; Jam Buka
                </button>
                <button
                  type="button"
                  onClick={() => setActivePanel(null)}
                  className="cursor-pointer rounded-xl border border-sky-300 bg-white px-4 py-2 text-xs font-semibold text-[#15284B] hover:bg-sky-100"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePanel(null);
                    goBuilder();
                  }}
                  className="cursor-pointer rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                >
                  Mulai Rangkai Custom →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PANEL 3: LOKASI & JAM BUKA */}
      <AnimatePresence>
        {activePanel === 'lokasi' && (
          <motion.div
            id="lokasi-jam-buka"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePanel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3A]/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-[#7FB3FF]/60 bg-[#F0F6FF] p-6 text-left shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePanel(null)}
                aria-label="Tutup Lokasi & Jam Buka"
                className="absolute right-4 top-4 cursor-pointer rounded-full p-1.5 text-[#15284B]/70 hover:bg-sky-200/60 hover:text-[#15284B]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#2563EB]" />
                <h2 className="font-serif text-xl font-bold text-[#15284B]">
                  Lokasi &amp; Jam Buka
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Kunjungi studio kami atau pesan pengiriman langsung ke lokasi tujuan.
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-2xs">
                <iframe
                  title="Peta Studio AVELORA"
                  src={STUDIO_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-44 w-full border-0"
                />
              </div>

              <div className="mt-3 space-y-3">
                <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                      Alamat Studio
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] hover:bg-sky-100"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-[#15284B]">
                    {STUDIO_ADDRESS}
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Jam Operasional</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#15284B]">
                    Setiap Hari · 08.00 – 20.00 WIB
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Melayani Pickup Studio, GoSend Instant &amp; Same-Day.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-2">
                <a
                  href={STUDIO_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300 bg-white px-4 py-2 text-xs font-semibold text-[#15284B] hover:bg-sky-100"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Buka Google Maps</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setActivePanel(null);
                    goCatalog();
                  }}
                  className="cursor-pointer rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                >
                  Lihat Katalog →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: TENTANG AVELORA */}
      <AnimatePresence>
        {isAboutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAboutOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3A]/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border-2 border-[#7FB3FF]/60 bg-[#F0F6FF] p-6 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsAboutOpen(false)}
                aria-label="Tutup Tentang Avelora"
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
                FLORIST &amp; GIFT STUDIO · EST. 2022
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
                  Tutup
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}