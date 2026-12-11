import { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  MessageSquareQuote,
  ReceiptText,
  Search,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { OrderStatusBadge, PaymentStatusBadge } from '../components/StatusBadge';
import MinimarketReceiptModal from '../../checkout/MinimarketReceiptModal';
import { ACTIVE_ORDER_STEPS, ORDER_STATUS_FLOW } from '../data/adminMockData';
import { onBouquetImageError, resolveBouquetImage } from '../../../lib/bouquetImages';
import { formatIDR } from '../../../lib/formatters';

export default function AdminOrdersPage() {
  const { orders, storeSettings, updateOrderStatus } = useAdminData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [receiptOrder, setReceiptOrder] = useState(null);

  const filteredOrders = orders.filter((ord) => {
    const matchesStatus = statusFilter === 'Semua' || ord.status === statusFilter;
    const q = searchTerm.toLowerCase();
    const matchesQuery =
      !q ||
      ord.orderCode.toLowerCase().includes(q) ||
      ord.customerName.toLowerCase().includes(q) ||
      ord.bouquetType.toLowerCase().includes(q) ||
      ord.composition.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const activeOrder = selectedOrder
    ? orders.find((o) => o.id === selectedOrder.id) || selectedOrder
    : null;

  const handleCancelOrder = (orderId) => {
    updateOrderStatus(
      orderId,
      'Dibatalkan',
      cancelReason.trim() || 'Dibatalkan oleh admin studio'
    );
    setCancelReason('');
  };

  return (
    <div className="space-y-6">
      {/* Search & 9-Stage Status Filter */}
      <div className="flex flex-col gap-3 rounded-3xl border border-[#BAE6FD] bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#172554]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari kode order, pelanggan, atau nama buket..."
              className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-xs font-medium text-[#0F172A] outline-none focus:border-[#172554] focus:bg-white"
            />
          </div>
          <span className="text-xs font-bold text-[#64748B]">
            Total <strong>{filteredOrders.length}</strong> pesanan ditampilkan
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['Semua', ...ORDER_STATUS_FLOW].map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                  active
                    ? 'bg-gradient-to-r from-[#1E3A8A] to-[#F43F5E] text-white shadow-xs'
                    : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#172554]'
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-5 py-3.5">Pesanan &amp; Foto</th>
                <th className="px-4 py-3.5">Pelanggan</th>
                <th className="px-4 py-3.5">Komposisi &amp; Wrap</th>
                <th className="px-4 py-3.5">Total &amp; Bayar</th>
                <th className="px-4 py-3.5">Status (9 Tahap)</th>
                <th className="px-5 py-3.5 text-right">Detail &amp; Struk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#F8FAFC]/80">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={resolveBouquetImage({
                          image: ord.image,
                          category: ord.category,
                          name: ord.bouquetType,
                        })}
                        alt={ord.bouquetType}
                        onError={onBouquetImageError}
                        className="h-12 w-12 shrink-0 rounded-2xl border border-[#EFF6FF] object-cover"
                      />
                      <div>
                        <p className="font-extrabold text-[#1E3A8A]">{ord.orderCode}</p>
                        <p className="font-bold text-[#0F172A]">{ord.bouquetType}</p>
                        <p className="text-[10px] text-[#64748B]">{ord.createdAt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#0F172A]">{ord.customerName}</p>
                    <p className="text-[11px] text-[#64748B]">{ord.whatsapp}</p>
                  </td>
                  <td className="max-w-xs px-4 py-3.5">
                    <p className="truncate font-medium text-[#334155]">{ord.composition}</p>
                    <span className="mt-1 inline-block rounded-full bg-[#FFF1F2] px-2 py-0.5 text-[10px] font-bold text-[#F43F5E]">
                      Wrap: {ord.koreanWrap}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-extrabold text-[#0F172A]">{formatIDR(ord.totalAmount)}</p>
                    <div className="mt-1">
                      <PaymentStatusBadge status={ord.paymentStatus} />
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <OrderStatusBadge status={ord.status} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setReceiptOrder(ord)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#FBCFE8] bg-[#FFF1F2] px-2.5 py-1.5 text-[11px] font-bold text-[#F43F5E] hover:bg-[#F43F5E] hover:text-white"
                        title="Lihat Struk Digital"
                      >
                        <ReceiptText className="h-3.5 w-3.5" />
                        Struk
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(ord)}
                        className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#172554] px-3 py-1.5 text-[11px] font-bold text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Lihat Detail
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Order Detail & 9-Step Status Modal */}
      {activeOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F1F5F9] pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={resolveBouquetImage({
                    image: activeOrder.image,
                    category: activeOrder.category,
                    name: activeOrder.bouquetType,
                  })}
                  alt={activeOrder.bouquetType}
                  onError={onBouquetImageError}
                  className="h-16 w-16 rounded-2xl object-cover"
                />
                <div>
                  <span className="text-xs font-extrabold text-[#1E3A8A]">
                    {activeOrder.orderCode} • {activeOrder.receiptNo}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#0F172A]">
                    {activeOrder.bouquetType}
                  </h3>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <OrderStatusBadge status={activeOrder.status} />
                    <PaymentStatusBadge status={activeOrder.paymentStatus} />
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-xl bg-[#F1F5F9] p-2 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
              <div className="space-y-2 rounded-2xl bg-[#F8FAFC] p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                  Informasi Pelanggan &amp; Tujuan
                </p>
                <p>
                  <strong>Nama:</strong> {activeOrder.customerName}
                </p>
                <p>
                  <strong>WhatsApp:</strong> {activeOrder.whatsapp}
                </p>
                <p>
                  <strong>Alamat:</strong> {activeOrder.address}
                </p>
                <p>
                  <strong>Kurir:</strong> {activeOrder.courier}{' '}
                  {activeOrder.trackingCode && `(${activeOrder.trackingCode})`}
                </p>
                <p>
                  <strong>Lokasi Kurir Terkini:</strong> {activeOrder.courierLocation}
                </p>
              </div>

              <div className="space-y-2 rounded-2xl bg-[#FFF1F2]/70 p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#F43F5E]">
                  Komposisi Buket &amp; Kartu Ucapan
                </p>
                <p>{activeOrder.composition}</p>
                <p>
                  <strong>Korean Wrap:</strong> {activeOrder.koreanWrap}
                </p>
                <p className="flex items-start gap-1.5 rounded-xl bg-white p-2.5 text-[#334155]">
                  <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F43F5E]" />
                  <span>{activeOrder.greetingCard}</span>
                </p>
                <p className="pt-1 font-extrabold text-[#0F172A]">
                  Total Bayar: {formatIDR(activeOrder.totalAmount)} ({activeOrder.paymentMethod})
                </p>
              </div>
            </div>

            {/* 9 Sequential Status Progression */}
            <div className="mt-5 rounded-2xl border border-[#E2E8F0] p-4">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A]">
                <Sparkles className="h-4 w-4 text-[#172554]" />
                Update Status Pesanan (Alur 9 Tahap Resmi)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {ACTIVE_ORDER_STEPS.map((step, index) => {
                  const isCurrent = activeOrder.status === step;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => updateOrderStatus(activeOrder.id, step)}
                      className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-left text-[11px] font-bold transition ${
                        isCurrent
                          ? 'border-[#1E3A8A] bg-gradient-to-r from-[#1E3A8A] to-[#172554] text-white shadow-sm'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#F43F5E] hover:bg-[#FFF1F2]'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                          isCurrent ? 'bg-white text-[#1E3A8A]' : 'bg-[#EFF6FF] text-[#1E3A8A]'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="truncate">{step}</span>
                      {isCurrent && <CheckCircle2 className="ml-auto h-3.5 w-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Status History Timeline */}
            <div className="mt-4 rounded-2xl bg-[#F8FAFC] p-4">
              <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                Riwayat Status &amp; Stempel Waktu
              </p>
              <div className="max-h-40 space-y-2 overflow-y-auto text-xs">
                {(activeOrder.statusHistory || []).map((hist, i) => (
                  <div key={`${hist.status}-${i}`} className="flex justify-between gap-2">
                    <div>
                      <strong className="text-[#1E3A8A]">{hist.status}</strong> —{' '}
                      <span className="text-[#475569]">{hist.note}</span>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold text-[#94A3B8]">
                      {hist.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4">
              {activeOrder.status !== 'Dibatalkan' && activeOrder.status !== 'Pesanan Selesai' ? (
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="text"
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    placeholder="Alasan pembatalan (stok kembali otomatis)..."
                    className="flex-1 rounded-xl border border-[#FECACA] bg-[#FEF2F2]/60 px-3 py-2 text-xs outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleCancelOrder(activeOrder.id)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#EF4444] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Batalkan Order
                  </button>
                </div>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={() => setReceiptOrder(activeOrder)}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#F43F5E] to-[#F43F5E] px-4 py-2 text-xs font-extrabold text-white"
              >
                <ReceiptText className="h-4 w-4" />
                Buka Struk Digital
              </button>
            </div>
          </div>
        </div>
      )}

      <MinimarketReceiptModal
        isOpen={Boolean(receiptOrder)}
        onClose={() => setReceiptOrder(null)}
        order={receiptOrder}
        storeSettings={storeSettings}
      />
    </div>
  );
}
