'use client';

import { motion } from 'framer-motion';
import { DoorOpen, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function CustomStudioDoor({ onEnterStudio }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Papan Nama Custom Bouquet Studio di Atas Pintu */}
      <div className="mb-2 rounded-xl border-2 border-[#E6C778] bg-[#1C3152] px-3 py-1.5 text-center text-[#FFFDF8] shadow-md">
        <p className="font-serif text-[10px] font-bold tracking-widest text-[#E6C778] uppercase">
          Custom Bouquet Studio
        </p>
        <p className="text-[9px] text-[#C5DCF2]">Rangkai Buket Sendiri · Mulai 85K</p>
      </div>

      {/* Kusen & Pintu Interaktif */}
      <div
        onClick={onEnterStudio}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onEnterStudio?.();
        }}
        className="group relative h-[270px] w-[168px] cursor-pointer rounded-t-[84px] border-4 border-[#8b5e3c] bg-gradient-to-b from-[#d6b89c] via-[#f5e6d3] to-[#e8d5c4] p-1 shadow-[0_14px_30px_rgba(15,23,42,0.3)]"
        style={{ perspective: '700px' }}
      >
        {/* Cahaya Hangat dari Dalam Studio saat Pintu Terbuka */}
        <motion.div
          animate={{ opacity: isHovered ? 0.95 : 0.25 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-1 rounded-t-[68px] bg-gradient-to-b from-amber-300/80 via-yellow-100/70 to-amber-200/40 blur-[2px]"
        />

        {/* Daun Pintu yang Berayun Terbuka saat Hover */}
        <motion.div
          animate={{
            rotateY: isHovered ? -24 : 0,
            boxShadow: isHovered
              ? '10px 10px 24px rgba(30, 58, 138, 0.35)'
              : '0px 4px 10px rgba(15, 23, 42, 0.2)',
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          style={{ transformOrigin: 'left center' }}
          className="relative z-10 flex h-full w-full flex-col items-center justify-between rounded-t-[66px] border-2 border-[#244A91] bg-gradient-to-b from-[#244A91] to-[#1C3152] p-3 text-[#FFFDF8]"
        >
          {/* Jendela Kaca Pintu */}
          <div className="mt-2 grid h-20 w-full grid-cols-2 gap-1.5 rounded-t-[44px] border-2 border-amber-200/40 bg-amber-100/20 p-1.5">
            <div className="rounded-tl-[34px] bg-amber-100/70" />
            <div className="rounded-tr-[34px] bg-amber-100/70" />
          </div>

          {/* Tanda Workshop Open */}
          <div className="rounded-lg border border-amber-300/60 bg-[#fdfaf5] px-2 py-1 text-center shadow">
            <p className="text-[9px] font-extrabold tracking-wider text-[#1e3a8a]">
              WORKSHOP OPEN
            </p>
            <p className="text-[8px] font-medium text-slate-500">
              Buka · Rangkai Buket
            </p>
          </div>

          {/* Tombol Masuk Studio */}
          <div className="mb-1 flex items-center justify-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#E6C778] to-[#d4b25e] px-3 py-1 text-[9px] font-bold text-[#1C3152] shadow">
            {isHovered ? (
              <Sparkles className="h-3 w-3 shrink-0 text-[#1C3152]" />
            ) : (
              <DoorOpen className="h-3 w-3 shrink-0" />
            )}
            <span>Masuk Studio →</span>
          </div>

          {/* Gagang Pintu */}
          <div className="absolute right-2.5 top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded-full bg-amber-300 shadow" />
        </motion.div>
      </div>

      {/* Keset Selamat Datang Menempel Rata di Lantai */}
      <div className="mt-0.5 w-36 rounded-sm border border-[#B89F7D]/60 bg-[#E8D6C5]/90 py-1 text-center text-[8px] font-bold tracking-[0.2em] text-[#5C3A21]">
        SELAMAT DATANG
      </div>
    </div>
  );
}
