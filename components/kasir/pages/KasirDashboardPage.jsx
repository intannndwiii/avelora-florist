import { useMemo, useState } from 'react';
import {
  Banknote,
  Bike,
  Check,
  Coffee,
  CreditCard,
  Flower2,
  Gift,
  Layers,
  Minus,
  Plus,
  Printer,
  QrCode,
  ReceiptText,
  Search,
  ShoppingBag,
  Store,
  Trash2,
  Utensils,
  Wallet,
  X,
} from 'lucide-react';
import { OrderStatusBadge, PaymentStatusBadge } from '../../admin/components/StatusBadge';
import { useAdminData } from '../../admin/context/useAdminData';
import { formatIDR } from '../../../lib/formatters';

const POS_TABS = [
  { id: 'Semua', label: 'Semua' },
  { id: 'Bunga', label: 'Bunga' },
  { id: 'Buket Uang', label: 'Buket Uang' },
  { id: 'Sayuran', label: 'Sayuran' },
  { id: 'Kopi', label: 'Kopi' },
  { id: 'Kertas Wrap', label: 'Kertas Wrap (7 Warna)' },
];

const GOSEND_COURIERS = ['GoSend Instant', 'GoSend Same-Day', 'GoCar / GoSend Car'];

function ProductVisualBadge({ item }) {
  const bg = item.colorHex || '#0284C7';
  const isLightColor = ['#F3ECE1', '#F5D5D8', '#F7F5F0', '#F4F1EA'].includes(
    (bg || '').toUpperCase()
  );
  const iconColor = isLightColor ? 'text-[#0F172A]' : 'text-white';

  let Icon = Flower2;
  if (item.category === 'Buket Uang') Icon = Banknote;
  else if (item.category === 'Sayuran') Icon = Utensils;
  else if (item.category === 'Kopi') Icon = Coffee;
  else if (item.category === 'Korean Wrap & Aksesori') Icon = Layers;

  return (
    <div
      className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/10 shadow-sm"
      style={{ backgroundColor: bg }}
    >
      <Icon className={`h-5 w-5 ${iconColor}`} />
      {item.category === 'Korean Wrap & Aksesori' && (
        <span className="absolute -bottom-1 -right-1 rounded-md bg-[#0F172A] px-1 py-0.5 text-[8px] font-bold uppercase text-[#F8FAFC]">
          Wrap
        </span>
      )}
    </div>
  );
}

