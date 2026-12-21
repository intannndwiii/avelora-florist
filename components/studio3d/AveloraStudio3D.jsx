'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Copy,
  Check,
  ExternalLink,
  Eye,
  Flower2,
  MapPin,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import StudioBackground from './StudioBackground';
import MenuBoard from './MenuBoard';
import CashierDesk from './CashierDesk';
import DisplayCase from './DisplayCase';
import CustomStudioDoor from './CustomStudioDoor';
import MainCharacter from './MainCharacter';

const CANDIDATE_BG_IMAGES = [
  '/images/studio-bg.jpg',
  '/images/studio-bg.webp',
  '/images/studio-bg.png',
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
    img: '/images/studio-bg.jpg',
    desc: 'Rangkaian bunga segar pilihan dengan Korean wrap premium dan kartu ucapan.',
  },
  {
    id: 'money',
    name: 'Money',
    price: 'Mulai 150K',
    img: '/images/studio-bg.jpg',
    desc: 'Susunan uang rapi dengan aksen bunga kering dan pita satin mewah.',
  },
  {
    id: 'snack',
    name: 'Snack',
    price: 'Mulai 135K',
    img: '/images/studio-bg.jpg',
    desc: 'Kombinasi camilan favorit yang dirangkai manis untuk segala momen.',
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    price: 'Mulai 165K',
    img: '/images/studio-bg.jpg',
    desc: 'Buket cokelat premium dengan sentuhan floral yang romantis.',
  },
  {
    id: 'doll',
    name: 'Doll',
    price: 'Mulai 198K',
    img: '/images/studio-bg.jpg',
    desc: 'Boneka beruang lembut dipadukan dengan bunga pastel yang manis.',
  },
  {
    id: 'beauty',
    name: 'Beauty',
    price: 'Mulai 210K',
    img: '/images/studio-bg.jpg',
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
    title: 'Atur Warna Kertas & Pita',
    desc: 'Padukan warna Korean wrap, pita satin, dan kartu ucapan personal di studio interaktif.',
  },
  {
    step: '03',
    title: 'Checkout & Jadwal Kirim',
    desc: 'Pilih slot pengiriman atau ambil di studio, lalu selesaikan pembayaran via QRIS, Transfer, atau COD.',
  },
];

function playBellChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1046.5, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1567.98, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
    // Abaikan error audio browser
  }
}

