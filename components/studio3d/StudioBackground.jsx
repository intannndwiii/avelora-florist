'use client';

import { motion } from 'framer-motion';

export default function StudioBackground({ onOpenAbout, isLightsOn = true, onToggleLights }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Dinding Biru Pastel Polos Lembut + Wainscoting Krem-Putih */}
      <div className="absolute inset-x-0 top-0 bottom-[15%] bg-gradient-to-b from-[#DCEAF7] to-[#EAF4FC]">
        {/* Wainscoting / Panel Dinding Bawah Krem-Putih */}
        <div className="absolute inset-x-0 bottom-0 h-[34%] border-t-4 border-[#A9C9EA] bg-[#FFFDF8]">
          <div className="mx-auto grid h-full max-w-6xl grid-cols-6 gap-4 px-6 py-3 opacity-60">
            <div className="rounded border-2 border-[#E9DFD1]" />
            <div className="rounded border-2 border-[#E9DFD1]" />
            <div className="rounded border-2 border-[#E9DFD1]" />
            <div className="rounded border-2 border-[#E9DFD1]" />
            <div className="rounded border-2 border-[#E9DFD1]" />
            <div className="rounded border-2 border-[#E9DFD1]" />
          </div>
        </div>
      </div>

      {/* Trim / Lis Dinding Atas */}
      <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#1C3152] to-[#244A91] shadow-md" />

      {/* Lantai Kayu Pastel Hangat (#E8D8C3) dengan Garis Papan Horizontal Halus */}
      <div
        className="absolute inset-x-0 bottom-0 h-[15%] overflow-hidden border-t-2 border-[#B89F7D]/60"
        style={{
          backgroundColor: '#E8D8C3',
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent 0px, transparent 22px, rgba(184, 159, 125, 0.35) 22px, rgba(184, 159, 125, 0.35) 24px)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C3152]/10 via-transparent to-[#1C3152]/15" />
      </div>

      {/* Dekorasi Lampu Gantung Kiri (Warm White 3000K-3500K) */}
      <motion.div
        className="absolute left-[14%] top-0 origin-top"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="mx-auto h-14 w-0.5 bg-[#1C3152]" />
        <div className="relative -mt-1 flex flex-col items-center">
          <div className="h-3 w-7 rounded-t-full bg-[#1C3152]" />
          <div
            className={`h-6 w-12 rounded-b-2xl border border-[#E6C778]/70 bg-gradient-to-b from-[#FFFDF8] to-[#E6C778] transition-shadow duration-300 ${
              isLightsOn
                ? 'shadow-[0_8px_24px_rgba(230,199,120,0.65)]'
                : 'shadow-[0_14px_44px_rgba(253,224,71,0.95)]'
            }`}
          />
        </div>
      </motion.div>

      {/* Dekorasi Lampu Gantung Tengah */}
      <motion.div
        className="absolute left-1/2 top-0 -translate-x-1/2 origin-top"
        animate={{ rotate: [1.5, -1.5, 1.5] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="mx-auto h-9 w-0.5 bg-[#1C3152]" />
        <div className="relative -mt-1 flex flex-col items-center">
          <div className="h-3 w-8 rounded-t-full bg-[#1C3152]" />
          <div
            className={`h-5 w-14 rounded-b-2xl border border-[#E6C778]/70 bg-gradient-to-b from-[#FFFDF8] to-[#E6C778] transition-shadow duration-300 ${
              isLightsOn
                ? 'shadow-[0_8px_28px_rgba(230,199,120,0.6)]'
                : 'shadow-[0_14px_48px_rgba(253,224,71,0.95)]'
            }`}
          />
        </div>
      </motion.div>

      {/* Dekorasi Lampu Gantung Kanan */}
      <motion.div
        className="absolute right-[18%] top-0 origin-top"
        animate={{ rotate: [-1.8, 1.8, -1.8] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      >
        <div className="mx-auto h-14 w-0.5 bg-[#1C3152]" />
        <div className="relative -mt-1 flex flex-col items-center">
          <div className="h-3 w-7 rounded-t-full bg-[#1C3152]" />
          <div
            className={`h-6 w-12 rounded-b-2xl border border-[#E6C778]/70 bg-gradient-to-b from-[#FFFDF8] to-[#E6C778] transition-shadow duration-300 ${
              isLightsOn
                ? 'shadow-[0_8px_24px_rgba(230,199,120,0.65)]'
                : 'shadow-[0_14px_44px_rgba(253,224,71,0.95)]'
            }`}
          />
        </div>
      </motion.div>

      {/* Papan Nama Oval/Lengkung AVELORA + 2 Hiasan Dinding Bulat di Kiri & Kanan */}
      <div className="pointer-events-auto absolute left-1/2 top-[13%] flex -translate-x-1/2 items-center gap-6 sm:gap-10">
        {/* Hiasan Dinding Bulat Kiri */}
        <div className="hidden h-14 w-14 items-center justify-center rounded-full border-4 border-[#A9C9EA] bg-[#FFFDF8] shadow-md sm:flex">
          <span className="text-xl" aria-hidden="true">🌸</span>
        </div>

        <motion.button
          type="button"
          onClick={onOpenAbout}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          title="Klik untuk melihat info & cara pesan Avelora"
          className="group relative flex cursor-pointer flex-col items-center rounded-[999px] border-4 border-[#E6C778] bg-[#FFFDF8]/95 px-10 py-3 text-center shadow-[0_12px_28px_rgba(28,49,82,0.16)] backdrop-blur-sm transition-all hover:border-[#244A91] hover:shadow-[0_16px_34px_rgba(36,74,145,0.24)]"
        >
          <span className="font-serif text-lg font-bold tracking-[0.24em] text-[#1C3152] sm:text-xl">
            AVELORA FLORIST
          </span>
          <span className="mt-0.5 text-[10px] font-semibold italic tracking-[0.14em] text-[#B69A65]">
            Every Bloom Tells a Story
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-[#244A91]">
            Rangkai Kebahagiaan dalam Setiap Buket
          </span>
          <span className="mt-1 rounded-full bg-[#DCEAF7] px-2.5 py-0.5 text-[9px] font-bold text-[#244A91] transition-colors group-hover:bg-[#244A91] group-hover:text-[#FFFDF8]">
            ⓘ Klik untuk Info Studio
          </span>
        </motion.button>

        {/* Hiasan Dinding Bulat Kanan */}
        <div className="hidden h-14 w-14 items-center justify-center rounded-full border-4 border-[#A9C9EA] bg-[#FFFDF8] shadow-md sm:flex">
          <span className="text-xl" aria-hidden="true">💐</span>
        </div>
      </div>

      {/* Sakelar Lampu Interaktif & Pot Tanaman Mini */}
      <div className="pointer-events-auto absolute bottom-[25%] left-[21%] z-20 hidden flex-col items-center gap-2 sm:flex">
        <button
          type="button"
          onClick={onToggleLights}
          title={isLightsOn ? 'Matikan Lampu Studio' : 'Nyalakan Lampu Studio'}
          className="flex h-8 w-6 cursor-pointer items-center justify-center rounded border-2 border-[#A9C9EA] bg-[#FFFDF8] shadow-sm transition-transform hover:scale-110 active:scale-95"
        >
          <div
            className={`h-3 w-2 rounded-sm transition-colors ${
              isLightsOn ? 'bg-[#E6C778]' : 'bg-slate-400'
            }`}
          />
        </button>
      </div>
      <div className="absolute bottom-[15%] left-[22.5%] hidden flex-col items-center sm:flex">
        {/* Pot Tanaman Mini */}
        <span className="-mb-1 text-lg" aria-hidden="true">🌿</span>
        <div className="h-5 w-6 rounded-b-lg border-2 border-[#1C3152] bg-[#C5DCF2] shadow-sm" />
      </div>
    </div>
  );
}
