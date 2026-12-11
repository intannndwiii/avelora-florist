import { useEffect, useMemo, useState } from 'react';
import {
  Bike,
  Building2,
  CheckCircle2,
  Copy,
  ExternalLink,
  Flower2,
  MailOpen,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Plus,
  QrCode,
  ShoppingBag,
  Store,
  Trash2,
} from 'lucide-react';
import { createSharedCustomerOrder, markOrderPaidAndProcessing } from '../../lib/aveloraStore';
import { onBouquetImageError, resolveBouquetImage } from '../../lib/bouquetImages';
import {
  DELIVERY_ZONES,
  GOJEK_DELIVERY_OPTIONS,
  OPEN_ORDER_SLOTS,
  STUDIO_INFO,
} from '../../lib/data/floristData';

const LOCAL_COURIERS = [
  { id: 'lokal-sameday', name: 'Kurir Lokal / Same-Day', eta: 'Estimasi 2–4 jam', baseFee: 5000, perKm: 1000 },
  { id: 'gosend-instant', name: 'GoSend / Grab Instant (Motor)', eta: 'Estimasi 30–60 menit', baseFee: 8000, perKm: 2000 },
  { id: 'gocar-jumbo', name: 'GoCar / GrabCar (Mobil - Buket Jumbo)', eta: 'Aman & ber-AC', baseFee: 18000, perKm: 3000 },
];