export default function KasirDashboardPage({ kasirUser }) {
  const { products, storeSettings, createPosOrder } = useAdminData();

  const [activeTab, setActiveTab] = useState('Semua');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [selectedWrapId, setSelectedWrapId] = useState('prd-wrap-cream');

  // Customer & Order options
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [greetingCard, setGreetingCard] = useState('');
  const [deliveryMode, setDeliveryMode] = useState('pickup'); // 'pickup' | 'gosend'
  const [gosendCourier, setGosendCourier] = useState('GoSend Instant');
  const [address, setAddress] = useState('');
  const [paymentChoice, setPaymentChoice] = useState('QRIS'); // 'QRIS' | 'Tunai' | 'Transfer'
  const [transferBank, setTransferBank] = useState('Transfer BCA');
  const [paidDirectly, setPaidDirectly] = useState(true);
  const [receiptOrder, setReceiptOrder] = useState(null);

  const koreanWraps = useMemo(
    () => products.filter((p) => p.active && p.category === 'Korean Wrap & Aksesori'),
    [products]
  );

  const selectedWrap = useMemo(
    () => koreanWraps.find((w) => w.id === selectedWrapId) || koreanWraps[0] || null,
    [koreanWraps, selectedWrapId]
  );

  const visibleCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.active) return false;
      const isWrap = p.category === 'Korean Wrap & Aksesori';

      let matchesTab = false;
      if (activeTab === 'Semua') {
        matchesTab = true;
      } else if (activeTab === 'Kertas Wrap') {
        matchesTab = isWrap;
      } else {
        matchesTab = p.category === activeTab;
      }

      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q);

      return matchesTab && matchesSearch;
    });
  }, [products, activeTab, search]);

  const addToPosCart = (product) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nextQty = Math.min(item.stock, item.qty + delta);
          return { ...item, qty: nextQty };
        })
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const itemsSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const wrapFee = cart.length > 0 ? selectedWrap?.price || 0 : 0;
  const grandTotal = itemsSubtotal + wrapFee;

  const resolvedPaymentMethod =
    paymentChoice === 'Tunai'
      ? 'Tunai di Kasir'
      : paymentChoice === 'Transfer'
        ? transferBank
        : 'QRIS';

  const resolvedCourier = deliveryMode === 'pickup' ? 'Ambil di Studio' : gosendCourier;

  const handleCheckoutPos = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const created = createPosOrder({
      customerName,
      whatsapp,
      cartItems: cart,
      wrapProduct: selectedWrap,
      greetingCard,
      courier: resolvedCourier,
      address,
      paymentMethod: resolvedPaymentMethod,
      paidDirectly,
      totalAmount: grandTotal,
    });

    setReceiptOrder(created);
    setCart([]);
    setCustomerName('');
    setWhatsapp('');
    setGreetingCard('');
    setAddress('');
  };

  return (
    <div className="mx-auto max-w-[1600px] p-3 sm:p-4 lg:h-[calc(100vh-64px)] lg:overflow-hidden">
      <div className="grid h-full gap-4 lg:grid-cols-12">
        {/* LEFT PANEL: Visual Bouquet Component Catalog */}
        <section className="flex flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-white shadow-sm lg:col-span-7 xl:col-span-8">
          {/* Catalog Header + Search + Category Tabs */}
          <div className="shrink-0 border-b border-[#F1F5F9] bg-white p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-left">
                <h1 className="font-display text-2xl font-bold text-[#0F172A] leading-tight">
                  Katalog Komponen Buket
                </h1>
                <p className="text-xs text-[#64748B]">
                  Pilih bunga per tangkai, uang, sayuran, kopi &amp; 7 warna Korean Wrap.
                </p>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8476]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari komponen atau wrap..."
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] py-2 pl-8 pr-3 text-xs text-[#0F172A] outline-none focus:border-[#0284C7] focus:bg-white sm:w-60"
                />
              </div>
            </div>

            {/* Category Tabs */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {POS_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      isActive
                        ? tab.id === 'Kertas Wrap'
                          ? 'bg-[#0F172A] text-[#FBCFE8] shadow-sm'
                          : 'bg-[#0284C7] text-white shadow-sm'
                        : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#EDF3EA] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Visual Product Cards */}
          <div className="flex-1 overflow-y-auto p-4">
            {visibleCatalog.length === 0 ? (
              <div className="flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#DFD6C7] bg-[#F8FAFC]/60 text-xs text-[#64748B]">
                <Gift className="mb-2 h-6 w-6 text-[#0284C7]" />
                Komponen tidak ditemukan untuk pencarian tersebut.
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {visibleCatalog.map((item) => {
                  const isWrap = item.category === 'Korean Wrap & Aksesori';
                  const isWrapSelected = isWrap && selectedWrap?.id === item.id;
                  const cartItem = cart.find((c) => c.id === item.id);
                  const qtyInCart = cartItem?.qty || 0;
                  const outOfStock = item.stock <= 0;
                  const lowStock = item.stock > 0 && item.stock <= item.minStock;

                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                        outOfStock
                          ? 'border-stone-200 bg-stone-50 opacity-60'
                          : isWrapSelected || qtyInCart > 0
                            ? 'border-[#0284C7] bg-[#EDF3EA]/70 shadow-sm'
                            : 'border-[#EAE2D6] bg-[#F8FAFC]/55 hover:border-[#0284C7] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <ProductVisualBadge item={item} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-1.5">
                            <span className="rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-[#0284C7]">
                              {isWrap ? 'Korean Wrap' : item.category}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                outOfStock
                                  ? 'bg-rose-100 text-rose-700'
                                  : lowStock
                                    ? 'bg-[#FBCFE8] text-[#0F172A]'
                                    : 'bg-white text-[#475569]'
                              }`}
                            >
                              {outOfStock ? 'Habis' : `Stok ${item.stock}`}
                            </span>
                          </div>

                          <h3 className="mt-1.5 line-clamp-2 text-xs font-bold leading-snug text-[#0F172A]">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-xs font-bold text-[#0284C7]">
                            {formatIDR(item.price)}{' '}
                            <span className="font-normal text-[#64748B]">/ {item.unit}</span>
                          </p>
                        </div>
                      </div>

                      {/* Card Footer Action: Select Wrap or Add / Stepper */}
                      <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-2.5">
                        {isWrap ? (
                          <button
                            type="button"
                            disabled={outOfStock}
                            onClick={() => setSelectedWrapId(item.id)}
                            className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition ${
                              isWrapSelected
                                ? 'bg-[#0F172A] text-[#FBCFE8]'
                                : 'bg-white text-[#0F172A] ring-1 ring-[#DFD6C7] hover:bg-[#0284C7] hover:text-white'
                            }`}
                          >
                            {isWrapSelected && <Check className="h-3.5 w-3.5" />}
                            {isWrapSelected ? 'Kertas Wrap Dipilih' : 'Pilih Kertas Wrap'}
                          </button>
                        ) : qtyInCart > 0 ? (
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-[#0F172A]">
                              Di Keranjang
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.id, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#DFD6C7] bg-white text-[#0F172A] hover:border-[#0284C7]"
                                aria-label={`Kurangi ${item.name}`}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-[#0F172A]">
                                {qtyInCart}
                              </span>
                              <button
                                type="button"
                                disabled={qtyInCart >= item.stock}
                                onClick={() => updateCartQty(item.id, 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0284C7] text-white hover:bg-[#0F172A] disabled:opacity-40"
                                aria-label={`Tambah ${item.name}`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={outOfStock}
                            onClick={() => addToPosCart(item)}
                            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-white py-1.5 text-xs font-bold text-[#0F172A] ring-1 ring-[#DFD6C7] transition hover:bg-[#0284C7] hover:text-white hover:ring-[#0284C7] disabled:cursor-not-allowed"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Tambah ke Nota
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* RIGHT PANEL: Nota Transaksi Kasir (Scrollable Body + Sticky Bottom Checkout) */}
        <form
          onSubmit={handleCheckoutPos}
          className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E6DDD0] bg-white shadow-sm lg:col-span-5 xl:col-span-4"
        >
          {/* Fixed Nota Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#F1F5F9] px-4 py-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EDF3EA] text-[#0284C7]">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div className="text-left">
                <h2 className="font-display text-xl font-bold text-[#0F172A] leading-none">
                  Nota Transaksi Kasir
                </h2>
                <p className="mt-0.5 text-[11px] text-[#64748B]">
                  {cart.reduce((s, i) => s + i.qty, 0)} komponen dipilih
                </p>
              </div>
            </div>

            {cart.length > 0 && (
              <button
                type="button"
                onClick={() => setCart([])}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>

          {/* Scrollable Order Details */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4 text-left">
            {/* Selected Items List */}
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                Item Buket Dipilih
              </p>
              {cart.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#DFD6C7] bg-[#F8FAFC]/70 px-3 py-5 text-center text-xs text-[#64748B]">
                  Belum ada komponen. Pilih bunga, uang, sayuran, atau kopi di panel kiri.
                </div>
              ) : (
                <div className="space-y-2">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/70 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold text-[#0F172A]">{item.name}</p>
                        <p className="text-[11px] text-[#64748B]">
                          {formatIDR(item.price)} x {item.qty} ={' '}
                          <strong className="text-[#0F172A]">
                            {formatIDR(item.price * item.qty)}
                          </strong>
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, -1)}
                          className="rounded-lg border border-[#DFD6C7] bg-white p-1 hover:border-[#0284C7]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center font-bold">{item.qty}</span>
                        <button
                          type="button"
                          disabled={item.qty >= item.stock}
                          onClick={() => updateCartQty(item.id, 1)}
                          className="rounded-lg border border-[#DFD6C7] bg-white p-1 hover:border-[#0284C7] disabled:opacity-40"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="ml-1 rounded-lg p-1 text-[#8A3B3B] hover:bg-rose-50"
                          aria-label={`Hapus ${item.name}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 7 Korean Wrap Quick Selector */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                  Kertas Korean Wrap (7 Warna)
                </p>
                <span className="text-[11px] font-bold text-[#0F172A]">
                  {selectedWrap ? formatIDR(selectedWrap.price) : '-'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {koreanWraps.map((wrap) => {
                  const active = selectedWrap?.id === wrap.id;
                  const shortName = wrap.name.replace('Korean Wrap — ', '');
                  return (
                    <button
                      key={wrap.id}
                      type="button"
                      onClick={() => setSelectedWrapId(wrap.id)}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition ${
                        active
                          ? 'border-[#0284C7] bg-[#EDF3EA] font-bold text-[#0F172A] ring-1 ring-[#0284C7]'
                          : 'border-[#EAE2D6] bg-[#F8FAFC]/60 text-[#475569] hover:border-[#0284C7]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: wrap.colorHex }}
                      />
                      <span className="truncate">{shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Customer & Greeting Card */}
            <div className="space-y-2.5 text-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                Pelanggan &amp; Kartu Ucapan
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama Pelanggan"
                  className="rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#0284C7] focus:bg-white"
                />
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="No. WhatsApp"
                  className="rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#0284C7] focus:bg-white"
                />
              </div>
              <input
                type="text"
                value={greetingCard}
                onChange={(e) => setGreetingCard(e.target.value)}
                placeholder="Teks kartu ucapan (opsional)..."
                className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#0284C7] focus:bg-white"
              />
            </div>

            {/* Delivery Option: Ambil di Studio / GoSend */}
            <div className="space-y-2 text-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                Pengiriman
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('pickup')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 font-bold transition ${
                    deliveryMode === 'pickup'
                      ? 'border-[#0284C7] bg-[#0284C7] text-white'
                      : 'border-[#DFD6C7] bg-[#F8FAFC] text-[#0F172A]'
                  }`}
                >
                  <Store className="h-3.5 w-3.5" />
                  Ambil di Studio
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode('gosend')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 font-bold transition ${
                    deliveryMode === 'gosend'
                      ? 'border-[#0284C7] bg-[#0284C7] text-white'
                      : 'border-[#DFD6C7] bg-[#F8FAFC] text-[#0F172A]'
                  }`}
                >
                  <Bike className="h-3.5 w-3.5" />
                  GoSend
                </button>
              </div>

              {deliveryMode === 'gosend' && (
                <div className="space-y-2 pt-1">
                  <select
                    value={gosendCourier}
                    onChange={(e) => setGosendCourier(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 font-semibold text-[#0F172A]"
                  >
                    {GOSEND_COURIERS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Alamat tujuan GoSend..."
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#0284C7] focus:bg-white"
                  />
                </div>
              )}
            </div>

            {/* Payment Option: QRIS / Tunai / Transfer */}
            <div className="space-y-2 text-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                Metode Pembayaran
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'QRIS', icon: QrCode },
                  { id: 'Tunai', icon: Wallet },
                  { id: 'Transfer', icon: CreditCard },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentChoice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentChoice(opt.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 font-bold transition ${
                        active
                          ? 'border-[#0F172A] bg-[#0F172A] text-[#FBCFE8]'
                          : 'border-[#DFD6C7] bg-[#F8FAFC] text-[#0F172A]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {opt.id}
                    </button>
                  );
                })}
              </div>

              {paymentChoice === 'Transfer' && (
                <select
                  value={transferBank}
                  onChange={(e) => setTransferBank(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 font-semibold text-[#0F172A]"
                >
                  <option value="Transfer BCA">Transfer BCA</option>
                  <option value="Transfer Mandiri">Transfer Mandiri</option>
                </select>
              )}

              <label className="inline-flex cursor-pointer items-center gap-2 pt-1 font-semibold text-[#0F172A]">
                <input
                  type="checkbox"
                  checked={paidDirectly}
                  onChange={(e) => setPaidDirectly(e.target.checked)}
                  className="h-4 w-4 accent-[#0284C7]"
                />
                Pembayaran langsung diterima &amp; lunas
              </label>
            </div>
          </div>

          {/* STICKY BOTTOM SUMMARY & PAY BUTTON */}
          <div className="shrink-0 border-t border-[#E6DDD0] bg-[#F8FAFC] p-4 shadow-[0_-4px_12px_rgba(46,59,43,0.05)]">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#475569]">
                <span>Subtotal Item</span>
                <span>{formatIDR(itemsSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>
                  Kertas Wrap ({selectedWrap?.name.replace('Korean Wrap — ', '') || '-'})
                </span>
                <span>{formatIDR(wrapFee)}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#DFD6C7] pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Total Bayar
                </span>
                <span className="font-display text-2xl font-bold text-[#0F172A]">
                  {formatIDR(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0F172A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ReceiptText className="h-4 w-4" />
              Proses Pembayaran &amp; Cetak Struk
            </button>
          </div>
        </form>
      </div>

      {/* Receipt Modal */}
      {receiptOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-[#DFD6C7] pb-3">
              <div>
                <p className="font-display text-xl font-bold text-[#0F172A]">
                  {storeSettings.storeName}
                </p>
                <p className="text-[10px] text-[#64748B]">{storeSettings.address}</p>
              </div>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="rounded-lg p-1 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Kode Struk</span>
                <strong className="text-[#0F172A]">{receiptOrder.orderCode}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Petugas Kasir</span>
                <span>{kasirUser?.name || 'Dinda Putri'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Pelanggan</span>
                <span className="font-semibold">{receiptOrder.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Metode / Status</span>
                <PaymentStatusBadge status={receiptOrder.paymentStatus} />
              </div>
              <div className="border-t border-dashed border-[#DFD6C7] pt-2">
                <p className="font-semibold text-[#0F172A]">Rincian Komposisi:</p>
                <p className="mt-0.5 text-[11px] text-[#495345]">{receiptOrder.composition}</p>
                <p className="mt-0.5 text-[11px] text-[#0284C7]">
                  Wrap: {receiptOrder.koreanWrap} • {receiptOrder.courier}
                </p>
              </div>
              <div className="flex justify-between border-t border-dashed border-[#DFD6C7] pt-2 text-sm font-bold text-[#0F172A]">
                <span>TOTAL</span>
                <span>{formatIDR(receiptOrder.totalAmount)}</span>
              </div>
              <div className="pt-1">
                <OrderStatusBadge status={receiptOrder.status} />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F172A]"
              >
                <Printer className="h-3.5 w-3.5" />
                Cetak Struk
              </button>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="rounded-xl border border-[#DFD6C7] px-4 py-2 text-xs font-bold text-[#0F172A]"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
