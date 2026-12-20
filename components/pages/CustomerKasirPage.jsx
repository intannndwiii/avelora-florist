'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  QrCode,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
} from 'lucide-react';
import { createSharedCustomerOrder } from '../../lib/aveloraStore';
import { OPEN_ORDER_SLOTS } from '../../lib/data/floristData';
import { onBouquetImageError, resolveBouquetImage } from '../../lib/bouquetImages';
import { formatIDR } from '../../lib/formatters';

const LOCAL_COURIERS = [
  { id: 'gosend-instant', name: 'GoSend Instant (1–2 Jam)', fee: 25000, eta: 'Estimasi 45–90 menit' },
  { id: 'gosend-sameday', name: 'GoSend Same-Day (6–8 Jam)', fee: 15000, eta: 'Tiba hari ini' },
  { id: 'gocar-instant', name: 'GoCar Instant (Buket Jumbo/Uang)', fee: 45000, eta: 'Aman ber-AC' },
  { id: 'pickup', name: 'Ambil Sendiri di Studio Sultan Agung', fee: 0, eta: 'Gratis ongkir' },
];

const OUT_OF_TOWN_COURIERS = [
  { id: 'paxel-nextday', name: 'Paxel / JNE YES (Next Day)', fee: 38000, eta: 'Estimasi 1 hari kerja (Wajib Packing Box)' },
  { id: 'jne-reguler', name: 'JNE / J&T Reguler (Luar Kota)', fee: 24000, eta: 'Estimasi 2–4 hari kerja (Non-Fresh Flower)' },
  { id: 'kargo-jumbo', name: 'JNE Trucking / Kargo (Buket Besar)', fee: 55000, eta: 'Estimasi 3–5 hari kerja (Box Kayu/Tebal)' },
];

const BOX_PACKING_FEE = 15000;

