import { useState } from 'react';
import { ExternalLink, MapPin, Navigation, Search, Truck, X } from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { OrderStatusBadge } from '../components/StatusBadge';
import { COURIER_OPTIONS } from '../data/adminMockData';

const SHIPPING_STATUS_OPTIONS = [
  'Menunggu Diproses',
  'Menunggu Kurir',
  'Siap Dikirim',
  'Dalam Perjalanan',
  'Sudah Tiba',
  'Terkirim',
];

export default function AdminShippingPage() {
  const { orders, updateShipping } = useAdminData();
  const [searchTerm, setSearchTerm] = useState('');
  const [courierFilter, setCourierFilter] = useState('Semua');
  const [editingOrder, setEditingOrder] = useState(null);

  const [courier, setCourier] = useState('GoSend Instant');
  const [trackingCode, setTrackingCode] = useState('');
  const [trackingUrl, setTrackingUrl] = useState('');
  const [shippingStatus, setShippingStatus] = useState('Dalam Perjalanan');
  const [courierLocation, setCourierLocation] = useState('');
  const [address, setAddress] = useState('');

  const filtered = orders.filter((ord) => {
    const matchCourier = courierFilter === 'Semua' || ord.courier === courierFilter;
    const q = searchTerm.toLowerCase();
    const matchQuery =
      !q ||
      ord.orderCode.toLowerCase().includes(q) ||
      ord.customerName.toLowerCase().includes(q) ||
      (ord.trackingCode || '').toLowerCase().includes(q);
    return matchCourier && matchQuery;
  });

  const openModal = (ord) => {
    setEditingOrder(ord);
    setCourier(ord.courier || 'GoSend Instant');
    setTrackingCode(ord.trackingCode || `GS-${String(Date.now()).slice(-6)}`);
    setTrackingUrl(
      ord.trackingUrl || `https://gojek.com/tracking/${ord.trackingCode || ord.orderCode}`
    );
    setShippingStatus(ord.shippingStatus || 'Siap Dikirim');
    setCourierLocation(ord.courierLocation || 'Kurir berada di Studio AVELORA Kemang');
    setAddress(ord.address || '');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    updateShipping(editingOrder.id, {
      courier,
      trackingCode,
      trackingUrl,
      shippingStatus,
      courierLocation,
      address,
    });
    setEditingOrder(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-3xl border border-[#BAE6FD] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#172554]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari kode order, pelanggan, atau nomor resi..."
            className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-xs font-medium"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['Semua', ...COURIER_OPTIONS].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCourierFilter(c)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                courierFilter === c
                  ? 'bg-gradient-to-r from-[#1E3A8A] to-[#172554] text-white'
                  : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-5 py-3.5">Pesanan</th>
                <th className="px-4 py-3.5">Tujuan &amp; Penerima</th>
                <th className="px-4 py-3.5">Kurir &amp; Resi</th>
                <th className="px-4 py-3.5">Lokasi Terkini (Manual Staff)</th>
                <th className="px-4 py-3.5">Status Order</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filtered.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <p className="font-extrabold text-[#1E3A8A]">{ord.orderCode}</p>
                    <p className="font-bold text-[#0F172A]">{ord.bouquetType}</p>
                  </td>
                  <td className="max-w-xs px-4 py-3.5">
                    <p className="font-bold text-[#0F172A]">{ord.customerName}</p>
                    <p className="truncate text-[11px] text-[#64748B]">{ord.address}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 font-extrabold text-[#0F172A]">
                      <Truck className="h-3.5 w-3.5 text-[#172554]" />
                      {ord.courier}
                    </span>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#64748B]">
                      {ord.trackingCode || 'Resi belum diinput'}
                    </p>
                    {ord.trackingUrl && (
                      <a
                        href={ord.trackingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#F43F5E] hover:underline"
                      >
                        Lacak GoSend <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </td>
                  <td className="max-w-xs px-4 py-3.5">
                    <span className="inline-flex items-start gap-1 text-[11px] font-medium text-[#334155]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F43F5E]" />
                      <span>{ord.courierLocation || 'Studio AVELORA Kemang'}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <OrderStatusBadge status={ord.status} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => openModal(ord)}
                      className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#172554] px-3 py-1.5 text-[11px] font-bold text-white"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Update Kurir &amp; Lokasi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shipping Update Modal */}
      {editingOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setEditingOrder(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase text-[#1E3A8A]">
                  Update Pengiriman • {editingOrder.orderCode}
                </p>
                <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                  {editingOrder.customerName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="rounded-xl bg-[#F1F5F9] p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Layanan Kurir</label>
                  <select
                    value={courier}
                    onChange={(e) => setCourier(e.target.value)}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  >
                    {COURIER_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Status Logistik</label>
                  <select
                    value={shippingStatus}
                    onChange={(e) => setShippingStatus(e.target.value)}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  >
                    {SHIPPING_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Nomor Resi / Kode</label>
                  <input
                    type="text"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">URL Tracking Kurir</label>
                  <input
                    type="text"
                    value={trackingUrl}
                    onChange={(e) => setTrackingUrl(e.target.value)}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">
                  Lokasi Terakhir / Titik Pengiriman (Diisi Staf, Bukan GPS Simulasi)
                </label>
                <input
                  type="text"
                  required
                  value={courierLocation}
                  onChange={(e) => setCourierLocation(e.target.value)}
                  placeholder="Contoh: Kurir keluar Jl. Kemang Raya menuju Pondok Indah"
                  className="w-full rounded-2xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs"
                />
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">Alamat Pengiriman</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-2xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="rounded-2xl border border-[#CBD5E1] px-4 py-2 text-xs font-bold text-[#475569]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#F43F5E] px-5 py-2 text-xs font-extrabold text-white"
                >
                  Simpan Logistik
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
