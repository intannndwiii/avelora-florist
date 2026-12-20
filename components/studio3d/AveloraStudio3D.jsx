'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  DoorOpen,
  Flower2,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Truck,
  Wand2,
  X,
} from 'lucide-react';
import { SIGNATURE_BOUQUETS, STUDIO_INFO } from '@/lib/data/floristData';
import { formatIDR } from '@/lib/formatters';
import StudioBackground from './StudioBackground';
import MenuBoard from './MenuBoard';
import CashierDesk from './CashierDesk';
import DisplayCase from './DisplayCase';
import CustomStudioDoor from './CustomStudioDoor';
import MainCharacter from './MainCharacter';

const ETALASE_CATEGORIES = [
  {
    id: 'flower',
    name: 'Flower',
    price: 'Mulai 135K',
    desc: 'Rangkaian bunga segar pilihan dengan Korean wrap premium dan kartu ucapan.',
  },
  {
    id: 'money',
    name: 'Money',
    price: 'Mulai 150K',
    desc: 'Susunan uang rapi dengan aksen bunga kering dan pita satin mewah.',
  },
  {
    id: 'snack',
    name: 'Snack',
    price: 'Mulai 135K',
    desc: 'Kombinasi camilan favorit yang dirangkai manis untuk segala momen.',
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    price: 'Mulai 165K',
    desc: 'Buket cokelat premium dengan sentuhan floral yang romantis.',
  },
  {
    id: 'doll',
    name: 'Doll',
    price: 'Mulai 198K',
    desc: 'Boneka beruang lembut dipadukan dengan bunga pastel yang manis.',
  },
  {
    id: 'beauty',
    name: 'Beauty',
    price: 'Mulai 210K',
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
    // Ignore audio errors
  }
}

