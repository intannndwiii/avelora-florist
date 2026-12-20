'use client';

import { motion } from 'framer-motion';

const BOUQUET_IMAGES = {
  flower: '/asset/buketBunga.png',
  money: '/asset/buketUang.png',
  snack: '/asset/buketSnack.png',
  chocolate: '/asset/buketCoklat.png',
  doll: '/asset/buketBoneka.png',
  beauty: '/asset/buketSkincare.png',
};

export default function DisplayCase({ categories, onSelectProduct }) {
  const topRow = categories.slice(0, 3);
  const bottomRow = categories.slice(3, 6);

  return (
    <div className="relative mx-auto flex w-full max-w-[520px] flex-col items-center select-none">
      {/* Rak Pajangan Toko Bunga Terbuka (2 Tingkat) */}
      <div className="relative w-[96%] rounded-t-xl border-x-4 border-t-4 border-[#243B67] bg-[#F7F1E5] px-4 pt-4 pb-2 shadow-inner">
        {/* Tingkat 1 (Atas) */}
        <div className="relative z-10 grid grid-cols-3 items-end gap-2 px-2">
          {topRow.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectProduct?.(item);
              }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex flex-col items-center focus:outline-none"
            >
              <img
                src={BOUQUET_IMAGES[item.id] || '/asset/buketBunga.png'}
                alt={`${item.name} Bouquet`}
                className="relative z-10 -mb-2 h-20 w-20 object-contain drop-shadow-[0_6px_8px_rgba(28,49,82,0.28)] sm:h-24 sm:w-24"
              />
              {/* Wadah / Pot Pajangan Pastel */}
              <div className="h-3.5 w-12 rounded-b-lg border border-[#244A91]/40 bg-[#C5DCF2] shadow-sm" />

              {/* Tooltip Nama + Harga tepat di atas buket */}
              <div className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E6C778] bg-[#1C3152]/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFFDF8] opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                {item.name} · <span className="text-[#E6C778]">{item.price}</span>
              </div>
            </motion.button>
          ))}
        </div>
        {/* Ambalan Rak Kayu Tebal Tingkat 1 */}
        <div className="h-3 w-full rounded-sm border-b-4 border-[#B89F7D] bg-[#D8C3A5] shadow-sm" />

        {/* Tingkat 2 (Bawah) */}
        <div className="relative z-10 mt-3 grid grid-cols-3 items-end gap-2 px-2">
          {bottomRow.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectProduct?.(item);
              }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex flex-col items-center focus:outline-none"
            >
              <img
                src={BOUQUET_IMAGES[item.id] || '/asset/buketBunga.png'}
                alt={`${item.name} Bouquet`}
                className="relative z-10 -mb-2 h-20 w-20 object-contain drop-shadow-[0_6px_8px_rgba(28,49,82,0.28)] sm:h-24 sm:w-24"
              />
              {/* Wadah / Pot Pajangan Pastel */}
              <div className="h-3.5 w-12 rounded-b-lg border border-[#244A91]/40 bg-[#DCEAF7] shadow-sm" />

              {/* Tooltip Nama + Harga tepat di atas buket */}
              <div className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E6C778] bg-[#1C3152]/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFFDF8] opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                {item.name} · <span className="text-[#E6C778]">{item.price}</span>
              </div>
            </motion.button>
          ))}
        </div>
        {/* Ambalan Rak Kayu Tebal Tingkat 2 */}
        <div className="h-3 w-full rounded-sm border-b-4 border-[#B89F7D] bg-[#D8C3A5] shadow-sm" />
      </div>

      {/* Bagian Bawah: Kabinet Solid Biru Navy */}
      <div className="w-full rounded-b-xl border-4 border-[#1C3152] bg-gradient-to-b from-[#244A91] to-[#1C3152] p-2.5 shadow-[0_14px_24px_rgba(28,49,82,0.35)]">
        <div className="grid grid-cols-2 gap-2">
          <div className="h-10 rounded-md border border-[#A9C9EA]/30 bg-[#1C3152]/60" />
          <div className="h-10 rounded-md border border-[#A9C9EA]/30 bg-[#1C3152]/60" />
        </div>
        <div className="mt-1.5 flex items-center justify-between px-2 text-[9px] font-bold tracking-[0.22em] text-[#E6C778]">
          <span>AVELORA</span>
          <span>EST. 2022</span>
        </div>
      </div>

      {/* Bayangan Pijakan (Contact Shadow) */}
      <div className="-mt-1 h-2.5 w-[94%] rounded-full bg-[#1C3152]/25 blur-[3px]" />
    </div>
  );
}
