'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  Search,
  Barcode,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  CreditCard,
  Banknote,
  QrCode,
  CheckCircle2,
} from 'lucide-react';
import ReceiptModal from '@/components/kasir/ReceiptModal';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function PosPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState({ taxPercent: 0, maxCashierDiscountPercent: 15 });
  const [search, setSearch] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [cart, setCart] = useState([]);
  const [discountPct, setDiscountPct] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('TUNAI');
  const [amountPaid, setAmountPaid] = useState('');
  const [paymentProofUrl, setPaymentProofUrl] = useState('');
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [receiptData, setReceiptData] = useState(null);

  async function loadProducts() {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data.products || []);
    setCategories(data.categories || []);
    if (data.settings) setSettings(data.settings);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = !categoryId || String(p.categoryId) === String(categoryId);
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.barcode && p.barcode.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [products, categoryId, search]);

  function addToCart(product) {
    setMessage(null);
    if (product.stock <= 0) {
      setMessage({ type: 'error', text: `Stok ${product.name} sedang habis.` });
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          setMessage({ type: 'error', text: `Stok ${product.name} maksimal ${product.stock}.` });
          return prev;
        }
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          sku: product.sku,
          sellPrice: product.sellPrice,
          maxStock: product.stock,
          quantity: 1,
        },
      ];
    });
  }

  function updateQty(productId, delta) {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId) return item;
          const next = item.quantity + delta;
          if (next <= 0) return null;
          if (next > item.maxStock) {
            setMessage({ type: 'error', text: `Stok ${item.name} hanya tersedia ${item.maxStock}.` });
            return item;
          }
          return { ...item, quantity: next };
        })
        .filter(Boolean)
    );
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }

  async function handleBarcodeScan(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const code = barcodeInput.trim();
    if (!code) return;
    const res = await fetch(`/api/products?barcode=${encodeURIComponent(code)}`);
    const data = await res.json();
    if (data.product) {
      addToCart(data.product);
      setBarcodeInput('');
    } else {
      setMessage({ type: 'error', text: `Produk dengan barcode/SKU "${code}" tidak ditemukan.` });
    }
  }

  const subtotal = cart.reduce((sum, i) => sum + i.sellPrice * i.quantity, 0);
  const maxDisc = settings?.maxCashierDiscountPercent ?? 15;
  const safeDiscPct = Math.max(0, Math.min(maxDisc, Number(discountPct) || 0));
  const discountAmount = Math.round((subtotal * safeDiscPct) / 100);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Math.round((afterDiscount * (settings?.taxPercent || 0)) / 100);
  const total = afterDiscount + taxAmount;

  const paidNum = paymentMethod === 'TUNAI' ? Number(amountPaid || 0) : total;
  const changeAmount = Math.max(0, paidNum - total);

  async function handleCheckout() {
    setMessage(null);
    if (cart.length === 0) {
      setMessage({ type: 'error', text: 'Keranjang belanja masih kosong.' });
      return;
    }
    if (paymentMethod === 'TUNAI' && paidNum < total) {
      setMessage({ type: 'error', text: 'Nominal tunai kurang dari total pembayaran.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          discountPercent: safeDiscPct,
          paymentMethod,
          amountPaid: paidNum,
          paymentProofUrl: paymentProofUrl.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: 'error', text: data.error || 'Gagal menyimpan transaksi' });
        setSubmitting(false);
        return;
      }

      setReceiptData(data);
      setCart([]);
      setDiscountPct(0);
      setAmountPaid('');
      setPaymentProofUrl('');
      setMessage({ type: 'success', text: `Transaksi ${data.sale.invoiceNo} berhasil disimpan!` });
      loadProducts();
    } catch {
      setMessage({ type: 'error', text: 'Terjadi kesalahan jaringan' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Product Catalog */}
      <div className="lg:col-span-7 space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Transaksi Penjualan (POS)</h1>
          <p className="text-sm text-stone-500">Pilih produk atau pindai barcode untuk menambahkan ke keranjang</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama produk atau SKU..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500"
            />
          </div>
          <div className="relative">
            <Barcode className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              onKeyDown={handleBarcodeScan}
              placeholder="Scan barcode + Enter"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setCategoryId('')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
              categoryId === ''
                ? 'bg-rose-600 text-white'
                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
            }`}
          >
            Semua Kategori
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategoryId(String(c.id))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
                String(categoryId) === String(c.id)
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredProducts.map((p) => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              disabled={p.stock <= 0}
              className="text-left bg-white p-4 rounded-2xl border border-stone-200/80 hover:border-rose-300 hover:shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-mono text-stone-400">{p.sku}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                      p.stock > p.minStock
                        ? 'bg-emerald-50 text-emerald-700'
                        : p.stock > 0
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    Stok: {p.stock} {p.unit}
                  </span>
                </div>
                <p className="font-semibold text-stone-800 text-sm line-clamp-2">{p.name}</p>
                <p className="text-xs text-stone-500 mt-0.5">{p.categoryName}</p>
              </div>
              <p className="text-base font-bold text-rose-600 mt-3">{formatRp(p.sellPrice)}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Cart & Payment */}
      <div className="lg:col-span-5">
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-5 sticky top-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-rose-600" />
              <h2 className="font-semibold text-stone-800">Keranjang Belanja</h2>
            </div>
            <span className="text-xs font-medium bg-stone-100 text-stone-600 px-2.5 py-1 rounded-full">
              {cart.reduce((s, i) => s + i.quantity, 0)} item
            </span>
          </div>

          {message && (
            <div
              className={`p-3 rounded-xl text-xs font-medium ${
                message.type === 'error'
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="max-h-64 overflow-y-auto divide-y divide-stone-100">
            {cart.length === 0 ? (
              <p className="py-8 text-center text-sm text-stone-400">Belum ada produk di keranjang</p>
            ) : (
              cart.map((item) => (
                <div key={item.productId} className="py-3 flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-stone-800 truncate">{item.name}</p>
                    <p className="text-xs text-stone-500">{formatRp(item.sellPrice)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQty(item.productId, -1)}
                      className="p-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.productId, 1)}
                      className="p-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="p-1 rounded-lg text-red-500 hover:bg-red-50 ml-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary & Discount */}
          <div className="border-t border-stone-200 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>{formatRp(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-stone-600">
              <span>Diskon (maks {maxDisc}%)</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={0}
                  max={maxDisc}
                  value={discountPct}
                  onChange={(e) => setDiscountPct(e.target.value)}
                  className="w-16 px-2 py-1 text-right rounded-lg border border-stone-300 text-xs"
                />
                <span className="text-xs">%</span>
              </div>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-rose-600 text-xs">
                <span>Potongan Diskon</span>
                <span>-{formatRp(discountAmount)}</span>
              </div>
            )}
            {taxAmount > 0 && (
              <div className="flex justify-between text-stone-600 text-xs">
                <span>Pajak ({settings.taxPercent}%)</span>
                <span>{formatRp(taxAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold text-stone-900 pt-2 border-t border-stone-200">
              <span>Total Pembayaran</span>
              <span className="text-rose-600">{formatRp(total)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3 pt-2 border-t border-stone-200">
            <p className="text-xs font-semibold text-stone-600 uppercase">Metode Pembayaran</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'TUNAI', label: 'Tunai', icon: Banknote },
                { id: 'TRANSFER', label: 'Transfer', icon: CreditCard },
                { id: 'QRIS', label: 'QRIS', icon: QrCode },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-xl border text-xs font-medium transition ${
                      paymentMethod === m.id
                        ? 'bg-rose-50 border-rose-500 text-rose-700'
                        : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {m.label}
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'TUNAI' ? (
              <div className="space-y-2">
                <label className="block text-xs font-medium text-stone-600">Nominal Uang Diterima</label>
                <input
                  type="number"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  placeholder="Masukkan nominal..."
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[total, 50000, 100000, 200000, 500000].map((val, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAmountPaid(String(val))}
                      className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-medium text-stone-700"
                    >
                      {idx === 0 ? 'Uang Pas' : formatRp(val)}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-sm font-semibold pt-1">
                  <span className="text-stone-600">Kembalian</span>
                  <span className="text-emerald-700">{formatRp(changeAmount)}</span>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  Catatan / Bukti Pembayaran (Opsional)
                </label>
                <input
                  type="text"
                  value={paymentProofUrl}
                  onChange={(e) => setPaymentProofUrl(e.target.value)}
                  placeholder="No. Referensi / Link bukti transfer"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30"
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={submitting || cart.length === 0}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm transition disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              {submitting ? 'Memproses...' : 'Simpan & Cetak Struk'}
            </button>
          </div>
        </div>
      </div>

      <ReceiptModal
        data={receiptData}
        onClose={() => {
          setReceiptData(null);
          setMessage(null);
        }}
      />
    </div>
  );
}