const EXPEDITION_COURIERS = [
  { id: 'jnt-express', name: 'J&T Express', eta: '2–3 hari', fee: 12000 },
  { id: 'jne-reg', name: 'JNE Reguler', eta: '2–3 hari', fee: 14000 },
  { id: 'sicepat-best', name: 'SiCepat BEST', eta: 'Besok sampai', fee: 18000 },
  { id: 'paxel-nextday', name: 'Paxel Next-Day', eta: 'Next-Day', fee: 20000 },
];
import {
  buildWhatsAppOrderUrl,
  calculateGojekFee,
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

export default function CustomerKasirPage({
  items,
  selectedSlotId,
  onSelectSlot,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  currentUser,
  onGoToCatalog,
  onGoToBuilder,
}) {
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.whatsapp || '');
  const [customDate, setCustomDate] = useState('');
  const [greetingCardNote, setGreetingCardNote] = useState('');
  const [deliveryType, setDeliveryType] = useState('gojek'); // 'gojek' | 'expedition' | 'pickup'
  const [gojekServiceId, setGojekServiceId] = useState(LOCAL_COURIERS[0].id);
  const [expeditionId, setExpeditionId] = useState(EXPEDITION_COURIERS[0].id);
  const [distanceKm, setDistanceKm] = useState(3);
  const [destinationCity, setDestinationCity] = useState('Bandung, Jawa Barat');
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
  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === zoneId) || DELIVERY_ZONES[0];
  const selectedService =
    LOCAL_COURIERS.find((s) => s.id === gojekServiceId) || LOCAL_COURIERS[0];
  const selectedExpedition =
    EXPEDITION_COURIERS.find((s) => s.id === expeditionId) || EXPEDITION_COURIERS[0];

  const shippingFee =
    items.length === 0
      ? 0
      : deliveryType === 'gojek'
        ? selectedService.baseFee + Math.max(0, Number(distanceKm || 0) - 2) * selectedService.perKm
        : deliveryType === 'expedition'
          ? selectedExpedition.fee
          : 0;
  const grandTotal = subtotal + shippingFee;

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const deliveryLabel =
      deliveryType === 'gojek'
        ? selectedService.name
        : deliveryType === 'expedition'
          ? `${selectedExpedition.name} (${destinationCity})`
          : 'Ambil di Studio';
    const paymentMethodLabel =
      paymentMethod === 'qris' ? 'QRIS' : 'Transfer BCA';

    const sharedResult = createSharedCustomerOrder({
      customerName: customerName.trim(),
      customerEmail: currentUser?.email || '',
      whatsapp: customerPhone.trim(),
      cartItems: items,
      courier: deliveryLabel,
      address: address.trim(),
      deliveryDate: customDate,
      deliverySlot: selectedSlot.label,
      paymentMethod: paymentMethodLabel,
      paidDirectly: false,
      subtotal,
      discountAmount: 0,
      shippingFee,
      totalAmount: grandTotal,
      actor: 'Pelanggan Web',
    });

    if (!sharedResult.ok) {
      window.alert(sharedResult.error || 'Stok produk tidak mencukupi.');
      return;
    }

    const orderPayload = {
      ...sharedResult.order,
      orderCode: sharedResult.order.orderCode,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      slotLabel: selectedSlot.label,
      customDate,
      deliveryType,
      deliveryLabel:
        deliveryType === 'gojek' ? selectedService.name : 'Ambil Langsung di Studio AVELORA',
      zoneLabel: selectedZone.label,
      address: address.trim(),
      pinNote: pinNote.trim(),
      shippingFee,
      paymentMethod,
      paymentMethodLabel:
        paymentMethod === 'qris' ? 'QRIS Instan (Semua E-Wallet & m-Banking)' : 'Transfer Bank BCA',
      items,
      subtotal,
      grandTotal,
    };

    setConfirmedOrder(orderPayload);
    setSecondsLeft(900);
    onClearCart();
  };

  const handleCopyNominal = () => {
    if (!confirmedOrder) return;
    navigator.clipboard?.writeText(String(confirmedOrder.grandTotal));
    setCopiedNominal(true);
    setTimeout(() => setCopiedNominal(false), 1800);
  };

  if (confirmedOrder) {
    const waUrl = buildWhatsAppOrderUrl(confirmedOrder);
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const paymentSuccessHash = `#/payment-success?order=${encodeURIComponent(confirmedOrder.orderCode)}&total=${confirmedOrder.grandTotal}`;
    const paymentSuccessUrl = `${origin}/${paymentSuccessHash}`;
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(paymentSuccessUrl)}`;
    return (
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-avelora-charcoal/10 bg-white p-6 text-left shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-avelora-charcoal/10 pb-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-avelora-sage">
                  Order Terdaftar • {confirmedOrder.orderCode}
                </span>
                <h2 className="font-display text-3xl font-bold text-avelora-charcoal">
                  Selesaikan Pembayaran
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setConfirmedOrder(null)}
              className="rounded-full border border-avelora-charcoal/15 px-4 py-2 text-xs font-bold text-avelora-charcoal hover:border-avelora-sage"
            >
              Buat Pesanan Baru
            </button>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-avelora-charcoal/10 bg-avelora-cream/70 p-5 text-center md:col-span-6">
              {confirmedOrder.paymentMethod === 'qris' ? (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-avelora-sage shadow-sm">
                    <QrCode className="h-3.5 w-3.5" />
                    QRIS • {STUDIO_INFO.qris.merchantName}
                  </span>
                  <div className="my-4 flex flex-col items-center">
                    <img
                      src={qrImageUrl}
                      alt={`QRIS Pembayaran ${confirmedOrder.orderCode}`}
                      className="h-44 w-44 rounded-xl bg-white p-2 shadow-inner"
                    />
                  </div>
                  <p className="text-xs font-semibold text-avelora-charcoal">
                    Batas waktu scan:{' '}
                    <span className="text-rose-600">{formatTimer(secondsLeft)}</span>
                  </p>
                  <p className="mt-1 text-[11px] text-avelora-charcoal/60">
                    NMID: {STUDIO_INFO.qris.nmid} • {STUDIO_INFO.qris.city}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      markOrderPaidAndProcessing(confirmedOrder.orderCode);
                      window.location.hash = paymentSuccessHash;
                    }}
                    className="mt-3 rounded-full border border-[#1E3A8A]/30 bg-white px-4 py-2 text-[11px] font-bold text-[#1E3A8A] transition hover:bg-[#1E3A8A] hover:text-white"
                  >
                    Simulasi Pembayaran Berhasil (Demo)
                  </button>
                </>
              ) : (
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-2 text-avelora-sage">
                    <Building2 className="h-5 w-5" />
                    <span className="text-sm font-bold">Transfer Bank BCA</span>
                  </div>
                  <div className="rounded-xl bg-white p-4 text-xs shadow-sm">
                    <p className="text-avelora-charcoal/60">Nomor Rekening</p>
                    <p className="mt-0.5 text-lg font-bold tracking-wide text-avelora-charcoal">
                      604-882-9104
                    </p>
                    <p className="mt-1 text-avelora-charcoal/75">
                      a.n. <strong>AVELORA Florist &amp; Gift Studio</strong>
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between space-y-4 md:col-span-6">
              <div className="rounded-2xl border border-avelora-charcoal/10 bg-avelora-cream/40 p-4 text-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-avelora-sage">
                  Ringkasan Pembayaran
                </p>
                <div className="mt-2.5 flex items-baseline justify-between">
                  <span className="text-avelora-charcoal/75">Total Tagihan</span>
                  <span className="font-display text-3xl font-bold text-avelora-charcoal">
                    {formatIDR(confirmedOrder.grandTotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyNominal}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-avelora-sage hover:underline"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedNominal ? 'Nominal tersalin!' : 'Salin nominal tagihan'}
                </button>
              </div>

              <div className="rounded-2xl border border-avelora-charcoal/10 p-4 text-xs text-avelora-charcoal/80">
                <p>
                  <strong>Penerima:</strong> {confirmedOrder.customerName} (
                  {confirmedOrder.customerPhone})
                </p>
                <p className="mt-1">
                  <strong>Pengiriman:</strong> {confirmedOrder.deliveryLabel}
                </p>
                {confirmedOrder.deliveryType === 'gojek' && (
                  <p className="mt-1">
                    <strong>Alamat:</strong> {confirmedOrder.address}
                  </p>
                )}
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-avelora-sage py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-avelora-charcoal"
              >
                <MessageCircle className="h-4 w-4" />
                Kirim Bukti Bayar via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Cart Summary + Shipping Estimator & Maps */}
        <div className="space-y-6 lg:col-span-7">
          {/* Shopping Cart Box */}
          <div className="rounded-3xl border border-avelora-charcoal/10 bg-white p-5 text-left shadow-sm sm:p-6">
            <div className="flex items-center justify-between border-b border-avelora-charcoal/10 pb-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-avelora-sage" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-avelora-charcoal">
                    Ringkasan Keranjang Belanja
                  </h2>
                  <p className="text-xs text-avelora-charcoal/65">
                    {items.reduce((sum, i) => sum + i.quantity, 0)} buket siap diproses
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onGoToCatalog}
                  className="rounded-full border border-avelora-charcoal/15 px-3 py-1.5 text-xs font-bold text-avelora-charcoal hover:border-avelora-sage"
                >
                  + Katalog
                </button>
                <button
                  type="button"
                  onClick={onGoToBuilder}
                  className="rounded-full bg-avelora-sage/10 px-3 py-1.5 text-xs font-bold text-avelora-sage hover:bg-avelora-sage hover:text-white"
                >
                  + Rangkai Custom
                </button>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-avelora-charcoal/20 bg-avelora-cream/50 px-6 py-10 text-center">
                <Flower2 className="mx-auto h-9 w-9 text-avelora-rose" />
                <p className="font-display mt-2 text-2xl font-bold text-avelora-charcoal">
                  Keranjang Belanja Kosong
                </p>
                <p className="mt-1 text-xs text-avelora-charcoal/65">
                  Pilih buket dari Katalog Rak Display atau racik sendiri di halaman Rangkai Buket.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={onGoToCatalog}
                    className="rounded-full bg-avelora-sage px-5 py-2.5 text-xs font-bold text-white hover:bg-avelora-charcoal"
                  >
                    Buka Katalog Display
                  </button>
                  <button
                    type="button"
                    onClick={onGoToBuilder}
                    className="rounded-full border border-avelora-charcoal/15 bg-white px-5 py-2.5 text-xs font-bold text-avelora-charcoal hover:border-avelora-sage"
                  >
                    Rangkai Sendiri
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-avelora-charcoal/10 bg-avelora-cream/40 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <img
                          src={resolveBouquetImage(item)}
                          alt={item.title || item.name}
                          onError={onBouquetImageError}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div>
                          <h3 className="text-sm font-bold text-avelora-charcoal">
                            {item.title || item.name}
                          </h3>
                          {item.paper && (
                            <p className="mt-0.5 text-xs text-avelora-charcoal/70">
                              Kertas Korean Wrap: <strong>{item.paper.name}</strong>
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="rounded-lg p-1.5 text-avelora-charcoal/45 hover:bg-rose-50 hover:text-rose-600"
                        aria-label={`Hapus ${item.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {item.stems && item.stems.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.stems.map((st) => (
                          <span
                            key={`${item.id}-${st.id}`}
                            className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-avelora-charcoal/80"
                          >
                            {st.qty}x {st.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.greetingCard && (
                      <div className="mt-2 rounded-xl border border-avelora-rose/30 bg-white/80 p-2.5 text-[11px] text-avelora-charcoal/80">
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <MailOpen className="h-3 w-3 text-avelora-sage" />
                          Kartu Ucapan ({item.greetingCard.styleName}):
                        </span>{' '}
                        “{item.greetingCard.message}”
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between border-t border-avelora-charcoal/10 pt-2.5">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-avelora-charcoal/15 bg-white p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-avelora-cream"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-avelora-sage text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-display text-xl font-bold text-avelora-sage">
                        {formatIDR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* GoSend / Maps Estimator Box */}
          <div className="rounded-3xl border border-avelora-charcoal/10 bg-white p-5 text-left shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-avelora-sage">
                  Estimasi Ongkir &amp; Maps
                </p>
                <h2 className="font-display text-2xl font-bold text-avelora-charcoal">
                  Pengiriman GoSend / Ambil di Studio
                </h2>
              </div>
              <a
                href={getGoogleMapsStudioUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-avelora-sage/30 bg-avelora-sage/10 px-3.5 py-1.5 text-xs font-bold text-avelora-sage hover:bg-avelora-sage hover:text-white"
              >
                <Navigation className="h-3.5 w-3.5" />
                Maps Studio
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setDeliveryType('gojek')}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-3 text-center text-xs font-bold transition sm:flex-row sm:gap-2 ${
                  deliveryType === 'gojek'
                    ? 'border-avelora-sage bg-avelora-sage text-white shadow-sm'
                    : 'border-avelora-charcoal/15 bg-avelora-cream/50 text-avelora-charcoal'
                }`}
              >
                <Bike className="h-4 w-4 shrink-0" />
                <span>Dalam Kota (Instan)</span>
              </button>
              <button
                type="button"
                onClick={() => setDeliveryType('expedition')}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-3 text-center text-xs font-bold transition sm:flex-row sm:gap-2 ${
                  deliveryType === 'expedition'
                    ? 'border-avelora-sage bg-avelora-sage text-white shadow-sm'
                    : 'border-avelora-charcoal/15 bg-avelora-cream/50 text-avelora-charcoal'
                }`}
              >
                <Navigation className="h-4 w-4 shrink-0" />
                <span>Luar Kota (Ekspedisi)</span>
              </button>
              <button
                type="button"
                onClick={() => setDeliveryType('pickup')}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-3 text-center text-xs font-bold transition sm:flex-row sm:gap-2 ${
                  deliveryType === 'pickup'
                    ? 'border-avelora-sage bg-avelora-sage text-white shadow-sm'
                    : 'border-avelora-charcoal/15 bg-avelora-cream/50 text-avelora-charcoal'
                }`}
              >
                <Store className="h-4 w-4 shrink-0" />
                <span>Ambil di Studio (Gratis)</span>
              </button>
            </div>

            {deliveryType === 'gojek' && (
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex flex-wrap items-end gap-2.5">
                  <div className="flex-1">
                    <label className="mb-1 block font-semibold text-avelora-charcoal/75">
                      Estimasi Jarak Pengiriman (km):
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={distanceKm}
                      onChange={(e) => setDistanceKm(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm font-medium outline-none focus:border-avelora-sage"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof navigator !== 'undefined' && navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition(
                          () => {
                            setDistanceKm(3);
                            if (!address) setAddress('Lokasi terdeteksi via GPS perangkat');
                          },
                          () => {
                            setDistanceKm(4);
                          }
                        );
                      } else {
                        setDistanceKm(3);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-avelora-sage/40 bg-avelora-sage/10 px-3.5 py-2.5 text-xs font-bold text-avelora-sage hover:bg-avelora-sage hover:text-white"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Gunakan Lokasi Saat Ini
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-3">
                  {LOCAL_COURIERS.map((service) => {
                    const active = service.id === gojekServiceId;
                    const fee =
                      service.baseFee + Math.max(0, Number(distanceKm || 0) - 2) * service.perKm;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setGojekServiceId(service.id)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          active
                            ? 'border-avelora-sage bg-avelora-sage/10 ring-1 ring-avelora-sage'
                            : 'border-avelora-charcoal/10 bg-avelora-cream/40 hover:border-avelora-sage/40'
                        }`}
                      >
                        <p className="font-bold text-avelora-charcoal">{service.name}</p>
                        <p className="mt-0.5 text-[11px] text-avelora-charcoal/65">{service.eta}</p>
                        <p className="mt-2 font-bold text-avelora-sage">{formatIDR(fee)}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {deliveryType === 'expedition' && (
              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-semibold text-avelora-charcoal/75">
                    Provinsi / Kota Tujuan:
                  </label>
                  <input
                    type="text"
                    value={destinationCity}
                    onChange={(e) => setDestinationCity(e.target.value)}
                    placeholder="Contoh: Surabaya, Jawa Timur"
                    className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2.5 text-sm font-medium outline-none focus:border-avelora-sage"
                  />
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {EXPEDITION_COURIERS.map((exp) => {
                    const active = exp.id === expeditionId;
                    return (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => setExpeditionId(exp.id)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          active
                            ? 'border-avelora-sage bg-avelora-sage/10 ring-1 ring-avelora-sage'
                            : 'border-avelora-charcoal/10 bg-avelora-cream/40 hover:border-avelora-sage/40'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-avelora-charcoal">{exp.name}</p>
                          <span className="font-bold text-avelora-sage">{formatIDR(exp.fee)}</span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-avelora-charcoal/65">{exp.eta}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
                  Dikemas aman dengan kardus double-wall &amp; bubble wrap. Jika pesanan berisi bunga
                  segar, otomatis disesuaikan ke bunga Artificial Premium agar tetap awet selama
                  pengiriman luar kota.
                </div>
              </div>
            )}

            {deliveryType === 'pickup' && (
              <div className="mt-4 rounded-2xl border border-avelora-charcoal/10 bg-avelora-cream/50 p-3.5 text-xs text-avelora-charcoal/80">
                <p className="font-bold text-avelora-charcoal">
                  Ambil Langsung di Studio AVELORA (Gratis Rp 0)
                </p>
                <p className="mt-1">{STUDIO_INFO.address}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sticky Column: Customer Checkout & Instant QRIS */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmitOrder}
            className="sticky top-24 space-y-4 rounded-3xl border border-avelora-charcoal/10 bg-white p-5 text-left shadow-lg sm:p-6"
          >
            <div className="border-b border-avelora-charcoal/10 pb-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-avelora-sage">
                Detail Pemesan &amp; Penerima
              </p>
              <h2 className="font-display text-2xl font-bold text-avelora-charcoal">
                Form Pengiriman &amp; Pembayaran
              </h2>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">Nama Pemesan</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">No. WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold">Slot Jadwal Open Order</label>
                <select
                  value={selectedSlotId}
                  onChange={(e) => onSelectSlot(e.target.value)}
                  className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3 py-2 text-sm outline-none focus:border-avelora-sage"
                >
                  {OPEN_ORDER_SLOTS.map((slot) => (
                    <option key={slot.id} value={slot.id}>
                      {slot.label} ({slot.timeWindow})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block font-semibold">Tanggal Pengiriman / Ambil</label>
                <input
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block font-semibold">Isi Kartu Ucapan (Gratis)</label>
                <textarea
                  rows={2}
                  value={greetingCardNote}
                  onChange={(e) => setGreetingCardNote(e.target.value)}
                  placeholder="Tulis pesan manis untuk penerima (opsional)..."
                  className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                />
              </div>

              {deliveryType === 'gojek' && (
                <>
                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <label className="font-semibold">Alamat Lengkap Tujuan</label>
                      {address.trim() && (
                        <a
                          href={getGoogleMapsRouteUrl(address)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-avelora-sage hover:underline"
                        >
                          <MapPin className="h-3 w-3" />
                          Cek Rute Maps
                        </a>
                      )}
                    </div>
                    <textarea
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Nama jalan, nomor rumah, gedung, atau patokan..."
                      className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Catatan / Link Maps (Opsional)</label>
                    <input
                      type="text"
                      value={pinNote}
                      onChange={(e) => setPinNote(e.target.value)}
                      placeholder="Contoh: Titip ke resepsionis lobby"
                      className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3 py-2 text-sm outline-none focus:border-avelora-sage focus:bg-white"
                    />
                  </div>
                </>
              )}

              <div>
                <p className="mb-1.5 font-semibold">Metode Pembayaran</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qris')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                      paymentMethod === 'qris'
                        ? 'border-avelora-sage bg-avelora-sage text-white'
                        : 'border-avelora-charcoal/15 bg-avelora-cream/50 text-avelora-charcoal'
                    }`}
                  >
                    <QrCode className="h-4 w-4" />
                    QRIS Instan
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition ${
                      paymentMethod === 'transfer'
                        ? 'border-avelora-sage bg-avelora-sage text-white'
                        : 'border-avelora-charcoal/15 bg-avelora-cream/50 text-avelora-charcoal'
                    }`}
                  >
                    <Building2 className="h-4 w-4" />
                    Transfer BCA
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-avelora-charcoal/10 pt-3 text-xs">
              <div className="flex justify-between text-avelora-charcoal/70">
                <span>Subtotal Buket</span>
                <span className="font-semibold text-avelora-charcoal">{formatIDR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-avelora-charcoal/70">
                <span>Ongkir ({deliveryType === 'gojek' ? selectedService.name : 'Studio Pick-up'})</span>
                <span className="font-semibold text-avelora-charcoal">{formatIDR(shippingFee)}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-avelora-charcoal/10 pt-2">
                <span className="text-sm font-bold text-avelora-charcoal">Total Pembayaran</span>
                <span className="font-display text-3xl font-bold text-avelora-sage">
                  {formatIDR(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={items.length === 0}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-avelora-sage py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-avelora-charcoal disabled:cursor-not-allowed disabled:opacity-40"
            >
              <QrCode className="h-4 w-4" />
              Buat Kode QRIS &amp; Checkout
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
