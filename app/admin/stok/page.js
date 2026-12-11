'use client';

import { useEffect, useState } from 'react';
import { SlidersHorizontal, Check, X } from 'lucide-react';

export default function AdminStokPage() {
  const [data, setData] = useState({ products: [], movements: [], opnames: [] });
  const [tab, setTab] = useState('all'); // all | low | out | movements | opname
  const [adjForm, setAdjForm] = useState({ productId: '', newStock: '', minStock: '', reason: '' });

  async function load() {
    const res = await fetch('/api/admin/stock');
    const d = await res.json();
    setData(d);
    if (d.products?.length && !adjForm.productId) {
      setAdjForm((f) => ({ ...f, productId: String(d.products[0].id) }));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdjust(e) {
    e.preventDefault();
    const res = await fetch('/api/admin/stock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'adjust', ...adjForm }),
    });
    if (res.ok) {
      setAdjForm((f) => ({ ...f, newStock: '', reason: '' }));
      load();
    }
  }

  async function handleOpname(opnameId, action) {
    await fetch('/api/admin/stock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, opnameId }),
    });
    load();
  }

  const filteredProducts = (data.products || []).filter((p) => {
    if (tab === 'low') return p.stock > 0 && p.stock <= p.minStock;
    if (tab === 'out') return p.stock <= 0;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Stok</h1>
        <p className="text-sm text-stone-500">Pantau stok, penyesuaian stok, riwayat mutasi, dan persetujuan stok opname</p>
      </div>

      <form onSubmit={handleAdjust} className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-5 gap-3">
        <select value={adjForm.productId} onChange={(e) => setAdjForm({ ...adjForm, productId: e.target.value })} className="px-3 py-2 rounded-xl border border-stone-300 text-sm">
          {(data.products || []).map((p) => (
            <option key={p.id} value={p.id}>{p.name} (Stok: {p.stock})</option>
          ))}
        </select>
        <input required type="number" value={adjForm.newStock} onChange={(e) => setAdjForm({ ...adjForm, newStock: e.target.value })} placeholder="Stok Baru *" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input type="number" value={adjForm.minStock} onChange={(e) => setAdjForm({ ...adjForm, minStock: e.target.value })} placeholder="Stok Min (opsional)" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input value={adjForm.reason} onChange={(e) => setAdjForm({ ...adjForm, reason: e.target.value })} placeholder="Alasan penyesuaian" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium">
          <SlidersHorizontal className="w-4 h-4" />
          Sesuaikan
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'Semua Stok' },
          { id: 'low', label: 'Stok Menipis' },
          { id: 'out', label: 'Stok Habis' },
          { id: 'movements', label: 'Riwayat Perubahan Stok' },
          { id: 'opname', label: 'Persetujuan Stok Opname' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium ${tab === t.id ? 'bg-rose-600 text-white' : 'bg-white border text-stone-600'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {(tab === 'all' || tab === 'low' || tab === 'out') && (
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">SKU</th>
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Kategori</th>
                <th className="px-5 py-3">Stok</th>
                <th className="px-5 py-3">Stok Min</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredProducts.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-3 font-mono text-xs">{p.sku}</td>
                  <td className="px-5 py-3 font-medium">{p.name}</td>
                  <td className="px-5 py-3 text-stone-500">{p.categoryName}</td>
                  <td className="px-5 py-3 font-bold">{p.stock} {p.unit}</td>
                  <td className="px-5 py-3 text-stone-500">{p.minStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'movements' && (
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Tipe</th>
                <th className="px-5 py-3">Perubahan</th>
                <th className="px-5 py-3">Stok Akhir</th>
                <th className="px-5 py-3">Keterangan</th>
                <th className="px-5 py-3">Oleh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {(data.movements || []).map((m) => (
                <tr key={m.id}>
                  <td className="px-5 py-3 font-medium">{m.productName}</td>
                  <td className="px-5 py-3 text-xs">{m.type}</td>
                  <td className="px-5 py-3 font-mono">{m.quantity > 0 ? `+${m.quantity}` : m.quantity}</td>
                  <td className="px-5 py-3 font-semibold">{m.newStock}</td>
                  <td className="px-5 py-3 text-xs text-stone-500">{m.reason}</td>
                  <td className="px-5 py-3 text-xs">{m.userName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'opname' && (
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Sistem</th>
                <th className="px-5 py-3">Aktual</th>
                <th className="px-5 py-3">Selisih</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {(data.opnames || []).length === 0 ? (
                <tr><td colSpan={6} className="px-5 py-6 text-center text-stone-400">Belum ada data stok opname</td></tr>
              ) : (
                data.opnames.map((o) => (
                  <tr key={o.id}>
                    <td className="px-5 py-3 font-medium">{o.productName}</td>
                    <td className="px-5 py-3">{o.systemStock}</td>
                    <td className="px-5 py-3">{o.actualStock}</td>
                    <td className="px-5 py-3 font-mono">{o.difference}</td>
                    <td className="px-5 py-3 text-xs">{o.status}</td>
                    <td className="px-5 py-3 text-right space-x-1">
                      {o.status === 'PENDING' && (
                        <>
                          <button onClick={() => handleOpname(o.id, 'approve_opname')} className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700"><Check className="w-4 h-4" /></button>
                          <button onClick={() => handleOpname(o.id, 'reject_opname')} className="p-1.5 rounded-lg bg-red-50 text-red-700"><X className="w-4 h-4" /></button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
