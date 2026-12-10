import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Edit3,
  Plus,
  RotateCcw,
  Shield,
  Store,
  Trash2,
  UserCog,
  X,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';

const PERMISSION_MATRIX = [
  { feature: 'Kelola produk, kategori & komponen custom', admin: 'Ya', petugas: 'Ya', kasir: 'Tidak', customer: 'Tidak' },
  { feature: 'Atur stok masuk / keluar / rusak', admin: 'Ya', petugas: 'Ya', kasir: 'Otomatis POS', customer: 'Tidak' },
  { feature: 'POS Walk-in & Cetak Struk Kasir (/kasir/*)', admin: 'Ya', petugas: 'Tidak', kasir: 'Ya', customer: 'Tidak' },
  { feature: 'Verifikasi pembayaran QRIS / Transfer', admin: 'Ya', petugas: 'Ya', kasir: 'Ya', customer: 'Kirim bukti' },
  { feature: 'Kelola pesanan & pengiriman GoSend', admin: 'Ya', petugas: 'Ya', kasir: 'Lihat struk', customer: 'Lihat sendiri' },
  { feature: 'Kelola voucher, ulasan, laporan & pengaturan', admin: 'Ya', petugas: 'Tidak', kasir: 'Tidak', customer: 'Tidak' },
];

