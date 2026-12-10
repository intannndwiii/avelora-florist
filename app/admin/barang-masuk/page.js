'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';

export default function AdminBarangMasukPage() {
  const [data, setData] = useState({ items: [], products: [], suppliers: [] });
  const [form, setForm] = useState({ referenceNo: '', supplierId: '', productId: '', quantity: '', buyPrice: '', proofUrl: '' });

  async function load() {
    const res = await fetch('/api/admin/stock-in');
    const d = await res.json();
    setData(d);
    if (d.products?.length && !form.productId) {
      setForm((f) => ({
        ...f,
        productId: String(d.products[0].id),
        supplierId: d.suppliers?.[0] ? String(d.suppliers[0].id) : '',
      }));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/admin/stock-in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm((f) => ({ ...f, referenceNo: '', quantity: '', buyPrice: '', proofUrl: '' }));
      load();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Barang Masuk</h1>
        <p className="text-sm text-stone-500">Catat pembelian dan penerimaan barang dari supplier</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <input value={form.referenceNo} onChange={(e) => setForm({ ...form, referenceNo: e.target.value })} placeholder="No. Nota" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <select value={form.supplierId} onChange={(e) => setForm({ ...form, supplierId: e.target.value })} className="px-3 py-2 rounded-xl border border-stone-300 text-sm">
          <option value="">Pilih Supplier</option>
          {(data.suppliers || []).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })} className="px-3 py-2 rounded-xl border border-stone-300 text-sm">
          {(data.products || []).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <input required type="number" min={1} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="Jumlah *" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input type="number" value={form.buyPrice} onChange={(e) => setForm({ ...form, buyPrice: e.target.value })} placeholder="Harga Beli" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium">
          <Plus className="w-4 h-4" />
          Catat Masuk
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">No. Nota</th>
              <th className="px-5 py-3">Produk</th>
              <th className="px-5 py-3">Supplier</th>
              <th className="px-5 py-3">Qty</th>
              <th className="px-5 py-3">Total Biaya</th>
              <th className="px-5 py-3">Tanggal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {(data.items || []).map((i) => (
              <tr key={i.id}>
                <td className="px-5 py-3 font-mono text-xs">{i.referenceNo}</td>
                <td className="px-5 py-3 font-medium">{i.productName}</td>
                <td className="px-5 py-3 text-stone-500">{i.supplierName || '-'}</td>
                <td className="px-5 py-3 font-semibold text-emerald-700">+{i.quantity}</td>
                <td className="px-5 py-3">Rp {Number(i.totalCost || 0).toLocaleString('id-ID')}</td>
                <td className="px-5 py-3 text-xs text-stone-500">{i.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
