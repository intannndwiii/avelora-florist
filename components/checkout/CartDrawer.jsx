'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  FileText,
  Flower2,
  Gift,
  Heart,
  MailOpen,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { formatIDR } from '../../lib/formatters';

const CART_BUDDY_QUOTES = [
  'Yuk cek pesananmu, tambahkan ucapan atau bonus hadiah kecil! 🌸',
  'Bisa tambah/kurangi jumlah buket atau cek kartu ucapannya dulu ✨',
  'Klik aku kalau mau ngecek pesanan—tinggal selangkah lagi!',
];

const GIFT_ADDONS = [
  {
    id: 'addon-led',
    title: 'Lampu LED Buket',
    shortPrice: '+Rp 15k',
    unitPrice: 15000,
    iconBg: 'from-amber-200 to-yellow-400',
    iconColor: 'text-amber-900',
    iconType: 'led',
    paper: { name: 'Warm Fairy Light', colorHex: '#FDE68A', borderHex: '#F59E0B' },
    stems: [{ id: 'led-1', name: 'LED Warm White', qty: 1 }],
  },
  {
    id: 'addon-card',
    title: 'Kartu Ucapan Premium',
    shortPrice: '+Rp 10k',
    unitPrice: 10000,
    iconBg: 'from-rose-100 to-amber-100',
    iconColor: 'text-rose-600',
    iconType: 'card',
    paper: { name: 'Ivory Textured', colorHex: '#FEF3C7', borderHex: '#D97706' },
    stems: [{ id: 'card-1', name: 'Amplop Wax Seal', qty: 1 }],
  },
  {
    id: 'addon-bag',
    title: 'Paper Bag Kado',
    shortPrice: '+Rp 12k',
    unitPrice: 12000,
    iconBg: 'from-amber-100 to-orange-200',
    iconColor: 'text-amber-800',
    iconType: 'bag',
    paper: { name: 'Kraft & Navy Ribbon', colorHex: '#DBEAFE', borderHex: '#2563EB' },
    stems: [{ id: 'bag-1', name: 'Paper Bag Tebal', qty: 1 }],
  },
];

function ItemThumbnail({ item }) {
  if (item.image || item.imageUrl) {
    return (
      <img
        src={item.image || item.imageUrl}
        alt={item.title}
        className="h-14 w-14 shrink-0 rounded-xl border border-sky-200/80 object-cover shadow-2xs"
      />
    );
  }

  return (
    <div
      className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sky-200/90 shadow-2xs"
      style={{
        background: `linear-gradient(135deg, ${item.paper?.colorHex || '#DBEAFE'} 0%, #EFF6FF 100%)`,
      }}
    >
      <div className="flex flex-col items-center">
        <Flower2 className="h-6 w-6 text-[#1E3A8A]" />
        <span className="mt-0.5 rounded-full bg-white/80 px-1.5 text-[8px] font-bold text-[#1D4ED8]">
          Buket
        </span>
      </div>
    </div>
  );
}

function AddonMiniBadge({ type }) {
  if (type === 'led') {
    return (
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-400 text-amber-900 shadow-2xs">
        <Sparkles className="h-4 w-4" />
      </div>
    );
  }
  if (type === 'card') {
    return (
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-gradient-to-br from-rose-50 to-amber-50 text-rose-500 shadow-2xs">
        <Heart className="h-4 w-4 fill-rose-500" />
      </div>
    );
  }
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-300/70 bg-gradient-to-br from-amber-100 to-orange-200 text-amber-900 shadow-2xs">
      <ShoppingBag className="h-4 w-4" />
    </div>
  );
}

