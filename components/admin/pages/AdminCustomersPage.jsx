import { useMemo, useState } from 'react';
import { Edit3, Eye, Mail, MapPin, MessageCircle, Search, Users, X } from 'lucide-react';
import { OrderStatusBadge } from '../components/StatusBadge';
import { useAdminData } from '../context/useAdminData';
import { formatIDR } from '../../../lib/formatters';

export default function AdminCustomersPage() {
  const { customers, orders, updateCustomer } = useAdminData();

  const [search, setSearch] = useState('');
  const [historyCustomer, setHistoryCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', whatsapp: '', email: '', address: '' });

  const enrichedCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers
      .map((c) => {
        const custOrders = orders.filter(
          (o) =>
            o.customerId === c.id ||
            o.customerName.toLowerCase() === c.name.toLowerCase()
        );
        const totalSpent = custOrders
          .filter((o) => o.status !== 'Dibatalkan')
          .reduce((sum, o) => sum + o.totalAmount, 0);
        return { ...c, orderCount: custOrders.length, totalSpent, orders: custOrders };
      })
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.whatsapp.toLowerCase().includes(q)
      );
  }, [customers, orders, search]);

  const openEdit = (cust) => {
    setEditCustomer(cust);
    setEditForm({
      name: cust.name,
      whatsapp: cust.whatsapp,
      email: cust.email,
      address: cust.address,
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editCustomer) return;
    updateCustomer(editCustomer.id, editForm);
    setEditCustomer(null);
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="text-left">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Data Pelanggan Studio
          </h2>
          <p className="text-xs text-[#64748B]">
            Informasi kontak WhatsApp, email, alamat pengiriman, serta riwayat pesanan masing-masing pelanggan.
          </p>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8476]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama / WhatsApp / email..."
            className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] py-2 pl-8 pr-3 text-xs outline-none focus:border-[#1E3A8A] focus:bg-white sm:w-64"
          />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {enrichedCustomers.map((cust) => (
          <div
            key={cust.id}
            className="flex flex-col justify-between rounded-xl border border-[#E6DDD0] bg-white p-5 text-left shadow-sm transition hover:border-[#1E3A8A]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] text-xs font-bold text-white">
                    {cust.name
                      .split(' ')
                      .slice(0, 2)
                      .map((p) => p[0])
                      .join('')}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0F172A] leading-tight">
                      {cust.name}
                    </h3>
                    {cust.joinedAt && (
                      <p className="text-[11px] text-[#64748B]">Bergabung {cust.joinedAt}</p>
                    )}
                  </div>
                </div>
                <span className="rounded-full bg-[#EDF3EA] px-2.5 py-0.5 text-[10px] font-bold text-[#0F172A]">
                  {cust.orderCount} Order
                </span>
              </div>

              <div className="mt-4 space-y-2 text-xs text-[#495345]">
                <p className="flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  <a
                    href={`https://wa.me/${cust.whatsapp.replace(/[^0-9]/g, '').replace(/^0/, '62')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1E3A8A] hover:underline"
                  >
                    {cust.whatsapp}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  <span className="truncate">{cust.email}</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E3A8A]" />
                  <span>{cust.address}</span>
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#F1EAE0] pt-3">
              <div>
                <p className="text-[10px] font-semibold uppercase text-[#7A8476]">Total Belanja</p>
                <p className="text-xs font-bold text-[#0F172A]">{formatIDR(cust.totalSpent)}</p>
              </div>

              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(cust)}
                  className="rounded-lg border border-[#DFD6C7] p-1.5 text-[#0F172A] hover:border-[#1E3A8A] hover:bg-[#EDF3EA]"
                  title="Edit data pelanggan"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryCustomer(cust)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#1E3A8A] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#0F172A]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Riwayat
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Customer Order History Modal */}
      {historyCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#1E3A8A]" />
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  Riwayat Pesanan — {historyCustomer.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setHistoryCustomer(null)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-80 space-y-2.5 overflow-y-auto text-xs">
              {historyCustomer.orders.length === 0 ? (
                <p className="py-6 text-center text-[#64748B]">Belum ada riwayat pesanan tercatat.</p>
              ) : (
                historyCustomer.orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0F172A]">{ord.orderCode}</span>
                      <OrderStatusBadge status={ord.status} />
                    </div>
                    <p className="mt-1 font-semibold text-[#0F172A]">{ord.bouquetType}</p>
                    <p className="mt-0.5 text-[11px] text-[#475569]">{ord.composition}</p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-[#64748B]">
                      <span>Wrap: {ord.koreanWrap}</span>
                      <strong className="text-[#0F172A]">{formatIDR(ord.totalAmount)}</strong>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Customer Modal */}
      {editCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Edit Data Pelanggan
              </h3>
              <button
                type="button"
                onClick={() => setEditCustomer(null)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Nomor WhatsApp</label>
                <input
                  type="text"
                  required
                  value={editForm.whatsapp}
                  onChange={(e) => setEditForm({ ...editForm, whatsapp: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Email</label>
                <input
                  type="email"
                  required
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Alamat</label>
                <textarea
                  rows={2}
                  value={editForm.address}
                  onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditCustomer(null)}
                  className="rounded-xl border border-[#DFD6C7] px-4 py-2 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1E3A8A] px-5 py-2 font-bold text-white hover:bg-[#0F172A]"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