export default function CustomerKasirPage({
  items = [],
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
  const [whatsapp, setWhatsapp] = useState(currentUser?.phone || '');
  const [deliveryZone, setDeliveryZone] = useState('local'); // 'local' | 'out_of_town'
  const [destinationCity, setDestinationCity] = useState('');
  const [address, setAddress] = useState('');
  const [cardMessage, setCardMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [selectedCourierId, setSelectedCourierId] = useState(LOCAL_COURIERS[0].id);
  const [paymentMethod, setPaymentMethod] = useState('QRIS Instan');
  const [orderSuccess, setOrderSuccess] = useState(null);

  // Deteksi apakah ada bunga segar (fresh flower) di keranjang
  const hasFreshFlower = items.some((item) => {
    const text = `${item.title || ''} ${item.name || ''} ${item.category || ''}`.toLowerCase();
    return text.includes('fresh') || text.includes('segar') || text.includes('mawar');
  });

  const activeCourierList = deliveryZone === 'local' ? LOCAL_COURIERS : OUT_OF_TOWN_COURIERS;
  const selectedCourier =
    activeCourierList.find((c) => c.id === selectedCourierId) || activeCourierList[0];
  const selectedSlot =
    OPEN_ORDER_SLOTS.find((s) => s.id === selectedSlotId) || OPEN_ORDER_SLOTS[0];

  const handleZoneChange = (nextZone) => {
    setDeliveryZone(nextZone);
    if (nextZone === 'local') {
      setSelectedCourierId(LOCAL_COURIERS[0].id);
    } else {
      setSelectedCourierId(OUT_OF_TOWN_COURIERS[0].id);
    }
  };

  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      (Number(item?.unitPrice ?? item?.price ?? 0) || 0) *
        (Number(item?.quantity ?? item?.qty ?? 0) || 0),
    0
  );
  const shippingFee = items.length > 0 ? selectedCourier.fee : 0;
  const packingFee = items.length > 0 && deliveryZone === 'out_of_town' ? BOX_PACKING_FEE : 0;
  const grandTotal = subtotal + shippingFee + packingFee;

  const isBlockedByFreshFlower = deliveryZone === 'out_of_town' && hasFreshFlower;

  const isFormValid =
    items.length > 0 &&
    !isBlockedByFreshFlower &&
    customerName.trim() !== '' &&
    whatsapp.trim() !== '' &&
    (deliveryZone === 'local' || destinationCity.trim() !== '') &&
    (selectedCourier.id === 'pickup' || address.trim() !== '');

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const orderCode = `AVL-${Date.now().toString().slice(-6)}`;
    const fullAddress =
      selectedCourier.id === 'pickup'
        ? 'Ambil di Studio Sultan Agung, Semarang'
        : deliveryZone === 'out_of_town'
          ? `[${destinationCity.trim()}] ${address.trim()}`
          : address.trim();

    createSharedCustomerOrder({
      customerName: customerName.trim(),
      customerEmail: currentUser?.email || '',
      whatsapp: whatsapp.trim(),
      cartItems: items,
      courier: selectedCourier.name,
      address: fullAddress,
      cardMessage: cardMessage.trim(),
      deliveryDate,
      deliverySlot:
        deliveryZone === 'local'
          ? selectedSlot?.label || selectedSlot?.time || 'Sesuai Jadwal'
          : 'Jadwal Kirim Ekspedisi',
      paymentMethod,
      paidDirectly: true,
      subtotal,
      discountAmount: 0,
      shippingFee: shippingFee + packingFee,
      totalAmount: grandTotal,
      actor: customerName.trim(),
    });

    setOrderSuccess({
      orderCode,
      customerName: customerName.trim(),
      courier: selectedCourier.name,
      deliveryZone,
      destinationCity: destinationCity.trim(),
      deliveryDate,
      deliverySlot: selectedSlot?.label || selectedSlot?.time || 'Sesuai Jadwal',
      paymentMethod,
      totalAmount: grandTotal,
    });

    onClearCart?.();
  };

  if (orderSuccess) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1E3A8A]">
            Kode Pesanan: {orderSuccess.orderCode}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-[#0F172A]">
            Pesanan Berhasil Dibuat!
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Terima kasih <strong>{orderSuccess.customerName}</strong>! Pembayaran via{' '}
            <strong>{orderSuccess.paymentMethod}</strong> sebesar{' '}
            <strong>{formatIDR(orderSuccess.totalAmount)}</strong> telah dikonfirmasi. Florist kami
            segera merangkai buket Anda.
          </p>

          <div className="mt-5 space-y-1.5 rounded-2xl bg-slate-50 p-4 text-left text-xs text-slate-700">
            <p>
              <strong>Kurir:</strong> {orderSuccess.courier}
            </p>
            {orderSuccess.deliveryZone === 'out_of_town' && (
              <p>
                <strong>Kota Tujuan:</strong> {orderSuccess.destinationCity} (Termasuk Packing Box Aman)
              </p>
            )}
            <p>
              <strong>Tanggal Kirim:</strong> {orderSuccess.deliveryDate}{' '}
              {orderSuccess.deliveryZone === 'local' ? `(${orderSuccess.deliverySlot})` : ''}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                window.location.hash = '#/pesanan';
              }}
              className="rounded-full bg-[#1E3A8A] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#0F172A]"
            >
              Lacak Pesanan Saya
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderSuccess(null);
                onGoToCatalog?.();
              }}
              className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-xs font-bold text-[#1E3A8A] hover:bg-slate-50"
            >
              Belanja Lagi
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#1E3A8A]">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Keranjang Belanja Masih Kosong
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Pilih buket signature dari katalog kami atau rangkai buket custom sesuai keinginanmu
            terlebih dahulu.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onGoToCatalog}
              className="rounded-full bg-[#1E3A8A] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0F172A]"
            >
              Lihat Katalog Buket
            </button>
            <button
              type="button"
              onClick={onGoToBuilder}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-xs font-bold text-[#1E3A8A] hover:bg-slate-50"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Rangkai Custom
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto mb-14 max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* KOLOM KIRI (7 Kolom): Data Penerima & Pengiriman */}
        <div className="space-y-5 lg:col-span-7">
          {/* 1. Data Pemesan & Alamat */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#0F172A]">
              <MapPin className="h-5 w-5 text-[#1E3A8A]" />
              1. Data Pemesan &amp; Alamat Tujuan
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Nama Pemesan / Penerima *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Clara Wijaya"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
            </div>

            {deliveryZone === 'out_of_town' && (
              <div className="mt-4">
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Kota / Kabupaten &amp; Provinsi Tujuan *
                </label>
                <input
                  type="text"
                  required
                  value={destinationCity}
                  onChange={(e) => setDestinationCity(e.target.value)}
                  placeholder="Contoh: Kota Solo, Jawa Tengah"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
            )}

            {selectedCourier.id !== 'pickup' && (
              <div className="mt-4">
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Alamat Lengkap Pengiriman (Patokan / Kode Pos) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Masukkan nama jalan, nomor rumah/gedung, kecamatan, dan kode pos..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
            )}

            <div className="mt-4">
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Isi Kartu Ucapan (Gratis)
              </label>
              <textarea
                rows={2}
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                placeholder="Tulis ucapan manis untuk penerima buket (opsional)..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
              />
            </div>
          </div>

          {/* 2. Pilihan Area & Layanan Kurir */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#0F172A]">
              <Truck className="h-5 w-5 text-[#1E3A8A]" />
              2. Area Tujuan &amp; Layanan Pengiriman
            </h2>

            {/* Toggle Jabodetabek vs Luar Kota */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
              <button
                type="button"
                onClick={() => handleZoneChange('local')}
                className={`rounded-xl py-2.5 text-xs font-bold transition ${
                  deliveryZone === 'local'
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Dalam Kota (Semarang)
              </button>
              <button
                type="button"
                onClick={() => handleZoneChange('out_of_town')}
                className={`rounded-xl py-2.5 text-xs font-bold transition ${
                  deliveryZone === 'out_of_town'
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Luar Kota (Seluruh Indonesia)
              </button>
            </div>

            {/* Peringatan Otomatis Jika Ada Fresh Flower ke Luar Kota */}
            {isBlockedByFreshFlower && (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <p className="font-bold">Buket Bunga Segar Tidak Bisa Dikirim ke Luar Kota</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed">
                    Untuk menjaga kesegaran bunga, pengiriman luar kota hanya tersedia untuk{' '}
                    <strong>Buket Artificial, Uang, Snack, Boneka, atau Kopi</strong>. Silakan
                    pilih tujuan Semarang atau ganti produk buket Anda.
                  </p>
                </div>
              </div>
            )}

            {/* Info Packing Kardus untuk Luar Kota */}
            {deliveryZone === 'out_of_town' && !isBlockedByFreshFlower && (
              <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/70 p-3 text-xs text-[#1E3A8A]">
                <PackageCheck className="h-4 w-4 shrink-0" />
                <span>
                  Otomatis termasuk <strong>Packing Kardus Tebal &amp; Bubble Wrap</strong> (
                  {formatIDR(BOX_PACKING_FEE)}) agar kertas buket tidak penyok selama perjalanan.
                </span>
              </div>
            )}

            {/* Tanggal & Slot Jam */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  {deliveryZone === 'local' ? 'Tanggal Pengiriman' : 'Tanggal Dikirim dari Studio'}
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                />
              </div>

              {deliveryZone === 'local' && (
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Slot Jam Pengiriman
                  </label>
                  <select
                    value={selectedSlotId}
                    onChange={(e) => onSelectSlot?.(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                  >
                    {OPEN_ORDER_SLOTS.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.label || slot.time || slot.id}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Daftar Kurir sesuai Zona */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeCourierList.map((courier) => {
                const active = courier.id === selectedCourierId;
                return (
                  <button
                    key={courier.id}
                    type="button"
                    onClick={() => setSelectedCourierId(courier.id)}
                    className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-[#1E3A8A] bg-blue-50/60 ring-1 ring-[#1E3A8A]'
                        : 'border-slate-200 bg-white hover:border-[#1E3A8A]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F172A]">{courier.name}</span>
                      <span className="shrink-0 text-xs font-extrabold text-[#1E3A8A]">
                        {courier.fee === 0 ? 'Gratis' : formatIDR(courier.fee)}
                      </span>
                    </div>
                    <span className="mt-1 text-[11px] text-slate-500">{courier.eta}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* KOLOM KANAN (5 Kolom): Ringkasan Keranjang & Pembayaran QRIS */}
        <div className="lg:col-span-5">
          <div className="sticky top-20 space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Ringkasan Pesanan ({items.reduce((s, i) => s + Number(i.quantity || i.qty || 1), 0)})
              </h2>
              <button
                type="button"
                onClick={onGoToCatalog}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#1E3A8A] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Tambah Item
              </button>
            </div>

            {/* Daftar Item di Keranjang */}
            <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => {
                const qty = Number(item.quantity ?? item.qty ?? 1);
                const price = Number(item.unitPrice ?? item.price ?? 0);
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-2.5"
                  >
                    <img
                      src={resolveBouquetImage(item)}
                      alt={item.title || item.name}
                      onError={onBouquetImageError}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#0F172A]">
                        {item.title || item.name}
                      </p>
                      <p className="text-[11px] font-semibold text-[#1E3A8A]">
                        {formatIDR(price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty?.(item.id, qty - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1E3A8A]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty?.(item.id, qty + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1E3A8A]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem?.(item.id)}
                        className="ml-1 text-rose-500 hover:text-rose-700"
                        aria-label="Hapus item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rincian Biaya */}
            <div className="space-y-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal Produk</span>
                <span className="font-semibold">{formatIDR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Ongkir ({selectedCourier.name})</span>
                <span className="font-semibold">
                  {shippingFee === 0 ? 'Gratis' : formatIDR(shippingFee)}
                </span>
              </div>
              {packingFee > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Packing Kardus Tebal &amp; Bubble Wrap</span>
                  <span className="font-semibold">{formatIDR(packingFee)}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-slate-100 pt-2">
                <span className="text-sm font-bold text-[#0F172A]">Total Pembayaran</span>
                <span className="font-display text-2xl font-extrabold text-[#1E3A8A]">
                  {formatIDR(grandTotal)}
                </span>
              </div>
            </div>

            {/* Pilihan Pembayaran QRIS / Transfer */}
            <div className="space-y-3 border-t border-slate-100 pt-3 text-xs">
              <p className="font-bold text-[#0F172A]">Metode Pembayaran</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('QRIS Instan')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 font-bold transition ${
                    paymentMethod === 'QRIS Instan'
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-slate-200 bg-slate-50 text-[#1E3A8A]'
                  }`}
                >
                  <QrCode className="h-4 w-4" />
                  QRIS Instan
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Transfer Bank / VA')}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 font-bold transition ${
                    paymentMethod === 'Transfer Bank / VA'
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-slate-200 bg-slate-50 text-[#1E3A8A]'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  Transfer VA
                </button>
              </div>

              {paymentMethod === 'QRIS Instan' && (
                <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
                    <QrCode className="h-10 w-10 text-[#1E3A8A]" />
                  </div>
                  <div className="text-[11px] leading-relaxed text-slate-600">
                    <p className="font-bold text-[#1E3A8A]">QRIS AVELORA FLORIST</p>
                    <p>Mendukung GoPay, OVO, DANA, ShopeePay, dan semua M-Banking.</p>
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={!isFormValid}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0F172A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Bayar Sekarang • {formatIDR(grandTotal)}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}