export default function AveloraStudio3D({ onNavigateZone, cartCount = 0, onOpenCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isEnteringStudio, setIsEnteringStudio] = useState(false);
  const [bellToast, setBellToast] = useState('');
  const [isLightsOn, setIsLightsOn] = useState(true);

  // Kunci scroll halaman + tombol Escape saat modal terbuka
  useEffect(() => {
    if (!selectedProduct && !isAboutOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setIsAboutOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProduct, isAboutOpen]);

  const handleRingBell = () => {
    playBellChime();
    setBellToast('Ting! Kasir Avelora siap membantu pesananmu 🌸');
    setTimeout(() => setBellToast(''), 2500);
  };

  const handleEnterCustomStudio = () => {
    setIsEnteringStudio(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      onNavigateZone?.('builder');
      setIsEnteringStudio(false);
    }, 420);
  };

  return (
    <section className="relative min-h-screen w-full overflow-x-hidden bg-[#DCEAF7]">
      {/* Kanvas Game 2.5D */}
      <motion.div
        animate={
          isEnteringStudio
            ? { scale: 1.12, opacity: 0 }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.42, ease: 'easeInOut' }}
        className="relative mx-auto h-[calc(100vh-56px)] min-h-[600px] w-full max-w-[1280px] overflow-hidden pt-4 shadow-2xl"
      >
        {/* Layer 1: Background Dinding, Lantai, Lampu Gantung & Papan Nama (Terkunci Kokoh) */}
        <div className="absolute inset-0 z-0">
          <StudioBackground
            onOpenAbout={() => setIsAboutOpen(true)}
            isLightsOn={isLightsOn}
            onToggleLights={() => setIsLightsOn((prev) => !prev)}
          />
        </div>

        {/* Overlay Redup Hangat + Spotlight Hangat di Area Pajangan saat Sakelar Lampu Dimatikan */}
        {!isLightsOn && (
          <div
            className="pointer-events-none absolute inset-0 z-[15] transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(circle at 50% 58%, rgba(253, 224, 71, 0.16) 0%, rgba(30, 27, 75, 0.42) 68%)',
            }}
          />
        )}

        {/* Layer 2: Midground (Pintu Studio Kiri, Rak Bunga Tengah, Papan Menu Kanan) */}
        <div className="pointer-events-none absolute inset-0 z-10 mx-auto max-w-[1200px]">
          {/* Pintu Custom Bouquet Studio Kiri Bawah (sejajar di garis lantai, jarak aman dari tepi) */}
          <div className="pointer-events-auto absolute bottom-[5%] left-2 hidden shrink-0 sm:left-12 sm:block">
            <CustomStudioDoor onEnterStudio={handleEnterCustomStudio} />
          </div>

          {/* Rak Bunga Terbuka Tengah Bawah (sejajar di garis lantai) */}
          <div className="pointer-events-auto absolute bottom-[5%] left-1/2 w-[92%] max-w-[340px] -translate-x-1/2 sm:w-[440px] sm:max-w-none md:w-[500px]">
            <DisplayCase
              categories={ETALASE_CATEGORIES}
              onSelectProduct={(item) => setSelectedProduct(item)}
            />
          </div>

          {/* Papan Menu Kanan Atas */}
          <div className="pointer-events-auto absolute right-4 top-[12%] hidden w-[195px] sm:right-8 sm:block sm:w-[225px]">
            <MenuBoard onOpenCatalog={() => onNavigateZone?.('catalog')} />
          </div>
        </div>

        {/* Layer 3: Foreground (Meja Kasir Kanan Bawah & Karakter Utama) */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1200px]">
          {/* Meja Kasir & Karakter Kasir Kanan Bawah (menempel sejajar di garis lantai) */}
          <div className="pointer-events-auto absolute bottom-[5%] right-4 hidden w-[185px] sm:right-8 sm:block sm:w-[215px]">
            <CashierDesk
              onCheckout={() => onNavigateZone?.('checkout')}
              onRingBell={handleRingBell}
            />
          </div>

          {/* Karakter Utama di Depan Toko (berjalan di lantai antara meja kasir & pintu studio) */}
          <div className="hidden sm:block">
            <MainCharacter />
          </div>
        </div>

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
      </motion.div>

      {/* Akses Cepat Mobile (< 640px) agar fitur pintu, katalog & kasir tetap jelas */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[#C5DCF2] bg-[#EAF4FC] px-4 py-3 sm:hidden">
        <button
          type="button"
          onClick={() => onNavigateZone?.('catalog')}
          className="rounded-full bg-[#244A91] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm"
        >
          Katalog
        </button>
        <button
          type="button"
          onClick={handleEnterCustomStudio}
          className="rounded-full bg-[#E6C778] px-3.5 py-1.5 text-xs font-bold text-[#1C3152] shadow-sm"
        >
          Custom Studio
        </button>
        <button
          type="button"
          onClick={() => onNavigateZone?.('checkout')}
          className="rounded-full border border-[#244A91] bg-white px-3.5 py-1.5 text-xs font-bold text-[#244A91]"
        >
          Kasir
        </button>
        <button
          type="button"
          onClick={() => setIsLightsOn((prev) => !prev)}
          className="rounded-full border border-[#A9C9EA] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C3152]"
        >
          {isLightsOn ? '💡 Redup' : '💡 Terang'}
        </button>
      </div>

      {/* Area Produk Unggulan (Featured Bouquet) */}
      <div className="border-t border-[#C5DCF2] bg-gradient-to-b from-[#EAF4FC] to-[#FFFDF8] px-4 py-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full border border-[#A9C9EA] bg-[#DCEAF7] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#244A91]">
                Featured Bouquet
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#1C3152] sm:text-3xl">
                Pilihan Unggulan &amp; Best Seller
              </h2>
              <p className="mt-1 text-sm text-[#244A91]">
                Koleksi terfavorit yang siap dirangkai segar untuk momen spesialmu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateZone?.('catalog')}
              className="rounded-full border border-[#244A91] px-4 py-2 text-xs font-bold text-[#244A91] transition-colors hover:bg-[#244A91] hover:text-[#FFFDF8]"
            >
              Lihat Semua Katalog →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SIGNATURE_BOUQUETS.slice(0, 4).map((bouquet) => (
              <motion.div
                key={bouquet.id}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-2xl border border-[#A9C9EA] bg-white p-4 shadow-sm transition-shadow hover:shadow-[0_10px_24px_rgba(36,74,145,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#244A91]">
                      {bouquet.categoryLabel}
                    </span>
                    {bouquet.badge && (
                      <span className="rounded-full bg-[#E8B8BE]/40 px-2.5 py-0.5 text-[10px] font-bold text-[#1C3152]">
                        {bouquet.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-serif text-base font-bold text-[#1C3152]">
                    {bouquet.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                    {bouquet.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EAF4FC] pt-3">
                  <span className="text-sm font-extrabold text-[#1C3152]">
                    {formatIDR(bouquet.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigateZone?.('catalog')}
                    className="rounded-full bg-[#244A91] px-3 py-1.5 text-[11px] font-bold text-[#FFFDF8] transition-colors hover:bg-[#1C3152]"
                  >
                    Lihat Produk
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust & Customer Experience */}
      <div className="border-t border-[#C5DCF2] bg-[#DCEAF7]/60 px-4 py-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#A9C9EA] bg-[#FFFDF8] p-4 shadow-sm">
            <div className="flex items-center gap-2 text-[#244A91]">
              <Sparkles className="h-4 w-4 text-[#E6C778]" />
              <h4 className="font-serif text-sm font-bold text-[#1C3152]">
                Layanan Pemesanan
              </h4>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#244A91]">
              {STUDIO_INFO.openOrderBatch.batchName} · {STUDIO_INFO.openOrderBatch.status}.
            </p>
          </div>

          <div className="rounded-2xl border border-[#A9C9EA] bg-[#FFFDF8] p-4 shadow-sm">
            <div className="flex items-center gap-2 text-[#244A91]">
              <Truck className="h-4 w-4 text-[#E6C778]" />
              <h4 className="font-serif text-sm font-bold text-[#1C3152]">
                Pengiriman Cepat
              </h4>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#244A91]">
              {STUDIO_INFO.openOrderBatch.cutoffNote}.
            </p>
          </div>

          <div className="rounded-2xl border border-[#A9C9EA] bg-[#FFFDF8] p-4 shadow-sm">
            <div className="flex items-center gap-2 text-[#244A91]">
              <MapPin className="h-4 w-4 text-[#E6C778]" />
              <h4 className="font-serif text-sm font-bold text-[#1C3152]">
                Lokasi &amp; Jam Buka
              </h4>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#244A91]">
              {STUDIO_INFO.address} · {STUDIO_INFO.operatingHours}
            </p>
          </div>

          <div className="rounded-2xl border border-[#A9C9EA] bg-[#FFFDF8] p-4 shadow-sm">
            <div className="flex items-center gap-2 text-[#244A91]">
              <MessageCircle className="h-4 w-4 text-[#E6C778]" />
              <h4 className="font-serif text-sm font-bold text-[#1C3152]">
                Konsultasi Chat Studio
              </h4>
            </div>
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                onNavigateZone?.('chat');
              }}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#244A91] px-3 py-1.5 text-[11px] font-bold text-[#FFFDF8] hover:bg-[#1C3152]"
            >
              Chat Studio ({STUDIO_INFO.instagram})
            </button>
          </div>
        </div>
      </div>

      {/* Modal Detail Produk Etalase (1 kondisi tunggal tanpa AnimatePresence agar tidak nyangkut saat double-click) */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center overscroll-contain bg-slate-900/55 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border-2 border-[#3b5d91] bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(null);
              }}
              className="absolute right-4 top-4 rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              Koleksi Etalase Avelora
            </div>

            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              {selectedProduct.name} Bouquet
            </h3>
            <p className="mt-1 text-sm font-bold text-blue-600">
              {selectedProduct.price}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedProduct.desc}
            </p>

            <div className="mt-6 flex gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const categoryId = selectedProduct.id;
                  setSelectedProduct(null);
                  try {
                    sessionStorage.setItem('avelora_catalog_category', categoryId);
                  } catch {
                    // Ignore storage errors
                  }
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  onNavigateZone?.('catalog', categoryId);
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow hover:bg-blue-700"
              >
                <ShoppingBag className="h-4 w-4" />
                Lihat di Katalog
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProduct(null);
                  handleEnterCustomStudio();
                }}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-blue-600 px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50"
              >
                <Wand2 className="h-4 w-4" />
                Rangkai Custom
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Tentang Avelora & Cara Pesan Custom */}
      <AnimatePresence>
        {isAboutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsAboutOpen(false);
            }}
            className="fixed inset-0 z-[80] flex items-center justify-center overscroll-contain bg-slate-900/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border-2 border-[#3b5d91] bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsAboutOpen(false)}
                className="absolute right-4 top-4 rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="text-xl font-extrabold text-slate-900">
                AVELORA Florist &amp; Gift Studio
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5 text-blue-600" />
                Buka Setiap Hari · 09.00 - 21.00 WIB
              </p>

              <div className="mt-4 space-y-3">
                {CUSTOM_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                      {s.step}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{s.title}</p>
                      <p className="text-xs text-slate-600">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
