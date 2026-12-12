'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Barcode,
  Camera,
  Clock,
  CreditCard,
  History,
  Lock,
  Minus,
  Plus,
  Printer,
  QrCode,
  Receipt,
  Trash2,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import { createSharedCustomerOrder, loadAveloraStore } from '../../lib/aveloraStore';
import { onBouquetImageError, resolveBouquetImage } from '../../lib/bouquetImages';
import { formatIDR } from '../../lib/formatters';

const POS_CATEGORIES = ['Semua', 'Flower', 'Money', 'Snack', 'Doll', 'Custom'];

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1040, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  } catch {
    // Ignore audio errors
  }
}

export default function CustomerKasirPage({ currentUser }) {
  const role = String(currentUser?.role || '').toLowerCase();
  const isStaff = role === 'admin' || role === 'kasir' || role === 'petugas' || role === 'staff';

  const [now, setNow] = useState(() => new Date());
  const [scanInput, setScanInput] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [posCart, setPosCart] = useState([]);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('cash'); // 'cash' | 'qris_edc'
  const [cashReceived, setCashReceived] = useState('');
  const [edcApproval, setEdcApproval] = useState('');
  const [dailyHistory, setDailyHistory] = useState([]);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [receiptModalOrder, setReceiptModalOrder] = useState(null);
  const scannerRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isStaff) {
      scannerRef.current?.focus();
    }
  }, [isStaff]);

  const catalogProducts = useMemo(() => {
    const store = loadAveloraStore();
    return (store.products || [])
      .filter((p) => p.active !== false)
      .map((p, idx) => ({
        ...p,
        sku: p.sku || `AVL-${String(idx + 1).padStart(3, '0')}`,
      }));
  }, []);

  const filteredProducts = useMemo(() => {
    const q = scanInput.trim().toLowerCase();
    return catalogProducts.filter((p) => {
      const catMatch =
        activeCategory === 'Semua' ||
        String(p.category || '').toLowerCase().includes(activeCategory.toLowerCase());
      const qMatch =
        !q ||
        p.sku.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        String(p.category || '').toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [catalogProducts, activeCategory, scanInput]);

  if (!isStaff) {
    return (
      <section className="mx-auto flex min-h-[75vh] max-w-xl items-center justify-center px-4 pt-24">
        <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#1E3A8A]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">
            Halaman Khusus Staf Kasir Studio
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Sistem Point of Sale (POS) AVELORA hanya dapat diakses oleh Petugas Kasir atau Admin
            yang sedang bertugas. Silakan masuk menggunakan akun staf Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              window.location.hash = '#/login';
            }}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#1E3A8A] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0F172A]"
          >
            Menuju Halaman Login
          </button>
        </div>
      </section>
    );
  }

  const addItemToPos = (product) => {
    if (!product) return;
    playBeep();
    setPosCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          sku: product.sku,
          name: product.name,
          unitPrice: product.price,
          quantity: 1,
          image: resolveBouquetImage(product),
        },
      ];
    });
  };

  const handleScanSubmit = (e) => {
    e.preventDefault();
    const q = scanInput.trim().toLowerCase();
    if (!q) return;
    const match =
      catalogProducts.find((p) => p.sku.toLowerCase() === q) ||
      catalogProducts.find((p) => p.name.toLowerCase().includes(q));
    if (match) {
      addItemToPos(match);
      setScanInput('');
    }
  };

  const handleSimulateScan = () => {
    if (catalogProducts.length === 0) return;
    const randomProduct = catalogProducts[Math.floor(Math.random() * catalogProducts.length)];
    addItemToPos(randomProduct);
  };

  const updateQty = (id, delta) => {
    setPosCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = posCart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const safeDiscount = Math.min(100, Math.max(0, Number(discountPercent) || 0));
  const discountAmount = Math.round((subtotal * safeDiscount) / 100);
  const grandTotal = Math.max(0, subtotal - discountAmount);

  const numericCash = Number(String(cashReceived).replace(/\D/g, '')) || 0;
  const changeAmount = paymentMethod === 'cash' ? Math.max(0, numericCash - grandTotal) : 0;
  const isCashSufficient = paymentMethod !== 'cash' || numericCash >= grandTotal;

  const handleCheckoutAndPrint = () => {
    if (posCart.length === 0 || !isCashSufficient) return;
    const orderCode = `POS-${Date.now().toString().slice(-6)}`;
    const paymentLabel =
      paymentMethod === 'cash'
        ? 'Tunai (Cash)'
        : edcApproval.trim()
          ? `QRIS / EDC (${edcApproval.trim()})`
          : 'QRIS / Debit EDC';

    createSharedCustomerOrder({
      customerName: 'Pelanggan Walk-In Studio',
      customerEmail: '',
      whatsapp: '-',
      cartItems: posCart,
      courier: 'POS Kasir Studio',
      address: 'Walk-in Studio Kemang',
      deliveryDate: now.toISOString().slice(0, 10),
      deliverySlot: 'Langsung di Toko',
      paymentMethod: paymentLabel,
      paidDirectly: true,
      subtotal,
      discountAmount,
      shippingFee: 0,
      totalAmount: grandTotal,
      actor: currentUser?.name || 'Kasir POS-01',
    });

    const receiptData = {
      orderCode,
      cashierName: currentUser?.name || 'Petugas Kasir',
      timestamp: now.toLocaleString('id-ID'),
      items: [...posCart],
      subtotal,
      discountPercent: safeDiscount,
      discountAmount,
      grandTotal,
      paymentMethod,
      paymentLabel,
      cashReceived: paymentMethod === 'cash' ? numericCash : grandTotal,
      changeAmount,
    };

    setDailyHistory((prev) => [receiptData, ...prev]);
    setReceiptModalOrder(receiptData);
    setPosCart([]);
    setDiscountPercent(0);
    setCashReceived('');
    setEdcApproval('');
  };

  return (
    <section className="mx-auto mb-12 max-w-7xl px-4 pb-8 pt-20 sm:px-6 lg:px-8">
      {/* Shift Info Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#0F172A] px-5 py-3 text-white shadow-md">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <UserCheck className="h-4 w-4 text-blue-200" />
            Kasir: {currentUser?.name || 'Staf Studio'}
          </span>
          <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold">
            Shift #1 • Mesin POS-01
          </span>
          <span className="inline-flex items-center gap-1.5 text-blue-100">
            <Clock className="h-3.5 w-3.5" />
            {now.toLocaleDateString('id-ID', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}{' '}
            • {now.toLocaleTimeString('id-ID')}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowHistoryModal(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#1E3A8A] shadow-xs transition hover:bg-[#EFF6FF]"
        >
          <History className="h-3.5 w-3.5" />
          Riwayat Transaksi Hari Ini ({dailyHistory.length})
        </button>
      </div>

      {/* 2-Column POS Split Layout (60% Left / 40% Right) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (60% -> 7 cols): Scanner & Quick Product Grid */}
        <div className="space-y-4 lg:col-span-7">
          {/* Barcode / SKU Scanner Bar */}
          <form
            onSubmit={handleScanSubmit}
            className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Barcode className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E3A8A]" />
              <input
                ref={scannerRef}
                type="text"
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                placeholder="Scan barcode buket atau ketik kode SKU / nama produk lalu tekan Enter..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
              />
            </div>
            <button
              type="button"
              onClick={handleSimulateScan}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0F172A]"
            >
              <Camera className="h-3.5 w-3.5" />
              Scan Kamera / Simulasi Scan
            </button>
          </form>

          {/* Category Filter Tabs */}
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1">
            {POS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  activeCategory === cat
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#1E3A8A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick-Click Product Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => addItemToPos(product)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#1E3A8A] hover:shadow-md"
              >
                <div className="flex items-start gap-2.5">
                  <img
                    src={resolveBouquetImage(product)}
                    alt={product.name}
                    onError={onBouquetImageError}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-extrabold text-[#1E3A8A]">
                      {product.sku}
                    </span>
                    <p className="mt-0.5 line-clamp-2 text-xs font-bold text-[#0F172A]">
                      {product.name}
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
                  <span className="text-slate-500">Stok: {product.stock ?? 12}</span>
                  <span className="font-extrabold text-[#1E3A8A]">{formatIDR(product.price)}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN (40% -> 5 cols): Receipt & Change Calculator */}
        <div className="lg:col-span-5">
          <div className="sticky top-20 space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-[#1E3A8A]" />
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Struk Belanja ({posCart.reduce((s, i) => s + i.quantity, 0)} Item)
                </h2>
              </div>
              {posCart.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPosCart([])}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Kosongkan Struk
                </button>
              )}
            </div>

            {/* Scanned Items List */}
            <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
              {posCart.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs text-slate-400">
                  Belum ada item di-scan. Klik produk di kiri atau scan barcode.
                </div>
              ) : (
                posCart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-[#0F172A]">{item.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {item.sku} • {formatIDR(item.unitPrice)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1E3A8A]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1E3A8A]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -item.quantity)}
                        className="ml-1 text-rose-500 hover:text-rose-700"
                        aria-label="Hapus item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Discount & Totals */}
            <div className="space-y-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <label className="font-semibold text-slate-600">Diskon / Voucher (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(e.target.value)}
                  className="w-20 rounded-lg border border-slate-300 px-2.5 py-1 text-right font-bold text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold">{formatIDR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Diskon ({safeDiscount}%)</span>
                  <span className="font-semibold">-{formatIDR(discountAmount)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-slate-100 pt-2">
                <span className="text-sm font-bold text-[#0F172A]">Total Bayar</span>
                <span className="font-display text-2xl font-extrabold text-[#1E3A8A]">
                  {formatIDR(grandTotal)}
                </span>
              </div>
            </div>

            {/* Store Payment Methods */}
            <div className="space-y-3 border-t border-slate-100 pt-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 font-bold transition ${
                    paymentMethod === 'cash'
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-slate-200 bg-slate-50 text-[#1E3A8A]'
                  }`}
                >
                  <Wallet className="h-4 w-4" />
                  Tunai (Cash)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('qris_edc')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 font-bold transition ${
                    paymentMethod === 'qris_edc'
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-slate-200 bg-slate-50 text-[#1E3A8A]'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  QRIS / Debit EDC
                </button>
              </div>

              {paymentMethod === 'cash' ? (
                <div className="space-y-2.5 rounded-2xl bg-slate-50 p-3">
                  <div>
                    <label className="mb-1 block font-semibold text-[#0F172A]">Uang Diterima</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cashReceived}
                      onChange={(e) => setCashReceived(e.target.value)}
                      placeholder="Masukkan nominal tunai..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCashReceived(String(grandTotal))}
                      className="rounded-lg border border-blue-200 bg-white py-1.5 text-[10px] font-bold text-[#1E3A8A] hover:bg-blue-50"
                    >
                      Uang Pas
                    </button>
                    {[100000, 200000, 500000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setCashReceived(String(amt))}
                        className="rounded-lg border border-slate-200 bg-white py-1.5 text-[10px] font-bold text-slate-700 hover:border-[#1E3A8A]"
                      >
                        {amt / 1000}K
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                    <span className="font-semibold text-slate-600">Kembalian</span>
                    <span className="text-base font-extrabold text-emerald-700">
                      {formatIDR(changeAmount)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 rounded-2xl bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-[#1E3A8A]">
                    <QrCode className="h-4 w-4" />
                    <span className="font-bold">Scan QRIS Toko atau Gesek Kartu EDC</span>
                  </div>
                  <input
                    type="text"
                    value={edcApproval}
                    onChange={(e) => setEdcApproval(e.target.value)}
                    placeholder="Nomor Approval EDC (opsional)"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={posCart.length === 0 || !isCashSufficient}
              onClick={handleCheckoutAndPrint}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0F172A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Printer className="h-4 w-4" />
              Bayar &amp; Cetak Struk
            </button>
          </div>
        </div>
      </div>

      {/* Thermal Receipt Preview Modal (58mm/80mm) */}
      {receiptModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xs rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold text-[#1E3A8A]">Preview Struk Thermal</span>
              <button
                type="button"
                onClick={() => setReceiptModalOrder(null)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-y border-dashed border-slate-300 py-3 font-mono text-[11px] text-slate-800">
              <div className="text-center">
                <p className="text-sm font-bold">AVELORA FLORIST</p>
                <p className="text-[10px]">Jl. Kemang Raya No. 48, Jakarta</p>
                <p className="mt-1 text-[10px]">
                  {receiptModalOrder.orderCode} • {receiptModalOrder.cashierName}
                </p>
                <p className="text-[10px]">{receiptModalOrder.timestamp}</p>
              </div>

              <div className="my-2.5 border-t border-dashed border-slate-300 pt-2 space-y-1">
                {receiptModalOrder.items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span className="truncate">
                      {item.name} x{item.quantity}
                    </span>
                    <span>{formatIDR(item.unitPrice * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-slate-300 pt-2 space-y-1">
                <div className="flex justify-between font-bold">
                  <span>TOTAL</span>
                  <span>{formatIDR(receiptModalOrder.grandTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{receiptModalOrder.paymentLabel}</span>
                  <span>{formatIDR(receiptModalOrder.cashReceived)}</span>
                </div>
                {receiptModalOrder.paymentMethod === 'cash' && (
                  <div className="flex justify-between">
                    <span>KEMBALIAN</span>
                    <span>{formatIDR(receiptModalOrder.changeAmount)}</span>
                  </div>
                )}
              </div>

              <p className="mt-3 text-center text-[10px]">
                Terima kasih telah berbelanja di AVELORA!
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] py-2.5 text-xs font-bold text-white hover:bg-[#0F172A]"
            >
              <Printer className="h-4 w-4" />
              Print Struk
            </button>
          </div>
        </div>
      )}

      {/* Daily History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Riwayat Transaksi Hari Ini
              </h3>
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {dailyHistory.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                Belum ada transaksi POS hari ini.
              </p>
            ) : (
              <div className="max-h-72 space-y-2 overflow-y-auto">
                {dailyHistory.map((trx) => (
                  <div
                    key={trx.orderCode}
                    className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#1E3A8A]">{trx.orderCode}</p>
                      <p className="text-[11px] text-slate-500">
                        {trx.timestamp} • {trx.paymentLabel}
                      </p>
                    </div>
                    <span className="font-bold text-[#0F172A]">{formatIDR(trx.grandTotal)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