export default function AdminSettingsPage({ adminUser }) {
  const {
    staffAccounts,
    activityLogs,
    storeSettings,
    addStaffAccount,
    updateStaffAccount,
    deleteStaffAccount,
    updateStoreSettings,
    resetDemoData,
  } = useAdminData();

  const [activeTab, setActiveTab] = useState('staff'); // 'staff' | 'logs' | 'store'
  const [staffModal, setStaffModal] = useState(null); // null | 'add' | staffObj
  const [staffForm, setStaffForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'petugas',
    status: 'Aktif',
  });

  const [storeForm, setStoreForm] = useState(storeSettings);
  const [savedNotice, setSavedNotice] = useState('');

  const openAddStaff = () => {
    setStaffForm({
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'petugas',
      status: 'Aktif',
    });
    setStaffModal('add');
  };

  const openEditStaff = (acc) => {
    setStaffForm({
      name: acc.name,
      email: acc.email,
      password: acc.password,
      phone: acc.phone || '',
      role: acc.role,
      status: acc.status,
    });
    setStaffModal(acc);
  };

  const handleSaveStaff = (e) => {
    e.preventDefault();
    if (!staffForm.name.trim() || !staffForm.email.trim()) return;
    if (staffModal === 'add') {
      addStaffAccount(staffForm);
    } else if (staffModal?.id) {
      updateStaffAccount(staffModal.id, staffForm);
    }
    setStaffModal(null);
  };

  const handleSaveStore = (e) => {
    e.preventDefault();
    updateStoreSettings(storeForm);
    setSavedNotice('Pengaturan profil toko AVELORA berhasil disimpan.');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
        <div className="text-left">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Manajemen Admin, Hak Akses &amp; Pengaturan Toko
          </h2>
          <p className="text-xs text-[#64748B]">
            Kelola akun Super Admin &amp; Petugas/Florist, tinjau log aktivitas, dan atur identitas AVELORA Florist &amp; Gift Studio.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('staff')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'staff'
                ? 'bg-[#1E3A8A] text-white'
                : 'bg-[#F8FAFC] text-[#0F172A] hover:bg-[#EDF3EA]'
            }`}
          >
            <UserCog className="h-3.5 w-3.5" />
            Akun Admin &amp; Hak Akses
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'logs'
                ? 'bg-[#1E3A8A] text-white'
                : 'bg-[#F8FAFC] text-[#0F172A] hover:bg-[#EDF3EA]'
            }`}
          >
            <ClipboardList className="h-3.5 w-3.5" />
            Log Aktivitas ({activityLogs.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setStoreForm(storeSettings);
              setActiveTab('store');
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === 'store'
                ? 'bg-[#1E3A8A] text-white'
                : 'bg-[#F8FAFC] text-[#0F172A] hover:bg-[#EDF3EA]'
            }`}
          >
            <Store className="h-3.5 w-3.5" />
            Profil &amp; Pengaturan Toko
          </button>
        </div>
      </section>

      {/* TAB 1: STAFF & RBAC MATRIX */}
      {activeTab === 'staff' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EAE0] pb-4">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Daftar Akun Admin &amp; Petugas
              </h3>
              <button
                type="button"
                onClick={openAddStaff}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F172A]"
              >
                <Plus className="h-4 w-4" />
                Tambah Akun Staf
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                    <th className="rounded-tl-xl px-3.5 py-3">Nama &amp; Email</th>
                    <th className="px-3.5 py-3">Role / Hak Akses</th>
                    <th className="px-3.5 py-3">Telepon</th>
                    <th className="px-3.5 py-3">Status</th>
                    <th className="rounded-tr-xl px-3.5 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3ECE2]">
                  {staffAccounts.map((acc) => {
                    const isSelf = acc.email === adminUser?.email;
                    return (
                      <tr key={acc.id} className="hover:bg-[#F8FAFC]/60">
                        <td className="px-3.5 py-3">
                          <p className="font-bold text-[#0F172A]">
                            {acc.name}{' '}
                            {isSelf && (
                              <span className="ml-1 rounded bg-[#EDF3EA] px-1.5 py-0.5 text-[10px] text-[#1E3A8A]">
                                Anda
                              </span>
                            )}
                          </p>
                          <p className="text-[11px] text-[#64748B]">{acc.email}</p>
                        </td>
                        <td className="px-3.5 py-3">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              acc.role === 'admin'
                                ? 'bg-[#0F172A] text-[#FBCFE8]'
                                : 'bg-[#EDF3EA] text-[#0F172A]'
                            }`}
                          >
                            <Shield className="h-3 w-3" />
                            {acc.roleLabel}
                          </span>
                        </td>
                        <td className="px-3.5 py-3 text-[#495345]">{acc.phone || '-'}</td>
                        <td className="px-3.5 py-3">
                          <button
                            type="button"
                            disabled={isSelf}
                            onClick={() =>
                              updateStaffAccount(acc.id, {
                                status: acc.status === 'Aktif' ? 'Nonaktif' : 'Aktif',
                              })
                            }
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              acc.status === 'Aktif'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-stone-200 text-stone-600'
                            } ${isSelf ? 'cursor-not-allowed opacity-70' : ''}`}
                          >
                            {acc.status}
                          </button>
                        </td>
                        <td className="px-3.5 py-3 text-right">
                          <div className="inline-flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditStaff(acc)}
                              className="rounded-lg border border-[#DFD6C7] p-1.5 text-[#0F172A] hover:border-[#1E3A8A]"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            {!isSelf && (
                              <button
                                type="button"
                                onClick={() => deleteStaffAccount(acc.id)}
                                className="rounded-lg border border-[#FBCFE8] p-1.5 text-[#9B3B45] hover:bg-[#FFF2F2]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Permission Matrix */}
          <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
            <h3 className="font-display text-left text-xl font-bold text-[#0F172A]">
              Matriks Pembagian Hak Akses (RBAC)
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC] text-[11px] font-bold uppercase text-[#475569]">
                    <th className="px-3.5 py-2.5">Fitur / Modul</th>
                    <th className="px-3.5 py-2.5">Super Admin</th>
                    <th className="px-3.5 py-2.5">Petugas / Florist</th>
                    <th className="px-3.5 py-2.5">Kasir Studio</th>
                    <th className="px-3.5 py-2.5">Pelanggan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3ECE2]">
                  {PERMISSION_MATRIX.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-3.5 py-2.5 font-semibold text-[#0F172A]">{row.feature}</td>
                      <td className="px-3.5 py-2.5 font-bold text-[#1E3A8A]">{row.admin}</td>
                      <td className="px-3.5 py-2.5 font-semibold text-[#0F172A]">{row.petugas}</td>
                      <td className="px-3.5 py-2.5 font-semibold text-[#8A3B3B]">{row.kasir}</td>
                      <td className="px-3.5 py-2.5 text-[#64748B]">{row.customer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: LOG AKTIVITAS */}
      {activeTab === 'logs' && (
        <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
          <h3 className="font-display text-left text-xl font-bold text-[#0F172A]">
            Log Aktivitas Admin &amp; Petugas
          </h3>
          <div className="mt-4 space-y-2.5">
            {activityLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col justify-between gap-1 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/70 px-4 py-3 text-left text-xs sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-bold text-[#0F172A]">{log.action}</p>
                  <p className="text-[11px] text-[#64748B]">
                    {log.actor} ({log.role})
                  </p>
                </div>
                <span className="font-semibold text-[#1E3A8A]">{log.time}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: STORE PROFILE & SETTINGS */}
      {activeTab === 'store' && (
        <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 text-left shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EAE0] pb-4">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Profil &amp; Pengaturan {storeSettings.storeName}
              </h3>
              <p className="text-xs text-[#64748B]">
                Konfigurasi identitas toko, informasi QRIS, serta operasional GoSend.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setSavedNotice('Data demo studio dikembalikan ke kondisi awal.');
                setTimeout(() => setSavedNotice(''), 3000);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FBCFE8] bg-[#FFF5F5] px-3.5 py-2 text-xs font-bold text-[#8A3B3B] hover:bg-[#FBCFE8]/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Data Demo
            </button>
          </div>

          {savedNotice && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              {savedNotice}
            </div>
          )}

          <form onSubmit={handleSaveStore} className="mt-4 space-y-4 text-xs">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">Nama Toko</label>
                <input
                  type="text"
                  required
                  value={storeForm.storeName}
                  onChange={(e) => setStoreForm({ ...storeForm, storeName: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">Tagline Studio</label>
                <input
                  type="text"
                  value={storeForm.tagline}
                  onChange={(e) => setStoreForm({ ...storeForm, tagline: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">WhatsApp Studio</label>
                <input
                  type="text"
                  value={storeForm.whatsapp}
                  onChange={(e) => setStoreForm({ ...storeForm, whatsapp: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">Instagram</label>
                <input
                  type="text"
                  value={storeForm.instagram}
                  onChange={(e) => setStoreForm({ ...storeForm, instagram: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">Jam Operasional</label>
                <input
                  type="text"
                  value={storeForm.operatingHours}
                  onChange={(e) => setStoreForm({ ...storeForm, operatingHours: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-semibold text-[#0F172A]">Alamat Studio</label>
              <textarea
                rows={2}
                value={storeForm.address}
                onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })}
                className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">Merchant QRIS</label>
                <input
                  type="text"
                  value={storeForm.qrisMerchant}
                  onChange={(e) => setStoreForm({ ...storeForm, qrisMerchant: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">NMID QRIS</label>
                <input
                  type="text"
                  value={storeForm.qrisNmid}
                  onChange={(e) => setStoreForm({ ...storeForm, qrisNmid: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-[#0F172A]">Cutoff GoSend Same-Day</label>
                <input
                  type="text"
                  value={storeForm.sameDayCutoff}
                  onChange={(e) => setStoreForm({ ...storeForm, sameDayCutoff: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3.5 py-2.5 outline-none focus:border-[#1E3A8A] focus:bg-white"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="rounded-xl bg-[#1E3A8A] px-6 py-2.5 font-bold text-white shadow-sm hover:bg-[#0F172A]"
              >
                Simpan Pengaturan Toko
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Staff Add / Edit Modal */}
      {staffModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {staffModal === 'add' ? 'Tambah Akun Staf' : 'Edit Akun Staf'}
              </h3>
              <button
                type="button"
                onClick={() => setStaffModal(null)}
                className="rounded-lg p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveStaff} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={staffForm.name}
                  onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Email Login</label>
                <input
                  type="email"
                  required
                  value={staffForm.email}
                  onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">Kata Sandi</label>
                  <input
                    type="text"
                    required
                    value={staffForm.password}
                    onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Role / Peran</label>
                  <select
                    value={staffForm.role}
                    onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                  >
                    <option value="admin">Super Admin</option>
                    <option value="petugas">Petugas / Florist</option>
                    <option value="kasir">Kasir Studio</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold">No. Telepon / WA</label>
                <input
                  type="text"
                  value={staffForm.phone}
                  onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStaffModal(null)}
                  className="rounded-xl border border-[#DFD6C7] px-4 py-2 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1E3A8A] px-5 py-2 font-bold text-white hover:bg-[#0F172A]"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