export default function AveloraStudio3D({ onNavigateZone }) {
  const bubbleTimerRef = useRef(null);
  const bellTimerRef = useRef(null);
  const enterTimerRef = useRef(null);

  const [bgIndex] = useState(0);
  const [bubble, setBubble] = useState(null);
  // 'etalase' | 'custom' | 'lokasi' | null
  const [activePanel, setActivePanel] = useState(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isLightsOn, setIsLightsOn] = useState(true);
  const [bellToast, setBellToast] = useState('');
  const [isEnteringStudio, setIsEnteringStudio] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [kasirTapCount, setKasirTapCount] = useState(0);
  const [floristTapCount, setFloristTapCount] = useState(0);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      if (bellTimerRef.current) clearTimeout(bellTimerRef.current);
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activePanel && !isAboutOpen && !selectedProduct) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePanel(null);
        setIsAboutOpen(false);
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePanel, isAboutOpen, selectedProduct]);

  const showBubble = (who, text) => {
    setBubble({ who, text });
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => {
      setBubble((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const handleRingBell = () => {
    playBellChime();
    setBellToast('Ting! Kasir Avelora siap membantu pesananmu 🌸');
    if (bellTimerRef.current) clearTimeout(bellTimerRef.current);
    bellTimerRef.current = setTimeout(() => setBellToast(''), 2500);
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
    if (isEnteringStudio) return;
    setIsEnteringStudio(true);
    showBubble('florist', 'Pintu terbuka... masuk ke dunia buket Avelora!');
    enterTimerRef.current = setTimeout(() => {
      goBuilder();
    }, 650);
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

  const safeBgIndex =
    CANDIDATE_BG_IMAGES.length > 0
      ? ((bgIndex % CANDIDATE_BG_IMAGES.length) + CANDIDATE_BG_IMAGES.length) %
        CANDIDATE_BG_IMAGES.length
      : 0;
  const currentBgSrc = CANDIDATE_BG_IMAGES[safeBgIndex] ?? '/images/studio-bg.jpg';

  return (
    <section
      data-bg={currentBgSrc}
      className="relative min-h-screen w-full overflow-x-hidden bg-[#DCEAF7]"
    >
      {/* Kanvas Game 2.5D — Full Kiri ke Kanan */}
      <motion.div
        animate={
          isEnteringStudio
            ? { scale: 1.06, opacity: 0 }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.42, ease: 'easeInOut' }}
        className="relative h-[calc(100vh-56px)] min-h-[600px] w-full overflow-hidden pt-4 shadow-2xl"
      >
        {/* Layer 1: Background Dinding, Lantai, Lampu Gantung & Papan Nama */}
        <div className="absolute inset-0 z-0 w-full">
          <StudioBackground
            onOpenAbout={() => setIsAboutOpen(true)}
            isLightsOn={isLightsOn}
            onToggleLights={() => setIsLightsOn((prev) => !prev)}
          />
        </div>

        {/* Overlay Redup Hangat saat Sakelar Lampu Dimatikan */}
        {!isLightsOn && (
          <div
            className="pointer-events-none absolute inset-0 z-[15] transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(circle at 50% 58%, rgba(253, 224, 71, 0.16) 0%, rgba(30, 27, 75, 0.42) 68%)',
            }}
          />
        )}

        {/* Layer 2: Midground — Full Bleed */}
        <div className="pointer-events-none absolute inset-0 z-10 w-full">
          <div className="pointer-events-auto absolute bottom-[5%] left-3 hidden shrink-0 sm:left-8 lg:left-12 sm:block">
            <CustomStudioDoor onEnterStudio={handleOpenDoorAndEnter} />
          </div>

          <div className="pointer-events-auto absolute bottom-[5%] left-1/2 w-[92%] max-w-[360px] -translate-x-1/2 sm:w-[460px] sm:max-w-none md:w-[540px] lg:w-[620px]">
            <DisplayCase
              categories={ETALASE_CATEGORIES}
              onSelectProduct={(item) => setSelectedProduct(item)}
            />
          </div>

          <div className="pointer-events-auto absolute right-3 top-[12%] hidden w-[200px] sm:right-6 lg:right-10 sm:block sm:w-[235px]">
            <MenuBoard onOpenCatalog={() => onNavigateZone?.('catalog')} />
          </div>
        </div>

        {/* Layer 3: Foreground — Full Bleed */}
        <div className="pointer-events-none absolute inset-0 z-20 w-full">
          <div className="pointer-events-auto absolute bottom-[5%] right-3 hidden w-[195px] sm:right-6 lg:right-10 sm:block sm:w-[230px]">
            <CashierDesk
              onCheckout={() => onNavigateZone?.('checkout')}
              onRingBell={handleRingBell}
            />
          </div>

          <div className="hidden sm:block">
            <MainCharacter />
          </div>
        </div>

        {/* Speech Bubble Karakter */}
        <AnimatePresence>
          {bubble && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute bottom-24 left-1/2 z-30 -translate-x-1/2 rounded-2xl border border-sky-300 bg-white/95 px-4 py-2 text-xs font-semibold text-[#15284B] shadow-lg backdrop-blur"
            >
              {bubble.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toast Notifikasi Bel Kasir */}
        <AnimatePresence>
          {bellToast && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-full border border-amber-300 bg-white/95 px-4 py-1.5 text-xs font-bold text-[#1e3a8a] shadow-lg backdrop-blur"
            >
              {bellToast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Area Klik Interaktif */}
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

      {/* Bar Tombol Cepat — Full Lebar */}
      <div className="z-20 mt-3 flex w-full flex-wrap items-center justify-center gap-2 px-4 pb-4">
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
          Katalog
        </button>
        <button
          type="button"
          onClick={goLocation}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          Custom Studio
        </button>
        <button
          type="button"
          onClick={() => setIsLightsOn((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7FB3FF]/40 bg-[#1E3A6E] px-4 py-1.5 text-xs font-semibold text-sky-100 shadow transition hover:bg-[#284B8C]"
        >
          {isLightsOn ? '💡 Redup' : '💡 Terang'}
        </button>
      </div>

      {/* Panel 1: Etalase Toko */}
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
                <h2 className="font-serif text-xl font-bold text-[#15284B]">Etalase Toko Avelora</h2>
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

      {/* Panel 2: Cara Pesan Custom */}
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
                <h2 className="font-serif text-xl font-bold text-[#15284B]">Cara Pesan Custom</h2>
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

      {/* Panel 3: Lokasi & Jam Buka */}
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
                <h2 className="font-serif text-xl font-bold text-[#15284B]">Lokasi &amp; Jam Buka</h2>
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

      {/* Modal Detail Produk Etalase */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1E3A]/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border-2 border-[#7FB3FF]/60 bg-[#F0F6FF] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tutup Detail Produk"
                className="absolute right-4 top-4 cursor-pointer rounded-full p-1.5 text-[#15284B]/70 hover:bg-sky-200/60 hover:text-[#15284B]"
              >
                <X className="h-5 w-5" />
              </button>
              <h3 className="font-serif text-lg font-bold text-[#15284B]">
                {selectedProduct.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                {selectedProduct.price}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {selectedProduct.desc}
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="cursor-pointer rounded-xl border border-sky-300 bg-white px-4 py-2 text-xs font-semibold text-[#15284B]"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(null);
                    goCatalog();
                  }}
                  className="cursor-pointer rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                >
                  Buka Katalog →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal: Tentang Avelora */}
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
                  Lihat Katalog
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