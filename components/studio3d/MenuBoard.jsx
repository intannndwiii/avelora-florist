'use client';

import { motion } from 'framer-motion';

const MENU_ITEMS = [
  { name: 'Flower Bouquet', price: '135K – 365K' },
  { name: 'Money Bouquet', price: '150K – 285K' },
  { name: 'Snack & Choco', price: '135K – 289K' },
  { name: 'Doll & Beauty', price: '198K – 310K' },
  { name: 'Custom Buket Studio', price: 'Mulai 85K' },
];

export default function MenuBoard({ onOpenCatalog }) {
  return (
    <motion.div
      onClick={onOpenCatalog}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpenCatalog?.();
      }}
      whileHover={{ scale: 1.03, y: -3 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer select-none rounded-2xl border-4 border-[#E6C778] bg-[#1C3152] p-3 text-[#FFFDF8] shadow-[0_14px_30px_rgba(28,49,82,0.32)] transition-shadow hover:shadow-[0_18px_36px_rgba(36,74,145,0.4)]"
    >
      <div className="border-b border-[#E6C778]/35 pb-1.5 text-center">
        <p className="font-serif text-xs font-bold tracking-[0.2em] text-[#E6C778]">
          PAPAN MENU
        </p>
        <p className="text-[9px] tracking-wider text-[#C5DCF2]">
          AVELORA BOUTIQUE · PESAN DI SINI
        </p>
      </div>

      <div className="mt-2 space-y-1 text-[11px]">
        {MENU_ITEMS.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-3 border-b border-dashed border-[#A9C9EA]/25 pb-1 last:border-none"
          >
            <span className="font-medium text-[#EAF4FC]">{item.name}</span>
            <span className="font-bold text-[#E6C778]">{item.price}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-full bg-gradient-to-r from-[#244A91] to-[#3b66b8] px-3 py-1.5 text-center text-[10px] font-bold tracking-wide text-[#FFFDF8] shadow">
        Lihat Katalog &amp; Pesan →
      </div>
    </motion.div>
  );
}
