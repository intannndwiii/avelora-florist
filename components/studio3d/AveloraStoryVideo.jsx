'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flower2, Sparkles } from 'lucide-react';

const STORY_SLIDES = [
  {
    id: 'signature',
    label: 'Buket Biru Signature',
    caption: 'Rangkaian mawar lembut dengan Korean wrap biru menenangkan',
    img: '/images/bouquets/Buket Bunga Nuansa Biru.jpg',
    action: 'catalog',
    cta: 'Lihat Katalog',
  },
  {
    id: 'celebration',
    label: 'Momen Spesial',
    caption: 'Dirangkai penuh perhatian untuk ulang tahun, wisuda & perayaan',
    img: '/images/bouquets/birthday-bouquet.jpg',
    action: 'catalog',
    cta: 'Jelajahi Koleksi',
  },
  {
    id: 'custom',
    label: 'Custom Studio',
    caption: 'Atur sendiri isi buket, warna kertas wrap & kartu ucapanmu',
    img: '/images/bouquets/beauty-bouquet.jpg',
    action: 'builder',
    cta: 'Rangkai Buket',
  },
];

export default function AveloraStoryVideo({ onGoToCatalog, onGoToBuilder }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STORY_SLIDES[activeIdx];

  const handleAction = (action) => {
    if (action === 'builder') {
      onGoToBuilder?.();
    } else {
      onGoToCatalog?.();
    }
  };

  return (
    <section className="relative w-full overflow-hidden border-t border-sky-200/80 bg-gradient-to-b from-[#E6F1FF] via-[#F2F8FF] to-[#E3EFFF] py-14 text-[#13264A]">
      {/* AKSEN DEKORASI BIRU HALUS DI SUDUT */}
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#60A5FA]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-[#2563EB]/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* HEADER BAGIAN */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#1D4ED8] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>Cerita Avelora Studio</span>
          </div>

          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#3B82F6]" />
            <h2 className="font-serif text-3xl font-bold tracking-wide text-[#15284B] sm:text-4xl">
              Avelora
            </h2>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#3B82F6]" />
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            Setiap rangkaian menyimpan cerita istimewa. Gulir ke bawah untuk menjelajahi katalog
            buket, hadiah custom, dan kisah studio kami di Semarang.
          </p>
        </div>

        {/* BINGKAI UTAMA BUKET BIRU */}
        <div className="mx-auto mt-8 max-w-md">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.75, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="group relative overflow-hidden rounded-3xl border-2 border-[#7FB3FF]/80 bg-white p-3 shadow-xl"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-sky-50">
              <img
                src={current.img}
                alt={current.label}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#15284B]/85 via-[#15284B]/40 to-transparent p-4 text-left text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold text-sky-100 backdrop-blur-xs">
                  <Flower2 className="h-3 w-3 text-sky-200" />
                  <span>{current.label}</span>
                </span>
                <p className="mt-1.5 text-xs font-medium leading-snug text-white/95">
                  {current.caption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* PILL PEMILIH FOTO BUKET + TOMBOL AKSI BIRU */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {STORY_SLIDES.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    active
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'border border-sky-200 bg-white/90 text-[#15284B] hover:bg-sky-100'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => handleAction(current.action)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-5 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110"
            >
              <span>{current.cta}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}