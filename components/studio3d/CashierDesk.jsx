'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

export default function CashierDesk({ onCheckout, onRingBell }) {
  const [bellRinging, setBellRinging] = useState(false);

  const handleBellClick = () => {
    setBellRinging(true);
    onRingBell?.();
    setTimeout(() => setBellRinging(false), 700);
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Karakter Kasir Berdiri di Belakang Meja Konter (terpotong rapi di belakang meja) */}
      <div className="relative z-0 -mb-12 flex h-36 w-full items-start justify-center overflow-hidden">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ type: 'tween', duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center origin-bottom translate-y-2"
        >
          <img
            src="/asset/kasir.png"
            alt="Karakter Kasir Avelora"
            className="h-auto w-48 scale-125 object-contain drop-shadow-md"
          />
        </motion.div>
      </div>

      {/* Top Counter & Lonceng Kecil di Atas Meja */}
      <div className="relative z-20 flex w-full items-center justify-end px-4">
        <motion.button
          type="button"
          onClick={handleBellClick}
          animate={bellRinging ? { rotate: [-15, 15, -10, 10, 0], scale: [1, 1.15, 1] } : {}}
          transition={{ duration: 0.5 }}
          className="relative -mb-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#1C3152]/30 bg-[#E6C778] text-[#1C3152] shadow hover:bg-[#edd28d]"
          title="Bunyikan Bel Kasir"
        >
          <Bell className="h-3.5 w-3.5" />
          <AnimatePresence>
            {bellRinging && (
              <motion.span
                initial={{ scale: 0.8, opacity: 0.9 }}
                animate={{ scale: 2.1, opacity: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 rounded-full border-2 border-[#E6C778]"
              />
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Meja Konter Asli (Menempel di Lantai) */}
      <div className="relative z-20 w-full rounded-t-lg rounded-b-xl border-4 border-[#1C3152] bg-gradient-to-b from-[#FFFDF8] to-[#E9DFD1] shadow-[0_12px_22px_rgba(28,49,82,0.28)]">
        {/* Top Trim Meja */}
        <div className="h-2.5 w-full border-b-2 border-[#A9C9EA] bg-[#EAF4FC]" />

        {/* Panel Depan Meja + 1 Tombol Simpel */}
        <div className="flex flex-col items-center justify-center px-3 py-4">
          <div className="w-full rounded-lg border border-[#C5DCF2] bg-[#DCEAF7]/40 p-2.5 text-center">
            <motion.button
              type="button"
              onClick={onCheckout}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#244A91] to-[#1C3152] px-3 py-2 text-[11px] font-bold text-[#FFFDF8] shadow-md hover:opacity-95"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Bayar di Kasir
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bayangan Pijakan (Contact Shadow) */}
      <div className="-mt-1 h-2.5 w-[92%] rounded-full bg-[#1C3152]/25 blur-[3px]" />
    </div>
  );
}
