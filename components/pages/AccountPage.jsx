'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  FileText,
  LogOut,
  Mail,
  Package,
  Phone,
  Save,
  User,
} from 'lucide-react';
import { loadAveloraStore } from '../../lib/aveloraStore';
import { formatIDR } from '../../lib/formatters';

export default function AccountPage({
  currentUser,
  onUpdateUser,
  onLogout,
  onNavigateCatalog,
  onNavigateOrders,
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [whatsapp, setWhatsapp] = useState(currentUser?.whatsapp || currentUser?.phone || '');
  const [savedToast, setSavedToast] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    setName(currentUser?.name || '');
    setEmail(currentUser?.email || '');
    setWhatsapp(currentUser?.whatsapp || currentUser?.phone || '');
  }, [currentUser]);

  const orders = useMemo(() => {
    if (!currentUser?.email) return [];
    const store = loadAveloraStore();
    const allOrders = store.orders || [];
    return allOrders.filter(
      (o) =>
        o.customerEmail &&
        o.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
    );
  }, [currentUser]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser({
        ...currentUser,
        name: name.trim() || currentUser?.name || 'Pelanggan',
        email: email.trim() || currentUser?.email || '',
        whatsapp: whatsapp.trim() || currentUser?.whatsapp || '',
        phone: whatsapp.trim() || currentUser?.phone || '',
      });
    }
    setEditing(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <section className="mx-auto mb-16 max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E3A8A]">
            Akun Pelanggan AVELORA
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">
            Halo, {currentUser?.name || 'Pelanggan'}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Kelola profil akun dan pantau riwayat pesanan buket Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-600 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Keluar Akun
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Customer Profile Card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E3A8A] text-white">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F172A]">
                    Profil Pelanggan
                  </h2>
                  <p className="text-[11px] text-slate-500">Member AVELORA Florist</p>
                </div>
              </div>

              {!editing && (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3A8A]/25 bg-blue-50/50 px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#1E3A8A] hover:text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit Profil
                </button>
              )}
            </div>

            {savedToast && (
              <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Profil berhasil diperbarui!
              </div>
            )}

            {editing ? (
              <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">No. WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1E3A8A] py-2.5 text-xs font-bold text-white transition hover:bg-[#0F172A]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Simpan Perubahan
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="rounded-full border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Batal
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50/80 p-3.5">
                  <User className="h-4 w-4 text-[#1E3A8A]" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase text-slate-400">Nama Lengkap</p>
                    <p className="font-bold text-[#0F172A]">{currentUser?.name || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50/80 p-3.5">
                  <Mail className="h-4 w-4 text-[#1E3A8A]" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase text-slate-400">Email</p>
                    <p className="font-bold text-[#0F172A]">{currentUser?.email || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50/80 p-3.5">
                  <Phone className="h-4 w-4 text-[#1E3A8A]" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase text-slate-400">No. WhatsApp</p>
                    <p className="font-bold text-[#0F172A]">
                      {currentUser?.whatsapp || currentUser?.phone || '-'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Order History */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Package className="h-5 w-5 text-[#1E3A8A]" />
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Riwayat Pesanan Saya
                </h2>
              </div>
              <button
                type="button"
                onClick={onNavigateCatalog}
                className="text-xs font-bold text-[#1E3A8A] hover:underline"
              >
                + Pesan Buket Baru
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
                Belum ada riwayat pesanan. Yuk pilih buket favoritmu di Katalog!
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id || order.orderCode}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#1E3A8A]">{order.orderCode}</span>
                        <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-[#1E3A8A]">
                          {order.status || 'Menunggu Pembayaran'}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold text-[#0F172A]">
                        {formatIDR(order.totalAmount || order.grandTotal || 0)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {order.courier || 'Kurir Studio'} • {order.paymentMethod || 'QRIS'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedOrder(
                          selectedOrder?.orderCode === order.orderCode ? null : order
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1E3A8A]/25 bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#1E3A8A] hover:text-white"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Lihat Detail / Invoice
                    </button>
                  </div>
                ))}
              </div>
            )}

            {selectedOrder && (
              <div className="mt-4 rounded-2xl border border-[#1E3A8A]/20 bg-blue-50/40 p-4 text-xs">
                <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                  <span className="font-bold text-[#1E3A8A]">
                    Invoice {selectedOrder.orderCode}
                  </span>
                  <button
                    type="button"
                    onClick={onNavigateOrders}
                    className="font-bold text-[#1E3A8A] underline"
                  >
                    Lacak Pengiriman →
                  </button>
                </div>
                <div className="mt-2 space-y-1 text-slate-700">
                  <p>
                    <strong>Penerima:</strong> {selectedOrder.customerName || currentUser?.name}
                  </p>
                  <p>
                    <strong>Metode Bayar:</strong> {selectedOrder.paymentMethod || 'QRIS'}
                  </p>
                  <p>
                    <strong>Total Tagihan:</strong>{' '}
                    {formatIDR(selectedOrder.totalAmount || selectedOrder.grandTotal || 0)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
