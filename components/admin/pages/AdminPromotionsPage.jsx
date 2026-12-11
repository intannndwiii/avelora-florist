import { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  EyeOff,
  Heart,
  Image,
  MessageSquare,
  Plus,
  Star,
  Ticket,
  Trash2,
  X,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { formatIDR } from '../../../lib/formatters';

const TABS = [
  { id: 'vouchers', label: 'Voucher & Diskon', icon: Ticket },
  { id: 'reviews', label: 'Ulasan & Rating', icon: MessageSquare },
  { id: 'favorites', label: 'Favorit Pelanggan', icon: Heart },
  { id: 'banners', label: 'Banner & Galeri', icon: Image },
];

export default function AdminPromotionsPage() {
  const {
    vouchers,
    reviews,
    favorites,
    banners,
    addVoucher,
    updateVoucher,
    deleteVoucher,
    moderateReview,
    addBanner,
    updateBanner,
    deleteBanner,
  } = useAdminData();

  const [activeTab, setActiveTab] = useState('vouchers');
  const [voucherModal, setVoucherModal] = useState(null); // null | 'add' | voucherObj
  const [voucherForm, setVoucherForm] = useState({
    code: '',
    title: '',
    discountType: 'persen',
    discountValue: 10,
    minOrder: 100000,
    validUntil: '31 Des 2026',
    quota: 50,
    active: true,
  });

  const [bannerModal, setBannerModal] = useState(null); // null | 'add' | bannerObj
  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    badge: 'Promo Studio',
    accentColor: '#1E3A8A',
    active: true,
  });

  const [replyDrafts, setReplyDrafts] = useState({});

  const openAddVoucher = () => {
    setVoucherForm({
      code: '',
      title: '',
      discountType: 'persen',
      discountValue: 10,
      minOrder: 100000,
      validUntil: '31 Des 2026',
      quota: 50,
      active: true,
    });
    setVoucherModal('add');
  };

  const openEditVoucher = (v) => {
    setVoucherForm({
      code: v.code,
      title: v.title,
      discountType: v.discountType,
      discountValue: v.discountValue,
      minOrder: v.minOrder,
      validUntil: v.validUntil,
      quota: v.quota,
      active: v.active,
    });
    setVoucherModal(v);
  };

  const handleSaveVoucher = (e) => {
    e.preventDefault();
    if (!voucherForm.code.trim()) return;
    if (voucherModal === 'add') {
      addVoucher(voucherForm);
    } else if (voucherModal?.id) {
      updateVoucher(voucherModal.id, voucherForm);
    }
    setVoucherModal(null);
  };

  const openAddBanner = () => {
    setBannerForm({
      title: '',
      subtitle: '',
      badge: 'Highlight Studio',
      accentColor: '#1E3A8A',
      active: true,
    });
    setBannerModal('add');
  };

  const openEditBanner = (b) => {
    setBannerForm({
      title: b.title,
      subtitle: b.subtitle,
      badge: b.badge,
      accentColor: b.accentColor,
      active: b.active,
    });
    setBannerModal(b);
  };

  const handleSaveBanner = (e) => {
    e.preventDefault();
    if (!bannerForm.title.trim()) return;
    if (bannerModal === 'add') {
      addBanner(bannerForm);
    } else if (bannerModal?.id) {
      updateBanner(bannerModal.id, bannerForm);
    }
    setBannerModal(null);
  };

  return (
    <div className="space-y-6">
      {/* Tabs Header */}
      <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
        <div className="text-left">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Promosi, Ulasan, Favorit &amp; Banner Studio
          </h2>
          <p className="text-xs text-[#64748B]">
            Kelola kode voucher diskon, moderasi ulasan pelanggan, pantau item favorit, dan atur banner halaman depan.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#1E3A8A] text-white shadow-sm'
                    : 'bg-[#F8FAFC] text-[#0F172A] hover:bg-[#EDF3EA]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: VOUCHERS */}
      {activeTab === 'vouchers' && (
        <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EAE0] pb-4">
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Daftar Voucher &amp; Kode Promo
            </h3>
            <button
              type="button"
              onClick={openAddVoucher}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F172A]"
            >
              <Plus className="h-4 w-4" />
              Buat Voucher
            </button>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {vouchers.map((v) => (
              <div
                key={v.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6DDD0] bg-[#F8FAFC]/60 p-4 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#FBCFE8]">
                      {v.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateVoucher(v.id, { active: !v.active })}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        v.active
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {v.active ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </div>
                  <p className="mt-2.5 text-sm font-bold text-[#0F172A]">{v.title}</p>
                  <p className="mt-1 text-xs font-semibold text-[#1E3A8A]">
                    Diskon:{' '}
                    {v.discountType === 'persen'
                      ? `${v.discountValue}%`
                      : formatIDR(v.discountValue)}{' '}
                    (Min. {formatIDR(v.minOrder)})
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    Berlaku s/d {v.validUntil} • Terpakai {v.usedCount}/{v.quota}
                  </p>
                </div>

                <div className="mt-4 flex justify-end gap-1.5 border-t border-[#EAE2D6] pt-3">
                  <button
                    type="button"
                    onClick={() => openEditVoucher(v)}
                    className="rounded-lg border border-[#DFD6C7] bg-white p-1.5 text-[#0F172A] hover:border-[#1E3A8A]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteVoucher(v.id)}
                    className="rounded-lg border border-[#FBCFE8] bg-white p-1.5 text-[#9B3B45] hover:bg-[#FFF2F2]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: REVIEWS */}
      {activeTab === 'reviews' && (
        <section className="space-y-3 rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
          <h3 className="font-display text-left text-xl font-bold text-[#0F172A]">
            Moderasi Ulasan &amp; Rating Pelanggan
          </h3>
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/60 p-4 text-left text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-[#0F172A]">{rev.customerName}</span>
                  <span className="mx-1.5 text-[#9AA594]">•</span>
                  <span className="text-[#1E3A8A] font-semibold">{rev.productName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      rev.status === 'Ditampilkan'
                        ? 'bg-emerald-100 text-emerald-800'
                        : rev.status === 'Disembunyikan'
                          ? 'bg-stone-200 text-stone-700'
                          : 'bg-[#FBCFE8] text-[#0F172A]'
                    }`}
                  >
                    {rev.status}
                  </span>
                </div>
              </div>

              <p className="mt-2 text-[#495345]">"{rev.comment}"</p>

              {rev.reply && (
                <p className="mt-2 rounded-lg bg-white px-3 py-2 text-[11px] text-[#1E3A8A]">
                  <strong>Balasan Studio:</strong> {rev.reply}
                </p>
              )}

              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 gap-2">
                  <input
                    type="text"
                    value={replyDrafts[rev.id] ?? rev.reply ?? ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [rev.id]: e.target.value }))
                    }
                    placeholder="Tulis balasan studio..."
                    className="flex-1 rounded-lg border border-[#DFD6C7] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#1E3A8A]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      moderateReview(rev.id, 'Ditampilkan', replyDrafts[rev.id] ?? rev.reply ?? '')
                    }
                    className="rounded-lg bg-[#1E3A8A] px-3 py-1.5 font-bold text-white hover:bg-[#0F172A]"
                  >
                    Balas &amp; Tampilkan
                  </button>
                </div>

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => moderateReview(rev.id, 'Ditampilkan')}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Tampilkan
                  </button>
                  <button
                    type="button"
                    onClick={() => moderateReview(rev.id, 'Disembunyikan')}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-100 px-2.5 py-1.5 text-[11px] font-bold text-stone-700"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    Sembunyikan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* TAB 3: FAVORITES */}
      {activeTab === 'favorites' && (
        <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
          <h3 className="font-display text-left text-xl font-bold text-[#0F172A]">
            Komponen &amp; Buket Favorit Pelanggan
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {favorites.map((fav, idx) => (
              <div
                key={fav.id}
                className="flex items-center justify-between rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/70 p-4 text-left"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A]">
                    #{idx + 1} • {fav.category}
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-[#0F172A]">{fav.itemName}</p>
                  <p className="text-[11px] text-[#64748B]">
                    Pasangan wrap favorit: <strong>{fav.wrapPair}</strong>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FBCFE8]/55 px-3 py-1 text-xs font-bold text-[#8A3B3B]">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  {fav.favoriteCount}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: BANNERS */}
      {activeTab === 'banners' && (
        <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EAE0] pb-4">
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Banner &amp; Galeri Depan Studio
            </h3>
            <button
              type="button"
              onClick={openAddBanner}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F172A]"
            >
              <Plus className="h-4 w-4" />
              Tambah Banner
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {banners.map((bnr) => (
              <div
                key={bnr.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/70 p-4 text-left sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 h-10 w-10 shrink-0 rounded-xl border border-black/10"
                    style={{ backgroundColor: bnr.accentColor }}
                  />
                  <div>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#1E3A8A]">
                      {bnr.badge}
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#0F172A]">{bnr.title}</p>
                    <p className="text-xs text-[#475569]">{bnr.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateBanner(bnr.id, { active: !bnr.active })}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      bnr.active
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {bnr.active ? 'Tayang' : 'Draft'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditBanner(bnr)}
                    className="rounded-lg border border-[#DFD6C7] bg-white p-1.5 text-[#0F172A]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteBanner(bnr.id)}
                    className="rounded-lg border border-[#FBCFE8] bg-white p-1.5 text-[#9B3B45]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Voucher Modal */}
      {voucherModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {voucherModal === 'add' ? 'Buat Voucher Baru' : 'Edit Voucher'}
              </h3>
              <button
                type="button"
                onClick={() => setVoucherModal(null)}
                className="rounded-lg p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveVoucher} className="mt-4 space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">Kode Promo</label>
                  <input
                    type="text"
                    required
                    value={voucherForm.code}
                    onChange={(e) => setVoucherForm({ ...voucherForm, code: e.target.value })}
                    placeholder="AVELORA10"
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 uppercase outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Berlaku Hingga</label>
                  <input
                    type="text"
                    required
                    value={voucherForm.validUntil}
                    onChange={(e) => setVoucherForm({ ...voucherForm, validUntil: e.target.value })}
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-semibold">Judul Promo</label>
                <input
                  type="text"
                  required
                  value={voucherForm.title}
                  onChange={(e) => setVoucherForm({ ...voucherForm, title: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 outline-none focus:border-[#1E3A8A]"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-semibold">Tipe Diskon</label>
                  <select
                    value={voucherForm.discountType}
                    onChange={(e) =>
                      setVoucherForm({ ...voucherForm, discountType: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-2.5 py-2"
                  >
                    <option value="persen">Persen (%)</option>
                    <option value="nominal">Nominal (Rp)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Nilai Potongan</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={voucherForm.discountValue}
                    onChange={(e) =>
                      setVoucherForm({ ...voucherForm, discountValue: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Min. Order</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={voucherForm.minOrder}
                    onChange={(e) =>
                      setVoucherForm({ ...voucherForm, minOrder: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setVoucherModal(null)}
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

      {/* Banner Modal */}
      {bannerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {bannerModal === 'add' ? 'Tambah Banner Studio' : 'Edit Banner Studio'}
              </h3>
              <button
                type="button"
                onClick={() => setBannerModal(null)}
                className="rounded-lg p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveBanner} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Judul Banner</label>
                <input
                  type="text"
                  required
                  value={bannerForm.title}
                  onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Subjudul</label>
                <textarea
                  rows={2}
                  value={bannerForm.subtitle}
                  onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">Label Badge</label>
                  <input
                    type="text"
                    value={bannerForm.badge}
                    onChange={(e) => setBannerForm({ ...bannerForm, badge: e.target.value })}
                    className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Warna Aksen</label>
                  <input
                    type="color"
                    value={bannerForm.accentColor}
                    onChange={(e) => setBannerForm({ ...bannerForm, accentColor: e.target.value })}
                    className="h-9 w-full rounded-xl border border-[#DFD6C7] bg-white p-1"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setBannerModal(null)}
                  className="rounded-xl border border-[#DFD6C7] px-4 py-2 font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1E3A8A] px-5 py-2 font-bold text-white hover:bg-[#0F172A]"
                >
                  Simpan Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
