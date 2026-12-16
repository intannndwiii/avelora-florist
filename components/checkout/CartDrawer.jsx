'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { formatIDR } from '../../lib/formatters';

const CART_BUDDY_QUOTES = [
  'Buketmu sudah rapi di keranjang biru! Siap lanjut checkout?',
  'Bisa tambah/kurangi jumlah buket atau cek kartu ucapannya dulu ✨',
  'Klik aku kalau mau ngecek pesanan—tinggal selangkah lagi!',
];

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
}) {
  const [buddyTap, setBuddyTap] = useState(0);
  const [buddyTilt, setBuddyTilt] = useState({ x: 0, y: 0 });

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const activeQuote = CART_BUDDY_QUOTES[buddyTap % CART_BUDDY_QUOTES.length];

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setBuddyTilt({ x: nx * 5, y: ny * 4 });
  };

  const handlePointerLeave = () => {
    setBuddyTilt({ x: 0, y: 0 });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/55 backdrop-blur-xs">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE]/70 shadow-2xl"
      >
        {/* HEADER BIRU SEGAR + KARAKTER ANIMASI HIDUP */}
        <div className="relative overflow-hidden border-b border-sky-200 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1E3A8A] px-5 py-4 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-300/25 blur-2xl" />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-left">
              {/* Karakter Animasi Asisten Buket Hidup */}
              <button
                type="button"
                onClick={() => setBuddyTap((c) => c + 1)}
                aria-label="Karakter Asisten Keranjang"
                style={{
                  transform: `translate3d(${buddyTilt.x}px, ${buddyTilt.y}px, 0)`,
                }}
                className="group relative cursor-pointer rounded-2xl p-0.5 transition-transform duration-150 focus:outline-none"
              >
                <motion.div
                  key={`cart-buddy-${totalCount}-${buddyTap}`}
                  animate={
                    buddyTap > 0 || totalCount > 0
                      ? { y: [0, -4, 0], rotate: [-1.5, 2, -1.5] }
                      : { y: [0, -3, 0], rotate: [-1, 1, -1] }
                  }
                  transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                >
                  <svg
                    viewBox="0 0 88 88"
                    className="h-14 w-14 drop-shadow-[0_6px_12px_rgba(15,23,42,0.35)]"
                    aria-label="Karakter asisten keranjang buket biru"
                  >
                    {/* Bintang Berkilau */}
                    <motion.circle
                      cx="74"
                      cy="18"
                      r="3"
                      fill="#BAE6FD"
                      animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.2, 0.85] }}
                      transition={{ repeat: Infinity, duration: 2.1 }}
                    />

                    {/* Badan Apron Biru */}
                    <path
                      d="M24 62 Q44 55 64 62 L68 82 H20 Z"
                      fill="#EFF6FF"
                    />
                    <path
                      d="M29 64 L59 64 L62 82 H26 Z"
                      fill="#60A5FA"
                    />

                    {/* Kepala */}
                    <circle cx="44" cy="36" r="17" fill="#FDE6D8" />
                    <path
                      d="M27 35 C27 17, 61 17, 61 35 C56 27, 32 27, 27 35 Z"
                      fill="#172554"
                    />
                    <circle cx="27" cy="37" r="4.5" fill="#172554" />
                    <circle cx="61" cy="37" r="4.5" fill="#172554" />

                    {/* Mata Berkedip Halus */}
                    <motion.g
                      animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                      transition={{ repeat: Infinity, duration: 4, times: [0, 0.45, 0.48, 0.51, 1] }}
                      style={{ transformOrigin: '44px 37px' }}
                    >
                      <circle cx="38" cy="37" r="2.1" fill="#0F172A" />
                      <circle cx="50" cy="37" r="2.1" fill="#0F172A" />
                    </motion.g>

                    {/* Pipi & Senyum */}
                    <ellipse cx="33.5" cy="41.5" rx="3" ry="1.6" fill="#93C5FD" opacity="0.8" />
                    <ellipse cx="54.5" cy="41.5" rx="3" ry="1.6" fill="#93C5FD" opacity="0.8" />
                    <path
                      d="M40 43.5 Q44 47.5 48 43.5"
                      stroke="#0F172A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* Buket Mini di Pelukan */}
                    <g transform="translate(30, 50)">
                      <polygon points="4,10 24,10 14,28" fill="#DBEAFE" />
                      <circle cx="8" cy="7" r="5" fill="#FFFFFF" />
                      <circle cx="14" cy="5" r="5.5" fill="#BFDBFE" />
                      <circle cx="20" cy="7" r="5" fill="#FFFFFF" />
                    </g>
                  </svg>
                </motion.div>
              </button>

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-100">
                  <Sparkles className="h-3 w-3 text-sky-200" />
                  <span>Avelora Cart</span>
                </div>
                <h2 className="font-display mt-1 text-2xl font-bold leading-none text-white">
                  Keranjang Belanja
                </h2>
                <p className="mt-1 text-xs text-sky-100/90">
                  {totalCount} item siap dipesan
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup keranjang"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Balon Sapaan Karakter di Header */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${buddyTap}-${totalCount}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 mt-3 flex items-center justify-between gap-2 rounded-2xl border border-sky-200/30 bg-[#0F172A]/35 px-3.5 py-2 text-[11px] font-medium text-sky-50 backdrop-blur-xs"
            >
              <span>{activeQuote}</span>
              <button
                type="button"
                onClick={() => setBuddyTap((c) => c + 1)}
                className="shrink-0 cursor-pointer rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-sky-100 transition hover:bg-white/25"
              >
                Sapa
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DAFTAR ITEM KERANJANG */}
        <div className="flex-1 space-y-3.5 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-sky-300 bg-white/90 px-6 py-12 text-center shadow-2xs">
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] text-[#1D4ED8] shadow-xs"
              >
                <ShoppingBag className="h-8 w-8" />
              </motion.div>
              <p className="font-display mt-3.5 text-2xl font-bold text-[#15284B]">
                Keranjang Masih Kosong
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Rangkai bouket custom per tangkai atau pilih koleksi signature kami terlebih dahulu.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 cursor-pointer rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
              >
                Mulai Belanja
              </button>
            </div>
          ) : (
            items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-sky-200/90 bg-gradient-to-b from-white to-[#F4F9FF] p-4 text-left shadow-xs transition hover:border-[#3B82F6]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#15284B]">{item.title}</h3>
                    {item.paper && (
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                        <span
                          className="inline-block h-3 w-3 rounded-full border shadow-2xs"
                          style={{
                            backgroundColor: item.paper.colorHex,
                            borderColor: item.paper.borderHex,
                          }}
                        />
                        <span>Kertas: {item.paper.name}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Hapus ${item.title}`}
                    className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {item.stems && item.stems.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.stems.map((stem) => (
                      <span
                        key={`${item.id}-${stem.id}`}
                        className="rounded-full border border-sky-200/80 bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A8A]"
                      >
                        {stem.qty}x {stem.name}
                      </span>
                    ))}
                  </div>
                )}

                {item.greetingCard && (
                  <div className="mt-2.5 rounded-xl border border-sky-200 bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE]/60 p-2.5 text-[11px] text-slate-700">
                    <div className="flex items-center gap-1.5 font-bold text-[#1D4ED8]">
                      <MailOpen className="h-3.5 w-3.5 text-[#2563EB]" />
                      Kartu Ucapan ({item.greetingCard.styleName})
                    </div>
                    {(item.greetingCard.to || item.greetingCard.from) && (
                      <p className="mt-0.5 text-[11px] text-[#15284B]">
                        Untuk: <strong>{item.greetingCard.to || '-'}</strong> • Dari:{' '}
                        <strong>{item.greetingCard.from || '-'}</strong>
                      </p>
                    )}
                    {item.greetingCard.message && (
                      <p className="mt-0.5 italic text-slate-600">
                        “{item.greetingCard.message}”
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-3.5 flex items-center justify-between border-t border-sky-100 pt-3">
                  <div className="flex items-center gap-1.5 rounded-full border border-sky-200 bg-[#EFF6FF] p-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#1E3A8A] transition hover:bg-white"
                      aria-label="Kurangi jumlah"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[20px] text-center text-xs font-extrabold text-[#15284B]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#2563EB] text-white transition hover:bg-[#1E3A8A]"
                      aria-label="Tambah jumlah"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <span className="text-sm font-extrabold text-[#1D4ED8]">
                    {formatIDR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* FOOTER SUBTOTAL & CHECKOUT */}
        {items.length > 0 && (
          <div className="border-t border-sky-200 bg-white/95 p-5 shadow-[0_-8px_24px_rgba(37,99,235,0.08)]">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-600">Subtotal Bouket</span>
              <span className="font-display text-2xl font-bold text-[#15284B]">
                {formatIDR(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-left text-[11px] text-slate-500">
              Pilih pengiriman Gojek / Ambil di Studio &amp; bayar QRIS di langkah berikutnya.
            </p>
            <button
              type="button"
              onClick={onProceedCheckout}
              className="mt-4 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110"
            >
              Lanjut Checkout (QRIS &amp; Gojek)
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}