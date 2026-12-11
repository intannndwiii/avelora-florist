import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  MapPin,
  MessageSquareHeart,
  PackageSearch,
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
  onOpenAuth,
  onAddToCart,
  onGoToKasir,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [store, setStore] = useState(loadAveloraStore);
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

  const orders = store.orders || [];
  const returns = store.returns || [];

  const userOrders = currentUser
    ? orders.filter((ord) => {
        const matchEmail =
          currentUser.email &&
          ord.customerEmail &&
          ord.customerEmail.toLowerCase() === currentUser.email.toLowerCase();
        const matchName =
          currentUser.name &&
          ord.customerName &&
          ord.customerName.toLowerCase() === currentUser.name.toLowerCase();
        const matchId = currentUser.id && ord.userId && ord.userId === currentUser.id;
        return Boolean(matchEmail || matchName || matchId);
      })
    : [];

  const filteredOrders = currentUser
    ? userOrders.filter((ord) => {
        const q = searchCode.trim().toLowerCase();
        if (!q) return true;
        return (
          ord.orderCode.toLowerCase().includes(q) ||
          ord.customerName.toLowerCase().includes(q) ||
          ord.bouquetType.toLowerCase().includes(q)
        );
      })
    : searchCode.trim()
      ? orders.filter(
          (ord) => ord.orderCode.toLowerCase() === searchCode.trim().toLowerCase()
        )
      : [];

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
    const targetOrder = orders.find((o) => o.id === (returnOrderId || activeOrder?.id));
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
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl border border-[#C7D1BD] bg-gradient-to-r from-[#F5EFE5] via-[#FFFFFF] to-[#FBF5F6] p-6 shadow-xs">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8D6C5] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#52664F]">
              <PackageSearch className="h-3.5 w-3.5 text-[#C4828E]" />
              Pusat Pesanan &amp; Layanan Pelanggan
            </span>
            <h1 className="font-display mt-2 text-2xl font-extrabold text-[#343B34] sm:text-3xl">
              Lacak Pesanan, Struk Digital &amp; Butuh Bantuan?
            </h1>
            <p className="mt-1 text-xs text-[#475569] sm:text-sm">
              Pantau 9 tahap proses buket Anda, unduh struk minimarket, ajukan komplain/retur,
              atau beri ulasan setelah pesanan selesai.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('tracking')}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition ${
                activeTab === 'tracking'
                  ? 'bg-gradient-to-r from-[#52664F] to-[#879782] text-white shadow-sm'
                  : 'border border-[#C7D1BD] bg-white text-[#52664F]'
              }`}
            >
              <Truck className="h-4 w-4" />
              Lacak &amp; Struk
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('help')}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-extrabold transition ${
                activeTab === 'help'
                  ? 'bg-gradient-to-r from-[#C4828E] to-[#D6A0A8] text-white shadow-sm'
                  : 'border border-[#E8C5CF] bg-white text-[#C4828E]'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              Butuh Bantuan? ({returns.length})
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'tracking' ? (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Order List */}
          <div className="space-y-3 lg:col-span-5">
            {!currentUser ? (
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
                <p className="text-xs font-extrabold text-[#0F172A]">Lacak 1 Pesanan Spesifik</p>
                <p className="mt-1 text-[11px] text-[#64748B]">
                  Masukkan kode order dari E-Receipt kamu, atau masuk untuk melihat seluruh riwayat
                  pesananmu.
                </p>
                <input
                  type="text"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  placeholder="Masukkan Kode Order (mis. AVL-228428)"
                  className="mt-3 w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A]"
                />
                {onOpenAuth && (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="mt-3 w-full rounded-full bg-[#1E3A8A] py-2.5 text-xs font-bold text-white transition hover:bg-[#0F172A]"
                  >
                    Masuk untuk Melihat Riwayat Pesananmu
                  </button>
                )}
              </div>
            ) : (
              <input
                type="text"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="Cari kode pesananmu (mis. AVL-261206)..."
                className="w-full rounded-2xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-medium text-[#343B34] outline-none focus:border-[#879782]"
              />
            )}

            <div className="max-h-[600px] space-y-2.5 overflow-y-auto pr-1">
              {currentUser && filteredOrders.length === 0 && (
                <div className="rounded-3xl border border-dashed border-[#CBD5E1] bg-white p-6 text-center text-xs text-[#64748B]">
                  Belum ada pesanan atas nama <strong>{currentUser.name}</strong>.
                </div>
              )}
              {filteredOrders.map((ord) => {
                const isSelected = activeOrder?.id === ord.id;
                return (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => setSelectedOrderId(ord.id)}
                    className={`flex w-full items-start gap-3 rounded-3xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-[#879782] bg-[#F5EFE5] shadow-sm'
                        : 'border-[#E2E8F0] bg-white hover:border-[#C7D1BD]'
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
                        <span className="text-xs font-extrabold text-[#52664F]">
                          {ord.orderCode}
                        </span>
                        <span className="text-[11px] font-extrabold text-[#343B34]">
                          {formatIDR(ord.totalAmount)}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-bold text-[#343B34]">
                        {ord.bouquetType}
                      </p>
                      <p className="text-[11px] text-[#64748B]">{ord.customerName}</p>
                      <div className="mt-2">
                        <OrderStatusBadge status={ord.status} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live 9-Step Order Tracking & Actions */}
          <div className="lg:col-span-7">
            {activeOrder ? (
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F1F5F9] pb-4">
                  <div>
                    <span className="text-xs font-extrabold text-[#52664F]">
                      {activeOrder.orderCode} • {activeOrder.receiptNo}
                    </span>
                    <h2 className="font-display text-xl font-extrabold text-[#343B34]">
                      {activeOrder.bouquetType}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {activeOrder.createdAt} • {activeOrder.courier}{' '}
                      {activeOrder.trackingCode && `(${activeOrder.trackingCode})`}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeOrder.status === 'Menunggu Pembayaran' && (
                      <>
                        {onGoToKasir && (
                          <button
                            type="button"
                            onClick={onGoToKasir}
                            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#1E3A8A] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0F172A]"
                          >
                            Lanjutkan Pembayaran QRIS
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveTab('help')}
                          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#1E3A8A]/25 bg-white px-3.5 py-2 text-xs font-bold text-[#1E3A8A] hover:bg-[#EFF6FF]"
                        >
                          Konfirmasi Bayar di Chat Studio
                        </button>
                      </>
                    )}
                    {(activeOrder.status === 'Dalam Pengiriman' ||
                      activeOrder.status === 'Telah Sampai') && (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewOrder(activeOrder);
                          onShowToast?.('Pesanan dikonfirmasi selesai! Silakan beri ulasan.');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-emerald-700"
                      >
                        Konfirmasi Pesanan Diterima
                      </button>
                    )}
                    {activeOrder.status === 'Pesanan Selesai' && onAddToCart && (
                      <button
                        type="button"
                        onClick={() => {
                          onAddToCart({
                            id: activeOrder.id,
                            name: activeOrder.bouquetType,
                            price: activeOrder.totalAmount,
                            qty: 1,
                            image: resolveBouquetImage({
                              image: activeOrder.image,
                              category: activeOrder.category,
                              name: activeOrder.bouquetType,
                            }),
                          });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-2xl bg-[#1E3A8A] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0F172A]"
                      >
                        Pesan Buket Ini Lagi
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setReceiptOrder(activeOrder)}
                      className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#52664F] to-[#879782] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs"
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
                        className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#C4828E] to-[#D6A0A8] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs"
                      >
                        <Star className="h-3.5 w-3.5" />
                        Beri Ulasan
                      </button>
                    )}
                  </div>
                </div>

                {/* Manual Courier Location Banner */}
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#C7D1BD] bg-[#F5EFE5] p-3.5 text-xs">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C4828E]" />
                  <div>
                    <p className="font-extrabold text-[#52664F]">
                      Lokasi / Posisi Terkini (Update Petugas Studio)
                    </p>
                    <p className="mt-0.5 font-medium text-[#343B34]">
                      {activeOrder.courierLocation || 'Menunggu update petugas'}
                    </p>
                  </div>
                </div>

                {/* 9-Step Progress Tracker */}
                <div className="mt-5">
                  <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                    Progres Pengiriman (9 Tahap)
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
                              ? 'border-[#C4828E] bg-[#FBF5F6] text-[#C4828E] ring-2 ring-[#D6A0A8]/30'
                              : isDone
                                ? 'border-[#C7D1BD] bg-[#F5EFE5] text-[#52664F]'
                                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                              isCurrent
                                ? 'bg-[#C4828E] text-white'
                                : isDone
                                  ? 'bg-[#879782] text-white'
                                  : 'bg-[#E2E8F0] text-[#64748B]'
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
                <div className="mt-5 rounded-2xl bg-[#F8FAFC] p-4">
                  <p className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold text-[#343B34]">
                    <Clock className="h-4 w-4 text-[#879782]" />
                    Riwayat Waktu Status
                  </p>
                  <div className="space-y-2 text-xs">
                    {(activeOrder.statusHistory || []).map((h, i) => (
                      <div key={`${h.status}-${i}`} className="flex justify-between gap-2">
                        <div>
                          <strong className="text-[#52664F]">{h.status}</strong> —{' '}
                          <span className="text-[#475569]">{h.note}</span>
                        </div>
                        <span className="shrink-0 text-[10px] font-semibold text-[#94A3B8]">
                          {h.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center text-xs text-[#64748B]">
                Belum ada pesanan ditemukan.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Tab 2: Butuh Bantuan? (Komplain & Retur) */
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitReturn}
            className="space-y-4 rounded-3xl border border-[#E8C5CF] bg-white p-6 shadow-xs lg:col-span-6 text-xs"
          >
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#343B34]">
                Ajukan Komplain atau Retur
              </h2>
              <p className="mt-0.5 text-[#64748B]">
                Lampirkan foto kondisi buket agar tim AVELORA segera memproses penggantian/refund.
              </p>
            </div>

            {returnSuccess && (
              <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-3 text-xs font-bold text-[#15803D]">
                {returnSuccess}
              </div>
            )}

            <div>
              <label className="mb-1 block font-bold text-[#334155]">Pilih Pesanan Bermasalah</label>
              <select
                value={returnOrderId || activeOrder?.id || ''}
                onChange={(e) => setReturnOrderId(e.target.value)}
                className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 font-bold"
              >
                {orders.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.orderCode} — {o.bouquetType} ({o.customerName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-bold text-[#334155]">Alasan Pengajuan</label>
              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
                className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 font-bold"
              >
                {RETURN_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block font-bold text-[#334155]">Kronologi Kejadian</label>
              <textarea
                rows={3}
                required
                value={returnChronology}
                onChange={(e) => setReturnChronology(e.target.value)}
                placeholder="Ceritakan kondisi buket saat diterima..."
                className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 outline-none focus:border-[#C4828E] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block font-bold text-[#334155]">
                Unggah Foto Bukti Kerusakan
              </label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#E8C5CF] bg-[#FBF5F6]/50 px-4 py-4 font-bold text-[#C4828E] hover:bg-[#FBF5F6]">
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
                  className="mt-2 h-28 w-28 rounded-2xl border border-[#E8C5CF] object-cover"
                />
              )}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#C4828E] to-[#D6A0A8] px-5 py-3 text-xs font-extrabold text-white shadow-sm hover:brightness-105"
            >
              <Send className="h-4 w-4" />
              Kirim Pengajuan Bantuan
            </button>
          </form>

          {/* Right: 6-Status Return Tracker */}
          <div className="space-y-3 rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs lg:col-span-6">
            <h3 className="font-display text-xl font-extrabold text-[#343B34]">
              Status Pengajuan Retur &amp; Komplain
            </h3>
            <div className="space-y-3">
              {returns.length === 0 ? (
                <p className="rounded-2xl bg-[#F8FAFC] p-6 text-center text-xs text-[#64748B]">
                  Belum ada pengajuan bantuan.
                </p>
              ) : (
                returns.map((ret) => (
                  <div
                    key={ret.id}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-extrabold text-[#C4828E]">{ret.returnCode}</span> •{' '}
                        <span className="font-bold text-[#52664F]">{ret.orderCode}</span>
                        <p className="mt-0.5 font-bold text-[#343B34]">{ret.reason}</p>
                      </div>
                      <ReturnStatusBadge status={ret.status} />
                    </div>
                    <p className="mt-1.5 text-[#475569]">{ret.chronology}</p>
                    {ret.decisionNote && (
                      <div className="mt-2 rounded-xl border border-[#C7D1BD] bg-white p-2.5 text-[11px] text-[#52664F]">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#343B34]/50 p-4 backdrop-blur-xs"
          onClick={() => setReviewOrder(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#E8C5CF] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <div className="flex items-center gap-2">
                <MessageSquareHeart className="h-5 w-5 text-[#C4828E]" />
                <h3 className="font-display text-lg font-extrabold text-[#343B34]">
                  Ulas Pesanan {reviewOrder.orderCode}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReviewOrder(null)}
                className="rounded-xl bg-[#F1F5F9] p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="mt-4 space-y-4 text-xs">
              {reviewError && (
                <p className="rounded-xl bg-[#FEF2F2] p-2.5 font-bold text-[#B91C1C]">
                  {reviewError}
                </p>
              )}

              <div>
                <label className="mb-1.5 block font-bold text-[#334155]">Rating Kepuasan</label>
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
                            : 'text-[#CBD5E1]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">Testimoni Anda</label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Bagaimana kesan rangkaian buket AVELORA?"
                  className="w-full rounded-2xl border border-[#CBD5E1] p-3 outline-none focus:border-[#879782]"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">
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
                className="w-full rounded-2xl bg-gradient-to-r from-[#52664F] to-[#C4828E] py-3 text-xs font-extrabold text-white"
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
