'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';

export default function AdminPengaturanPage() {
  const [form, setForm] = useState({
    storeName: '',
    storeAddress: '',
    storePhone: '',
    logoUrl: '',
    receiptFooter: '',
    taxPercent: 0,
    maxCashierDiscountPercent: 15,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) setForm(d.settings);
      });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaved(false);
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) setSaved(true);
  }

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Pengaturan Sistem</h1>
        <p className="text-sm text-stone-500">Atur profil toko, format struk, pajak, dan batas diskon kasir</p>
      </div>

      {saved && <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-medium">Pengaturan berhasil disimpan.</div>}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-4 text-sm">
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">Nama Toko</label>
          <input required value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-stone-300" />
        </div>
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">Alamat Toko</label>
          <input required value={form.storeAddress} onChange={(e) => setForm({ ...form, storeAddress: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-stone-300" />
        </div>
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">Nomor Telepon Toko</label>
          <input required value={form.storePhone} onChange={(e) => setForm({ ...form, storePhone: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-stone-300" />
        </div>
        <div>
          <label className="block text-xs font-medium text-stone-600 mb-1">Catatan Kaki Struk (Footer)</label>
          <input value={form.receiptFooter} onChange={(e) => setForm({ ...form, receiptFooter: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-stone-300" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Pajak (%)</label>
            <input type="number" min={0} max={100} value={form.taxPercent} onChange={(e) => setForm({ ...form, taxPercent: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-stone-300" />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Maks. Diskon Kasir (%)</label>
            <input type="number" min={0} max={100} value={form.maxCashierDiscountPercent} onChange={(e) => setForm({ ...form, maxCashierDiscountPercent: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-stone-300" />
          </div>
        </div>
        <button type="submit" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white font-medium">
          <Save className="w-4 h-4" />
          Simpan Pengaturan
        </button>
      </form>
    </div>
  );
}
