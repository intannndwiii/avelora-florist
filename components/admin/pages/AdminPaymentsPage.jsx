import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Eye,
  FileCheck2,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { OrderStatusBadge, PaymentStatusBadge } from '../components/StatusBadge';
import { useAdminData } from '../context/useAdminData';
import { formatIDR } from '../../../lib/formatters';

export default function AdminPaymentsPage() {
  const { orders, storeSettings, verifyPayment } = useAdminData();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [methodFilter, setMethodFilter] = useState('Semua');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [rejectNote, setRejectNote] = useState('');

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  const stats = useMemo(() => {
    const waiting = orders.filter((o) => o.paymentStatus === 'Menunggu Verifikasi').length;
    const paid = orders.filter((o) => o.paymentStatus === 'Lunas').length;
    const paidSum = orders
      .filter((o) => o.paymentStatus === 'Lunas')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    return { waiting, paid, paidSum };
  }, [orders]);

  const filteredPayments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus = statusFilter === 'Semua' || o.paymentStatus === statusFilter;
      const matchMethod = methodFilter === 'Semua' || o.paymentMethod === methodFilter;
      const matchSearch =
        !q ||
        o.orderCode.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        (o.paymentProofRef || '').toLowerCase().includes(q);
      return matchStatus && matchMethod && matchSearch;
    });
  }, [orders, search, statusFilter, methodFilter]);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#FBCFE8] bg-[#FFF8F8] p-4 text-left shadow-sm">
          <p className="text-xs font-semibold text-[#8A3B3B]">Perlu Verifikasi Bukti</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#8A3B3B]">{stats.waiting}</p>
        </div>
        <div className="rounded-xl border border-[#E6DDD0] bg-white p-4 text-left shadow-sm">
          <p className="text-xs font-semibold text-[#1E3A8A]">Pembayaran Terkonfirmasi</p>
          <p className="mt-1.5 font-display text-3xl font-bold text-[#0F172A]">{stats.paid}</p>
        </div>
        <div className="rounded-xl border border-[#E6DDD0] bg-white p-4 text-left shadow-sm">
          <p className="text-xs font-semibold text-[#64748B]">Nominal Terverifikasi</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
            {formatIDR(stats.paidSum)}
          </p>
        </div>
      </section>

      {/* Filters & Table */}
      <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#F1EAE0] pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-left">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Verifikasi Pembayaran (QRIS &amp; Transfer)
            </h2>
            <p className="text-xs text-[#64748B]">
              Cek bukti bayar pelanggan, konfirmasi pembayaran lunas, atau tolak jika nominal belum sesuai.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8476]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kode order / ref bayar..."
                className="rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] py-2 pl-8 pr-3 text-xs outline-none focus:border-[#1E3A8A] focus:bg-white"
              />
            </div>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A]"
            >
              <option value="Semua">Semua Metode</option>
              <option value="QRIS">QRIS</option>
              <option value="Transfer BCA">Transfer BCA</option>
              <option value="Transfer Mandiri">Transfer Mandiri</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A]"
            >
              <option value="Semua">Semua Status</option>
              <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
              <option value="Lunas">Lunas</option>
              <option value="Ditolak">Ditolak</option>
              <option value="Belum Dibayar">Belum Dibayar</option>
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                <th className="rounded-tl-xl px-3.5 py-3">Kode Order</th>
                <th className="px-3.5 py-3">Pelanggan</th>
                <th className="px-3.5 py-3">Metode &amp; Referensi</th>
                <th className="px-3.5 py-3">Nominal</th>
                <th className="px-3.5 py-3">Status Bayar</th>
                <th className="px-3.5 py-3">Status Pesanan</th>
                <th className="rounded-tr-xl px-3.5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3ECE2]">
              {filteredPayments.map((order) => (
                <tr key={order.id} className="hover:bg-[#F8FAFC]/60">
                  <td className="px-3.5 py-3.5 font-bold text-[#0F172A]">{order.orderCode}</td>
                  <td className="px-3.5 py-3.5">
                    <p className="font-bold text-[#0F172A]">{order.customerName}</p>
                    <p className="text-[11px] text-[#64748B]">{order.whatsapp}</p>
                  </td>
                  <td className="px-3.5 py-3.5">
                    <p className="font-semibold text-[#0F172A]">{order.paymentMethod}</p>
                    <p className="text-[11px] text-[#64748B]">
                      Ref: {order.paymentProofRef || 'Belum diunggah'}
                    </p>
                  </td>
                  <td className="px-3.5 py-3.5 font-bold text-[#0F172A]">
                    {formatIDR(order.totalAmount)}
                  </td>
                  <td className="px-3.5 py-3.5">
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-3.5 py-3.5">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="px-3.5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOrderId(order.id);
                        setRejectNote('');
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#1E3A8A] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#0F172A]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Verifikasi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payment Proof Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#1E3A8A]" />
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  Bukti Pembayaran {selectedOrder.orderCode}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl border border-dashed border-[#1E3A8A]/45 bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
                    <FileCheck2 className="h-4 w-4 text-[#1E3A8A]" />
                    Struk {selectedOrder.paymentMethod}
                  </span>
                  <PaymentStatusBadge status={selectedOrder.paymentStatus} />
                </div>
                <div className="mt-3 space-y-1 text-[#495345]">
                  <p>
                    Merchant: <strong>{storeSettings.qrisMerchant}</strong>
                  </p>
                  <p>NMID: {storeSettings.qrisNmid}</p>
                  <p>
                    No. Referensi: <strong>{selectedOrder.paymentProofRef || '-'}</strong>
                  </p>
                  <p>Waktu Transfer: {selectedOrder.paymentProofTime || selectedOrder.createdAt}</p>
                  <p className="pt-1 text-sm font-bold text-[#0F172A]">
                    Nominal: {formatIDR(selectedOrder.totalAmount)}
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">
                  Catatan Verifikasi / Alasan Penolakan (opsional)
                </label>
                <input
                  type="text"
                  value={rejectNote}
                  onChange={(e) => setRejectNote(e.target.value)}
                  placeholder="Contoh: Mutasi QRIS masuk sesuai nominal"
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    verifyPayment(selectedOrder.id, 'reject', rejectNote);
                    setSelectedOrderId(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 font-bold text-rose-700 hover:bg-rose-100"
                >
                  <XCircle className="h-4 w-4" />
                  Tolak
                </button>
                <button
                  type="button"
                  onClick={() => {
                    verifyPayment(selectedOrder.id, 'approve', rejectNote);
                    setSelectedOrderId(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2 font-bold text-white hover:bg-[#0F172A]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Konfirmasi Lunas
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
