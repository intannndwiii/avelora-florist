import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../../lib/supabase';
import {
  Bike,
  Building2,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  QrCode,
  Store,
  X,
} from 'lucide-react';
import {
  DELIVERY_ZONES,
  GOJEK_DELIVERY_OPTIONS,
  OPEN_ORDER_SLOTS,
  STUDIO_INFO,
} from '../../lib/data/floristData';
import {
  buildWhatsAppOrderUrl,
  calculateGojekFee,
  createOrderCode,
  formatIDR,
  getGoogleMapsRouteUrl,
  getGoogleMapsStudioUrl,
} from '../../lib/formatters';

function QrisMatrixSvg({ seedText }) {
  const size = 21;
  const cells = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i += 1) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    const isFinder = (r, c) => {
      const topLeft = r < 7 && c < 7;
      const topRight = r < 7 && c >= size - 7;
      const bottomLeft = r >= size - 7 && c < 7;
      return topLeft || topRight || bottomLeft;
    };

    const finderPixel = (r, c) => {
      const lr = r >= size - 7 ? r - (size - 7) : r;
      const lc = c >= size - 7 ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };

    const grid = [];
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        let filled = false;
        if (isFinder(r, c)) {
          filled = finderPixel(r, c);
        } else {
          const mix = (hash ^ (r * 37 + c * 17) ^ ((r + 3) * (c + 5))) >>> 0;
          filled = mix % 11 < 5;
        }
        if (filled) {
          grid.push({ r, c });
        }
      }
    }
    return grid;
  }, [seedText]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="h-44 w-44 rounded-xl bg-white p-2.5 shadow-inner"
      role="img"
      aria-label="Kode QRIS AVELORA Florist"
    >
      {cells.map((cell) => (
        <rect
          key={`${cell.r}-${cell.c}`}
          x={cell.c}
          y={cell.r}
          width="0.92"
          height="0.92"
          rx="0.12"
          fill="#1F2421"
        />
      ))}
    </svg>
  );
}

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  selectedSlotId,
  onSelectSlot,
  onClearCart,
  currentUser,
  onOpenAuth,
}) {
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.whatsapp || '');
  const [customDate, setCustomDate] = useState('');
  const [deliveryType, setDeliveryType] = useState('gojek'); // 'gojek' | 'pickup'
  const [gojekServiceId, setGojekServiceId] = useState(GOJEK_DELIVERY_OPTIONS[0].id);
  const [zoneId, setZoneId] = useState(DELIVERY_ZONES[0].id);
  const [address, setAddress] = useState('');
  const [pinNote, setPinNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('qris'); // 'qris' | 'transfer'
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [copiedNominal, setCopiedNominal] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900);

  useEffect(() => {
    if (!confirmedOrder || confirmedOrder.paymentMethod !== 'qris') return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [confirmedOrder]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const selectedSlot =
    OPEN_ORDER_SLOTS.find((s) => s.id === selectedSlotId) || OPEN_ORDER_SLOTS[0];
  const selectedGojek =
    GOJEK_DELIVERY_OPTIONS.find((g) => g.id === gojekServiceId) || GOJEK_DELIVERY_OPTIONS[0];
  const selectedZone = DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];

  const shippingFee =
    deliveryType === 'gojek' ? calculateGojekFee(selectedGojek, selectedZone.distanceKm) : 0;
  const grandTotal = subtotal + shippingFee;

  const isFormValid =
    customerName.trim().length > 1 &&
    customerPhone.trim().length >= 8 &&
    (deliveryType === 'pickup' || address.trim().length >= 6);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!isFormValid || items.length === 0) return;

    const orderCode = createOrderCode();
    const orderPayload = {
      orderCode,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      slotLabel: `${selectedSlot.label} (${selectedSlot.timeWindow})`,
      customDate: customDate.trim(),
      items: [...items],
      deliveryType,
      deliveryLabel:
        deliveryType === 'gojek'
          ? `Gojek — ${selectedGojek.name}`
          : `Ambil Sendiri di Studio (${STUDIO_INFO.address})`,
      zoneLabel: selectedZone.label,
      address: address.trim(),
      pinNote: pinNote.trim(),
      shippingFee,
      paymentMethod,
      paymentMethodLabel:
        paymentMethod === 'qris'
          ? 'QRIS (GoPay / OVO / DANA / ShopeePay / m-Banking)'
          : 'Transfer Bank BCA / Mandiri',
      subtotal,
      grandTotal,
    };

    if (supabase) {
      supabase
        .from('orders')
        .insert([
          {
            order_code: orderCode,
            customer_name: orderPayload.customerName,
            customer_phone: orderPayload.customerPhone,
            slot_label: orderPayload.slotLabel,
            delivery_type: orderPayload.deliveryType,
            address: orderPayload.address,
            payment_method: orderPayload.paymentMethod,
            items: orderPayload.items,
            subtotal: orderPayload.subtotal,
            shipping_fee: orderPayload.shippingFee,
            grand_total: orderPayload.grandTotal,
            status: 'pending',
          },
        ])
        .then(({ error }) => {
          if (error) {
            console.warn('Supabase order insert error:', error.message);
          }
        });
    }

    setSecondsLeft(900);
    setConfirmedOrder(orderPayload);
    onClearCart();
  };

  const handleCloseModal = () => {
    setConfirmedOrder(null);
    onClose();
  };

  const handleCopyNominal = (amount) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(String(amount));
      setCopiedNominal(true);
      setTimeout(() => setCopiedNominal(false), 1800);
    }
  };

  const formatTimer = (sec) => {
    const mins = String(Math.floor(sec / 60)).padStart(2, '0');
    const rem = String(sec % 60).padStart(2, '0');
    return `${mins}:${rem}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-avelora-charcoal/60 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-avelora-cream shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-avelora-charcoal/10 bg-white px-6 py-4">
          <div className="text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-avelora-sage">
              {confirmedOrder ? 'Menunggu Pembayaran' : 'Checkout Open Order'}
            </p>
            <h2 className="font-display text-2xl font-bold text-avelora-charcoal">
              {confirmedOrder
                ? `Order ${confirmedOrder.orderCode} Berhasil Dibuat`
                : 'Pengiriman Gojek, Maps & Pembayaran QRIS'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Tutup checkout"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-avelora-charcoal/10 text-avelora-charcoal transition hover:bg-avelora-cream"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {confirmedOrder ? (
          <div className="space-y-6 p-6 text-left">
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div className="text-xs leading-relaxed">
                <p className="text-sm font-bold">Pesanan Open Order dicatat!</p>
                <p className="mt-0.5">
                  Silakan selesaikan pembayaran sebesar{' '}
                  <strong>{formatIDR(confirmedOrder.grandTotal)}</strong> lalu klik tombol WhatsApp
                  di bawah agar florist segera menyiapkan buket &amp; memesan kurir Gojek.
                </p>
              </div>
            </div>

            {confirmedOrder.paymentMethod === 'qris' ? (
              <div className="grid gap-6 rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm md:grid-cols-12 md:items-center">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-avelora-charcoal/10 bg-avelora-cream/70 p-4 md:col-span-5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-avelora-charcoal">
                    <QrCode className="h-4 w-4 text-avelora-sage" />
                    <span>QRIS • PEMBAYARAN INSTAN</span>
                  </div>
                  <QrisMatrixSvg
                    seedText={`${confirmedOrder.orderCode}-${confirmedOrder.grandTotal}`}
                  />
                  <p className="mt-2.5 text-center text-[11px] font-bold text-avelora-charcoal">
                    {STUDIO_INFO.qris.merchantName}
                  </p>
                  <p className="text-[10px] text-avelora-charcoal/60">
                    NMID: {STUDIO_INFO.qris.nmid} • {STUDIO_INFO.qris.city}
                  </p>
                </div>

                <div className="space-y-3 md:col-span-7">
                  <div className="flex items-center justify-between rounded-xl bg-avelora-cream px-3.5 py-2.5 text-xs">
                    <span className="text-avelora-charcoal/70">Batas Waktu Scan</span>
                    <span className="font-mono font-bold text-rose-600">
                      {formatTimer(secondsLeft)}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-avelora-sage/25 bg-avelora-sage/[0.06] p-4">
                    <p className="text-xs text-avelora-charcoal/70">Total Tagihan QRIS</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="font-display text-3xl font-bold text-avelora-sage">
                        {formatIDR(confirmedOrder.grandTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyNominal(confirmedOrder.grandTotal)}
                        className="inline-flex items-center gap-1 rounded-full border border-avelora-charcoal/15 bg-white px-3 py-1.5 text-xs font-semibold text-avelora-charcoal hover:border-avelora-sage"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedNominal ? 'Tersalin!' : 'Salin'}
                      </button>
                    </div>
                  </div>

                  <ul className="space-y-1 text-xs text-avelora-charcoal/75">
                    <li>1. Buka GoPay, OVO, DANA, ShopeePay, atau m-Banking (BCA/Mandiri/BRI/BNI).</li>
                    <li>2. Pilih menu Scan QRIS dan arahkan ke kode di samping.</li>
                    <li>3. Pastikan nama merchant <strong>{STUDIO_INFO.qris.merchantName}</strong> dan nominal sesuai.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-avelora-charcoal">
                  <Building2 className="h-4 w-4 text-avelora-sage" />
                  Transfer Bank Resmi AVELORA Studio
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-avelora-cream p-3.5 text-xs">
                    <p className="font-bold text-avelora-charcoal">Bank BCA</p>
                    <p className="mt-1 font-mono text-sm font-bold text-avelora-sage">
                      5280-4912-88
                    </p>
                    <p className="text-avelora-charcoal/65">a.n. AVELORA Florist Studio</p>
                  </div>
                  <div className="rounded-2xl bg-avelora-cream p-3.5 text-xs">
                    <p className="font-bold text-avelora-charcoal">Bank Mandiri</p>
                    <p className="mt-1 font-mono text-sm font-bold text-avelora-sage">
                      127-00-9841203-4
                    </p>
                    <p className="text-avelora-charcoal/65">a.n. AVELORA Florist Studio</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppOrderUrl(confirmedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Kirim Bukti &amp; Order ke WhatsApp Studio
              </a>
              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-full border border-avelora-charcoal/20 bg-white px-6 py-3.5 text-sm font-semibold text-avelora-charcoal transition hover:bg-avelora-cream"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="space-y-6 p-6 text-left">
            {!currentUser && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-avelora-sage/25 bg-avelora-sage/[0.07] px-4 py-3 text-xs">
                <span className="text-avelora-charcoal/80">
                  Punya akun AVELORA? Masuk untuk isi nama &amp; WhatsApp otomatis.
                </span>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="font-bold text-avelora-sage underline hover:text-avelora-charcoal"
                >
                  Masuk / Daftar →
                </button>
              </div>
            )}

            {/* 1. Customer & Open Order Slot */}
            <div className="rounded-2xl border border-avelora-charcoal/10 bg-white p-4 sm:p-5">
              <h3 className="font-display text-xl font-bold text-avelora-charcoal">
                1. Data Pemesan &amp; Slot Open Order
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                    Nama Lengkap *
                  </label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama pemesan"
                    className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                    Nomor WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                    Slot Pengiriman Open Order
                  </label>
                  <select
                    value={selectedSlotId}
                    onChange={(e) => onSelectSlot(e.target.value)}
                    className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                  >
                    {OPEN_ORDER_SLOTS.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.label} ({slot.timeWindow})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                    Tanggal Kirim / Ambil (Opsional)
                  </label>
                  <input
                    type="date"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* 2. Delivery: Gojek / Pickup + Maps */}
            <div className="rounded-2xl border border-avelora-charcoal/10 bg-white p-4 sm:p-5">
              <h3 className="font-display text-xl font-bold text-avelora-charcoal">
                2. Pengiriman (Bisa Gojek / Ambil di Studio)
              </h3>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeliveryType('gojek')}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                    deliveryType === 'gojek'
                      ? 'border-avelora-sage bg-avelora-sage/10 ring-1 ring-avelora-sage'
                      : 'border-avelora-charcoal/15 hover:border-avelora-rose'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Bike className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-avelora-charcoal">Kirim via Gojek</p>
                    <p className="text-[11px] text-avelora-charcoal/65">
                      GoSend Instant / Same-Day / Car
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                    deliveryType === 'pickup'
                      ? 'border-avelora-sage bg-avelora-sage/10 ring-1 ring-avelora-sage'
                      : 'border-avelora-charcoal/15 hover:border-avelora-rose'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-avelora-rose/25 text-avelora-charcoal">
                    <Store className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-avelora-charcoal">Ambil di Studio</p>
                    <p className="text-[11px] text-avelora-charcoal/65">
                      Gratis ongkir • Jl. Sultan Agung No. 48, Semarang
                    </p>
                  </div>
                </button>
              </div>

              {deliveryType === 'gojek' ? (
                <div className="mt-4 space-y-3 border-t border-avelora-charcoal/10 pt-4">
                  <div className="grid gap-2 sm:grid-cols-3">
                    {GOJEK_DELIVERY_OPTIONS.map((service) => {
                      const fee = calculateGojekFee(service, selectedZone.distanceKm);
                      const active = service.id === gojekServiceId;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setGojekServiceId(service.id)}
                          className={`rounded-xl border p-3 text-left transition ${
                            active
                              ? 'border-avelora-sage bg-avelora-sage/10'
                              : 'border-avelora-charcoal/15 bg-avelora-cream/40'
                          }`}
                        >
                          <p className="text-xs font-bold text-avelora-charcoal">{service.name}</p>
                          <p className="mt-0.5 text-[11px] text-avelora-charcoal/60">
                            {service.eta}
                          </p>
                          <p className="mt-1.5 text-xs font-bold text-avelora-sage">
                            {formatIDR(fee)}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                      Area / Estimasi Jarak dari Studio
                    </label>
                    <select
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                    >
                      {DELIVERY_ZONES.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                      Alamat Lengkap Penerima *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Jalan, nomor rumah/gedung, nama penerima di lokasi..."
                      className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                    />
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                    <div className="flex-1">
                      <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                        Patokan / Link Pin Maps (Opsional)
                      </label>
                      <input
                        type="text"
                        value={pinNote}
                        onChange={(e) => setPinNote(e.target.value)}
                        placeholder="Pagar hitam sebelah cafe / link Google Maps"
                        className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                      />
                    </div>
                    <a
                      href={getGoogleMapsRouteUrl(address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-avelora-sage/40 bg-avelora-sage/10 px-3.5 py-2 text-xs font-bold text-avelora-sage transition hover:bg-avelora-sage hover:text-white"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Lihat Rute Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-avelora-cream p-3.5 text-xs">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-avelora-sage" />
                    <div>
                      <p className="font-bold text-avelora-charcoal">{STUDIO_INFO.address}</p>
                      <p className="text-avelora-charcoal/65">{STUDIO_INFO.operatingHours}</p>
                    </div>
                  </div>
                  <a
                    href={getGoogleMapsStudioUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 font-semibold text-avelora-sage shadow-sm"
                  >
                    Buka Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>

            {/* 3. Payment Method: QRIS & Transfer */}
            <div className="rounded-2xl border border-avelora-charcoal/10 bg-white p-4 sm:p-5">
              <h3 className="font-display text-xl font-bold text-avelora-charcoal">
                3. Metode Pembayaran
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('qris')}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                    paymentMethod === 'qris'
                      ? 'border-avelora-sage bg-avelora-sage/10 ring-1 ring-avelora-sage'
                      : 'border-avelora-charcoal/15 hover:border-avelora-rose'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-avelora-sage text-white">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-bold text-avelora-charcoal">QRIS</p>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        Instan
                      </span>
                    </div>
                    <p className="text-[11px] text-avelora-charcoal/65">
                      GoPay, OVO, DANA, ShopeePay, m-Banking
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('transfer')}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                    paymentMethod === 'transfer'
                      ? 'border-avelora-sage bg-avelora-sage/10 ring-1 ring-avelora-sage'
                      : 'border-avelora-charcoal/15 hover:border-avelora-rose'
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-avelora-cream text-avelora-charcoal">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-avelora-charcoal">Transfer Bank</p>
                    <p className="text-[11px] text-avelora-charcoal/65">BCA / Bank Mandiri</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Total Summary */}
            <div className="rounded-2xl border border-avelora-sage/25 bg-white p-4 sm:p-5">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-avelora-charcoal/75">
                  <span>Subtotal Bouket ({items.length} produk)</span>
                  <span>{formatIDR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-avelora-charcoal/75">
                  <span>
                    Ongkir ({deliveryType === 'gojek' ? selectedGojek.name : 'Ambil di Studio'})
                  </span>
                  <span>{formatIDR(shippingFee)}</span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-avelora-charcoal/10 pt-3">
                <span className="text-sm font-bold text-avelora-charcoal">Total Pembayaran</span>
                <span className="font-display text-3xl font-bold text-avelora-sage">
                  {formatIDR(grandTotal)}
                </span>
              </div>

              <button
                type="submit"
                disabled={!isFormValid || items.length === 0}
                className="mt-4 w-full rounded-full bg-avelora-sage py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-avelora-charcoal disabled:cursor-not-allowed disabled:opacity-45"
              >
                {paymentMethod === 'qris'
                  ? 'Buat Pesanan & Tampilkan Kode QRIS'
                  : 'Buat Pesanan Open Order'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
