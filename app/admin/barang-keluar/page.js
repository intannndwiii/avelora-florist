'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';

export default function AdminBarangKeluarPage() {
  const [data, setData] = useState({ items: [], products: [] });
  const [form, setForm] = useState({ productId: '', quantity: '', reasonType: 'RUSAK', notes: '' });

  async function load() {
    const res = await fetch('/api/admin/stock-out');
    const d = await res.json();
    setData(d);
    if (d.products?.length && !form.productId) {
      setForm((f) => ({ ...f, productId: String(d.products[0].id) }));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/admin/stock-out', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const d = await res.json();
    if (!res.ok) alert(d.error);
    else {
      setForm((f) => ({ ...f, quantity: '', notes: '' }));
      load();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Barang Keluar</h1>
        <p className="text-sm text-stone-500">Catat barang rusak, hilang, kedaluwarsa, atau kebutuhan internal</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-5 gap-3">
        <select value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} className="px-3 py-2 rounded-xl border border-stone-300 text-sm">
          {(data.products || []).map((p) => <option key={p.id} value={p.id}>{p.name} (Stok: {p.stock})</option>)}
        </select>
        <input required type="number" min={1} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="Jumlah *" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <select value={form.reasonType} onChange={(e) => setForm({ ...form, reasonType: e.target.value })} className="px-3 py-2 rounded-xl border border-stone-300 text-sm">
          <option value="RUSAK">Barang Rusak</option>
          <option value="HILANG">Barang Hilang</option>
          <option value="KEDALUWARSA">Kedaluwarsa</option>
          <option value="INTERNAL">Kebutuhan Internal</option>
        </select>
        <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Keterangan" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium">
          <Plus className="w-4 h-4" />
          Catat Keluar
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">Produk</th>
              <th className="px-5 py-3">Qty</th>
              <th className="px-5 py-3">Alasan</th>
              <th className="px-5 py-3">Keterangan</th>
              <th className="px-5 py-3">Oleh</th>
              <th className="px-5 py-3">Tanggal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {(data.items || []).map((i) => (
              <tr key={i.id}>
                <td className="px-5 py-3 font-medium">{i.productName}</td>
                <td className="px-5 py-3 font-semibold text-red-600">-{i.quantity}</td>
                <td className="px-5 py-3 text-xs font-medium">{i.reasonType}</td>
                <td className="px-5 py-3 text-stone-500">{i.notes || '-'}</td>
                <td className="px-5 py-3 text-xs">{i.userName}</td>
                <td className="px-5 py-3 text-xs text-stone-500">{i.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
