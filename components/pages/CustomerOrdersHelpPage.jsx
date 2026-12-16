'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  MapPin,
  MessageSquareHeart,
  ReceiptText,
  Send,
  Star,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import { ACTIVE_ORDER_STEPS, RETURN_REASONS } from '../admin/data/adminMockData';
import { OrderStatusBadge, ReturnStatusBadge } from '../admin/components/StatusBadge';
import MinimarketReceiptModal from '../checkout/MinimarketReceiptModal';
import {
  STORE_STORAGE_KEY,
  STORE_UPDATED_EVENT,
  createSharedReturnRequest,
  loadAveloraStore,
  submitSharedCustomerReview,
} from '../../lib/aveloraStore';
import { onBouquetImageError, resolveBouquetImage } from '../../lib/bouquetImages';
import { formatIDR } from '../../lib/formatters';

export default function CustomerOrdersHelpPage({
  initialTab = 'tracking',
  currentUser,
  onShowToast,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [store, setStore] = useState({ orders: [], returns: [], storeSettings: {} });
  const [searchCode, setSearchCode] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [receiptOrder, setReceiptOrder] = useState(null);

  // Return / Complaint ("Butuh Bantuan?") state
  const [returnOrderId, setReturnOrderId] = useState('');
  const [returnReason, setReturnReason] = useState(RETURN_REASONS[0]);
  const [returnChronology, setReturnChronology] = useState('');
  const [returnPhoto, setReturnPhoto] = useState('');
  const [returnSuccess, setReturnSuccess] = useState('');

  // Review Modal state
  const [reviewOrder, setReviewOrder] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewPhoto, setReviewPhoto] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setStore(loadAveloraStore());

    const sync = (event) => {
      if (event.type === 'storage' && event.key !== STORE_STORAGE_KEY) return;
      setStore(loadAveloraStore());
    };
    window.addEventListener('storage', sync);
    window.addEventListener(STORE_UPDATED_EVENT, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(STORE_UPDATED_EVENT, sync);
    };
  }, []);

  const allOrders = store.orders || [];
  const allReturns = store.returns || [];

  const role = String(currentUser?.role || '').toLowerCase();
  const isStaff = role === 'admin' || role === 'kasir' || role === 'staff';
  const userEmail = String(currentUser?.email || '').trim().toLowerCase();
  const userName = String(currentUser?.name || '').trim().toLowerCase();

  // Filter pesanan berdasarkan hak akses & privasi akun
  const accessibleOrders = allOrders.filter((ord) => {
    if (isStaff) return true;
    if (currentUser) {
      const ordEmail = String(ord.customerEmail || '').trim().toLowerCase();
      const ordName = String(ord.customerName || '').trim().toLowerCase();
      if (userEmail && ordEmail) return ordEmail === userEmail;
      return userName !== '' && ordName === userName;
    }
    // Jika belum login (tamu), hanya tampil jika mencari kode pesanan yang persis
    const q = searchCode.trim().toLowerCase();
    return q.length >= 6 && ord.orderCode.toLowerCase() === q;
  });

  const filteredOrders = accessibleOrders.filter((ord) => {
    const q = searchCode.trim().toLowerCase();
    if (!q) return true;
    return (
      ord.orderCode.toLowerCase().includes(q) ||
      ord.customerName.toLowerCase().includes(q) ||
      ord.bouquetType.toLowerCase().includes(q)
    );
  });

  // Filter tiket bantuan hanya milik user yang sedang login
  const userReturns = allReturns.filter((ret) => {
    if (isStaff) return true;
    if (!currentUser) return false;
    const retName = String(ret.customerName || '').trim().toLowerCase();
    return userName !== '' && retName === userName;
  });

  const activeOrder =
    filteredOrders.find((o) => o.id === selectedOrderId) || filteredOrders[0] || null;

  const handlePhotoUpload = (event, setter) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setter(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitReturn = (event) => {
    event.preventDefault();
    const targetOrder = accessibleOrders.find((o) => o.id === (returnOrderId || activeOrder?.id));
    if (!targetOrder) return;

    const created = createSharedReturnRequest({
      orderId: targetOrder.id,
      orderCode: targetOrder.orderCode,
      customerName: currentUser?.name || targetOrder.customerName,
      whatsapp: currentUser?.whatsapp || targetOrder.whatsapp,
      productName: targetOrder.bouquetType,
      reason: returnReason,
      chronology: returnChronology,
      photoDataUrl: returnPhoto,
    });

    setReturnChronology('');
    setReturnPhoto('');
    setReturnSuccess(
      `Pengajuan ${created.returnCode} untuk ${targetOrder.orderCode} berhasil dikirim! Tim Admin akan meninjau bukti foto Anda.`
    );
    onShowToast?.(`Tiket bantuan ${created.returnCode} berhasil dikirim`);
  };

  const handleSubmitReview = (event) => {
    event.preventDefault();
    if (!reviewOrder) return;
    setReviewError('');
    const result = submitSharedCustomerReview({
      orderId: reviewOrder.id,
      orderCode: reviewOrder.orderCode,
      customerName: currentUser?.name || reviewOrder.customerName,
      productName: reviewOrder.bouquetType,
      rating: reviewRating,
      comment: reviewComment,
      photoDataUrl: reviewPhoto,
    });

    if (!result.ok) {
      setReviewError(result.error);
      return;
    }

    setReviewOrder(null);
    setReviewComment('');
    setReviewPhoto('');
    onShowToast?.('Terima kasih! Ulasan Anda sudah tampil di halaman testimoni.');
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Tab Switcher Ringkas (Tanpa Judul Dobel dengan BackToStudioBar) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-white px-5 py-3.5 shadow-xs">
        <p className="text-xs font-semibold text-slate-600">
          Pilih menu layanan untuk pesanan Anda:
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('tracking')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
              activeTab === 'tracking'
                ? 'bg-[#1E3A8A] text-white shadow-xs'
                : 'border border-slate-200 bg-slate-50 text-[#1E3A8A] hover:bg-blue-50'
            }`}
          >
            <Truck className="h-4 w-4" />
            Lacak &amp; Struk
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('help')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
              activeTab === 'help'
                ? 'bg-[#1E3A8A] text-white shadow-xs'
                : 'border border-slate-200 bg-slate-50 text-[#1E3A8A] hover:bg-blue-50'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            Butuh Bantuan? ({userReturns.length})
          </button>
        </div>
      </div>

      {activeTab === 'tracking' ? (
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Order List */}
          <div className="space-y-3 lg:col-span-5">
            <input
              type="text"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder={
                currentUser
                  ? 'Cari kode pesanan (mis. AVL-067867) atau produk...'
                  : 'Masukkan kode pesanan lengkap (mis. AVL-067867)...'
              }
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A]"
            />

            {!currentUser && (
              <div className="flex items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50/70 px-3.5 py-2.5 text-[11px] text-[#1E3A8A]">
                <Lock className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Ketik <strong>kode pesanan persis</strong> di atas, atau{' '}
                  <button
                    type="button"
                    onClick={() => {
                      window.location.hash = '#/login';
                    }}
                    className="font-extrabold underline"
                  >
                    masuk ke akun
                  </button>{' '}
                  untuk melihat semua riwayat pesanan Anda.
                </span>
              </div>
            )}

            <div className="max-h-[600px] space-y-2.5 overflow-y-auto pr-1">
              {filteredOrders.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
                  {currentUser
                    ? 'Belum ada pesanan pada akun Anda.'
                    : 'Masukkan kode pesanan Anda pada kolom pencarian di atas.'}
                </div>
              ) : (
                filteredOrders.map((ord) => {
                  const isSelected = activeOrder?.id === ord.id;
                  return (
                    <button
                      key={ord.id}
                      type="button"
                      onClick={() => setSelectedOrderId(ord.id)}
                      className={`flex w-full items-start gap-3 rounded-3xl border p-3.5 text-left transition ${
                        isSelected
                          ? 'border-[#1E3A8A] bg-blue-50/70 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-blue-300'
                      }`}
                    >
                      <img
                        src={resolveBouquetImage({
                          image: ord.image,
                          category: ord.category,
                          name: ord.bouquetType,
                        })}
                        alt={ord.bouquetType}
                        onError={onBouquetImageError}
                        className="h-14 w-14 shrink-0 rounded-2xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#1E3A8A]">
                            {ord.orderCode}
                          </span>
                          <span className="text-[11px] font-extrabold text-[#0F172A]">
                            {formatIDR(ord.totalAmount)}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-bold text-[#0F172A]">
                          {ord.bouquetType}
                        </p>
                        <p className="text-[11px] text-slate-500">{ord.customerName}</p>
                        <div className="mt-2">
                          <OrderStatusBadge status={ord.status} />
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: Live Order Tracking & Actions */}
          <div className="lg:col-span-7">
            {activeOrder ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-extrabold text-[#1E3A8A]">
                      {activeOrder.orderCode} • {activeOrder.receiptNo}
                    </span>
                    <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                      {activeOrder.bouquetType}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {activeOrder.createdAt} • {activeOrder.courier}{' '}
                      {activeOrder.trackingCode && `(${activeOrder.trackingCode})`}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setReceiptOrder(activeOrder)}
                      className="inline-flex items-center gap-1.5 rounded-2xl bg-[#1E3A8A] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#0F172A]"
                    >
                      <ReceiptText className="h-3.5 w-3.5" />
                      Struk Digital
                    </button>
                    {activeOrder.status === 'Pesanan Selesai' && !activeOrder.reviewed && (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewOrder(activeOrder);
                          setReviewRating(5);
                          setReviewError('');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-2xl bg-[#2563EB] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#1E3A8A]"
                      >
                        <Star className="h-3.5 w-3.5" />
                        Beri Ulasan
                      </button>
                    )}
                  </div>
                </div>

                {/* Manual Courier Location Banner */}
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <div>
                    <p className="font-extrabold text-[#1E3A8A]">
                      Lokasi / Posisi Terkini (Update Petugas Studio)
                    </p>
                    <p className="mt-0.5 font-medium text-[#0F172A]">
                      {activeOrder.courierLocation || 'Menunggu update petugas'}
                    </p>
                  </div>
                </div>

                {/* Step Progress Tracker */}
                <div className="mt-5">
                  <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Progres Pengiriman ({ACTIVE_ORDER_STEPS.length} Tahap)
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {ACTIVE_ORDER_STEPS.map((step, idx) => {
                      const currentIdx = ACTIVE_ORDER_STEPS.indexOf(activeOrder.status);
                      const isDone = currentIdx >= idx && activeOrder.status !== 'Dibatalkan';
                      const isCurrent = activeOrder.status === step;
                      return (
                        <div
                          key={step}
                          className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-[11px] font-bold ${
                            isCurrent
                              ? 'border-[#2563EB] bg-blue-50 text-[#1E3A8A] ring-2 ring-blue-200'
                              : isDone
                                ? 'border-blue-100 bg-slate-50 text-[#1E3A8A]'
                                : 'border-slate-200 bg-slate-50/60 text-slate-400'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                              isCurrent
                                ? 'bg-[#2563EB] text-white'
                                : isDone
                                  ? 'bg-[#1E3A8A] text-white'
                                  : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            {isDone ? <CheckCircle2 className="h-3 w-3" /> : idx + 1}
                          </span>
                          <span className="truncate">{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Timestamped Status History */}
                <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                  <p className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A]">
                    <Clock className="h-4 w-4 text-[#2563EB]" />
                    Riwayat Waktu Status
                  </p>
                  <div className="space-y-2 text-xs">
                    {(activeOrder.statusHistory || []).map((h, i) => (
                      <div key={`${h.status}-${i}`} className="flex justify-between gap-2">
                        <div>
                          <strong className="text-[#1E3A8A]">{h.status}</strong> —{' '}
                          <span className="text-slate-600">{h.note}</span>
                        </div>
                        <span className="shrink-0 text-[10px] font-semibold text-slate-400">
                          {h.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
                Pilih atau cari kode pesanan Anda untuk melihat detail status pengiriman.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Tab 2: Butuh Bantuan? (Komplain & Retur) */
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitReturn}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6 text-xs"
          >
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                Ajukan Komplain atau Retur
              </h2>
              <p className="mt-0.5 text-slate-500">
                Lampirkan foto kondisi buket agar tim AVELORA segera memproses penggantian/refund.
              </p>
            </div>

            {returnSuccess && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-700">
                {returnSuccess}
              </div>
            )}

            <div>
              <label className="mb-1 block font-bold text-slate-700">Pilih Pesanan Bermasalah</label>
              <select
                value={returnOrderId || activeOrder?.id || ''}
                onChange={(e) => setReturnOrderId(e.target.value)}
                disabled={accessibleOrders.length === 0}
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-bold"
              >
                {accessibleOrders.length === 0 ? (
                  <option value="">Belum ada pesanan terdaftar</option>
                ) : (
                  accessibleOrders.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.orderCode} — {o.bouquetType} ({o.customerName})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-bold text-slate-700">Alasan Pengajuan</label>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-bold"
              >
                {RETURN_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-bold text-slate-700">Kronologi Kejadian</label>
              <textarea
                rows={3}
                required
                value={returnChronology}
                onChange={(e) => setReturnChronology(e.target.value)}
                placeholder="Ceritakan kondisi buket saat diterima..."
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 outline-none focus:border-[#1E3A8A] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block font-bold text-slate-700">
                Unggah Foto Bukti Kerusakan
              </label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-4 py-4 font-bold text-[#1E3A8A] hover:bg-blue-50">
                <Upload className="h-4 w-4" />
                <span>{returnPhoto ? 'Ganti Foto Bukti' : 'Pilih Foto dari Perangkat'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhotoUpload(e, setReturnPhoto)}
                  className="hidden"
                />
              </label>
              {returnPhoto && (
                <img
                  src={returnPhoto}
                  alt="Preview bukti"
                  className="mt-2 h-28 w-28 rounded-2xl border border-blue-200 object-cover"
                />
              )}
            </div>

            <button
              type="submit"
              disabled={accessibleOrders.length === 0}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1E3A8A] px-5 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0F172A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              Kirim Pengajuan Bantuan
            </button>
          </form>

          {/* Right: Return Tracker */}
          <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6">
            <h3 className="font-display text-xl font-extrabold text-[#0F172A]">
              Status Pengajuan Retur &amp; Komplain
            </h3>
            <div className="space-y-3">
              {userReturns.length === 0 ? (
                <p className="rounded-2xl bg-slate-50 p-6 text-center text-xs text-slate-500">
                  Belum ada pengajuan bantuan pada akun ini.
                </p>
              ) : (
                userReturns.map((ret) => (
                  <div
                    key={ret.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-extrabold text-[#2563EB]">{ret.returnCode}</span> •{' '}
                        <span className="font-bold text-[#1E3A8A]">{ret.orderCode}</span>
                        <p className="mt-0.5 font-bold text-[#0F172A]">{ret.reason}</p>
                      </div>
                      <ReturnStatusBadge status={ret.status} />
                    </div>
                    <p className="mt-1.5 text-slate-600">{ret.chronology}</p>
                    {ret.decisionNote && (
                      <div className="mt-2 rounded-xl border border-blue-100 bg-white p-2.5 text-[11px] text-[#1E3A8A]">
                        <strong>Catatan Admin ({ret.resolutionType}):</strong> {ret.decisionNote}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Review Modal (Only for Pesanan Selesai) */}
      {reviewOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-xs"
          onClick={() => setReviewOrder(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <MessageSquareHeart className="h-5 w-5 text-[#2563EB]" />
                <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                  Ulas Pesanan {reviewOrder.orderCode}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReviewOrder(null)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="mt-4 space-y-4 text-xs">
              {reviewError && (
                <p className="rounded-xl bg-rose-50 p-2.5 font-bold text-rose-700">
                  {reviewError}
                </p>
              )}

              <div>
                <label className="mb-1.5 block font-bold text-slate-700">Rating Kepuasan</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="rounded-xl p-1.5 transition hover:scale-110"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= reviewRating
                            ? 'fill-[#FACC15] text-[#FACC15]'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-700">Testimoni Anda</label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Bagaimana kesan rangkaian buket AVELORA?"
                  className="w-full rounded-2xl border border-slate-300 p-3 outline-none focus:border-[#1E3A8A]"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-700">
                  Foto Buket (Opsional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhotoUpload(e, setReviewPhoto)}
                  className="text-[11px]"
                />
                {reviewPhoto && (
                  <img
                    src={reviewPhoto}
                    alt="Preview ulasan"
                    className="mt-2 h-20 w-20 rounded-xl object-cover"
                  />
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#1E3A8A] py-3 text-xs font-extrabold text-white transition hover:bg-[#0F172A]"
              >
                Kirim Ulasan Pelanggan
              </button>
            </form>
          </div>
        </div>
      )}

      <MinimarketReceiptModal
        isOpen={Boolean(receiptOrder)}
        onClose={() => setReceiptOrder(null)}
        order={receiptOrder}
        storeSettings={store.storeSettings}
      />
    </section>
  );
}