export default function CartDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQty,
  onRemoveItem,
  onAddAddon,
  onProceedCheckout,
}) {
  const [buddyTap, setBuddyTap] = useState(0);
  const [buddyTilt, setBuddyTilt] = useState({ x: 0, y: 0 });
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [promoApplied, setPromoApplied] = useState(true);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const discountAmount = items.length > 0 && promoApplied && subtotal >= 25000 ? 25000 : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);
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

  const handleAddAddonClick = (addon) => {
    if (typeof onAddAddon === 'function') {
      onAddAddon({
        id: `${addon.id}-${Date.now()}`,
        title: addon.title,
        unitPrice: addon.unitPrice,
        quantity: 1,
        paper: addon.paper,
        stems: addon.stems,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/60 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <aside
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-gradient-to-b from-[#F4F8FF] via-[#F8FAFC] to-[#EFF6FF] shadow-2xl"
      >
        {/* HEADER NAVY ELEGAN + KARAKTER ASISTEN KERANJANG */}
        <div className="relative overflow-hidden border-b border-slate-700/60 bg-gradient-to-r from-[#182747] via-[#1E355E] to-[#15223C] px-5 py-4 text-white">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-200/15 blur-2xl" />
          <div className="pointer-events-none absolute left-1/3 top-0 h-20 w-24 rounded-full bg-sky-400/15 blur-xl" />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-left">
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
                    className="h-14 w-14 drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]"
                    aria-label="Karakter asisten keranjang buket biru"
                  >
                    <motion.circle
                      cx="74"
                      cy="18"
                      r="3"
                      fill="#FDE68A"
                      animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.2, 0.85] }}
                      transition={{ repeat: Infinity, duration: 2.1 }}
                    />
                    <path d="M24 62 Q44 55 64 62 L68 82 H20 Z" fill="#EFF6FF" />
                    <path d="M29 64 L59 64 L62 82 H26 Z" fill="#60A5FA" />
                    <circle cx="44" cy="36" r="17" fill="#FDE6D8" />
                    <path
                      d="M27 35 C27 17, 61 17, 61 35 C56 27, 32 27, 27 35 Z"
                      fill="#172554"
                    />
                    <circle cx="27" cy="37" r="4.5" fill="#172554" />
                    <circle cx="61" cy="37" r="4.5" fill="#172554" />
                    <motion.g
                      animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                      transition={{ repeat: Infinity, duration: 4, times: [0, 0.45, 0.48, 0.51, 1] }}
                      style={{ transformOrigin: '44px 37px' }}
                    >
                      <circle cx="38" cy="37" r="2.1" fill="#0F172A" />
                      <circle cx="50" cy="37" r="2.1" fill="#0F172A" />
                    </motion.g>
                    <ellipse cx="33.5" cy="41.5" rx="3" ry="1.6" fill="#93C5FD" opacity="0.8" />
                    <ellipse cx="54.5" cy="41.5" rx="3" ry="1.6" fill="#93C5FD" opacity="0.8" />
                    <path
                      d="M40 43.5 Q44 47.5 48 43.5"
                      stroke="#0F172A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      fill="none"
                    />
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
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-200">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  <span>Avelora Cart</span>
                </div>
                <h2 className="font-display mt-1 text-2xl font-bold leading-none text-white">
                  Keranjang Belanja
                </h2>
                <p className="mt-1 text-xs text-slate-200/90">
                  {totalCount} Buket di Keranjang
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup keranjang"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${buddyTap}-${totalCount}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#0F172A]/40 px-3.5 py-2 text-[11px] font-medium text-slate-100 backdrop-blur-xs"
            >
              <span>{activeQuote}</span>
              <button
                type="button"
                onClick={() => setBuddyTap((c) => c + 1)}
                className="shrink-0 cursor-pointer rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold text-white transition hover:bg-white/25"
              >
                Sapa
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DAFTAR ITEM KERANJANG + ADD-ON + CATATAN + VOUCHER */}
        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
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
            <>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-3.5 text-left shadow-2xs transition hover:border-[#3B82F6]"
                >
                  <div className="flex items-start justify-between gap-3">
                    {/* KIRI: THUMBNAIL + DETAIL PRODUK */}
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <ItemThumbnail item={item} />

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-bold text-[#15284B]">
                          {item.title}
                        </h3>

                        {/* TAG / SPESIFIKASI BUNGA & KERTAS */}
                        <div className="mt-1 flex flex-wrap items-center gap-1">
                          {item.size && (
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                              {item.size}
                            </span>
                          )}
                          {item.stems &&
                            item.stems.map((stem) => (
                              <span
                                key={`${item.id}-${stem.id}`}
                                className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
                              >
                                {stem.qty > 1 ? `${stem.qty}x ` : ''}
                                {stem.name}
                              </span>
                            ))}
                          {item.paper && (
                            <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                              <span
                                className="inline-block h-2 w-2 rounded-full border"
                                style={{
                                  backgroundColor: item.paper.colorHex,
                                  borderColor: item.paper.borderHex,
                                }}
                              />
                              {item.paper.name}
                            </span>
                          )}
                        </div>

                        {/* KARTU UCAPAN RINGKAS */}
                        {item.greetingCard && (
                          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-600">
                            <MailOpen className="h-3 w-3 shrink-0 text-amber-600" />
                            <span className="truncate">
                              Kartu:{' '}
                              <em className="text-slate-700">
                                “{item.greetingCard.message || item.greetingCard.styleName}”
                              </em>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* KANAN: KONTROL QTY + HAPUS + HARGA ITEM */}
                    <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-slate-600 transition hover:bg-white"
                            aria-label="Kurangi jumlah"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[16px] text-center text-xs font-bold text-[#15284B]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-slate-600 transition hover:bg-white"
                            aria-label="Tambah jumlah"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Hapus ${item.title}`}
                          className="cursor-pointer rounded p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="mt-3 text-xs font-extrabold text-[#15284B]">
                        {formatIDR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* LENGKAPI HADIAHMU (ADD-ON) */}
              {typeof onAddAddon === 'function' && (
                <div className="pt-1">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#15284B]">
                    <Gift className="h-4 w-4 text-rose-500" />
                    <span>Lengkapi Hadiahmu (Add-on) ✨</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {GIFT_ADDONS.map((addon) => (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => handleAddAddonClick(addon)}
                        className="group flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200/90 bg-white p-2 text-left shadow-2xs transition hover:border-[#2563EB] hover:bg-[#F8FBFF]"
                      >
                        <AddonMiniBadge type={addon.iconType} />
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[10px] font-bold leading-tight text-[#15284B] group-hover:text-[#1D4ED8]">
                            {addon.title}
                          </p>
                          <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                            ({addon.shortPrice})
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAMBAH CATATAN KHUSUS & VOUCHER */}
              <div className="space-y-2 pt-1">
                <div className="rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setNoteOpen((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-xs font-medium text-slate-700"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-slate-500" />
                      <span>Tambah Catatan Khusus (Request Warna Pita/Jam Kirim)</span>
                    </span>
                  </button>
                  {noteOpen && (
                    <textarea
                      rows={2}
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Contoh: Kirim jam 14.00, pita warna soft pink..."
                      className="mt-2 w-full rounded-lg border border-sky-200 bg-[#F8FBFF] p-2 text-xs text-slate-700 focus:border-[#2563EB] focus:outline-none"
                    />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setPromoApplied((prev) => !prev)}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-left shadow-2xs transition hover:border-sky-300"
                >
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <Tag className="h-4 w-4 text-amber-500" />
                    <span>Gunakan Voucher / Kode Promo</span>
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700">
                    {discountAmount > 0 ? '1 diskon aktif' : 'Pakai hemat 25rb'}
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* FOOTER TOTAL BAYAR & CHECKOUT */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 shadow-[0_-6px_20px_rgba(15,23,42,0.06)]">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-[#15284B]">Total Bayar</span>
              <span className="text-lg font-extrabold text-[#15284B]">
                {formatIDR(finalTotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={onProceedCheckout}
              className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#2563EB] py-3 text-sm font-bold text-white shadow-md transition hover:brightness-105"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Checkout Sekarang • {formatIDR(finalTotal)} →</span>
            </button>
            <p className="mt-2 text-center text-[10px] text-slate-500">
              Metode pembayaran: QRIS, Transfer Bank, COD • Pengiriman Instan / Pickup
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}