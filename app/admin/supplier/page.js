'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function AdminSupplierPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [history, setHistory] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', address: '', phone: '', email: '' });

  async function load() {
    const res = await fetch('/api/admin/suppliers');
    const data = await res.json();
    setSuppliers(data.suppliers || []);
    setHistory(data.history || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const method = form.id ? 'PUT' : 'POST';
    await fetch('/api/admin/suppliers', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ id: null, name: '', address: '', phone: '', email: '' });
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Hapus supplier ini?')) return;
    await fetch(`/api/admin/suppliers?id=${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Supplier</h1>
        <p className="text-sm text-stone-500">Kelola data supplier dan pantau riwayat pembelian</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama Supplier *" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Alamat" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="No. Telepon" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium">
          <Plus className="w-4 h-4" />
          {form.id ? 'Update' : 'Tambah'}
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">Nama Supplier</th>
              <th className="px-5 py-3">Alamat</th>
              <th className="px-5 py-3">Telepon</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {suppliers.map((s) => (
              <tr key={s.id}>
                <td className="px-5 py-3 font-medium text-stone-800">{s.name}</td>
                <td className="px-5 py-3 text-stone-500">{s.address || '-'}</td>
                <td className="px-5 py-3 text-stone-500">{s.phone || '-'}</td>
                <td className="px-5 py-3 text-stone-500">{s.email || '-'}</td>
                <td className="px-5 py-3 text-right space-x-1">
                  <button onClick={() => setForm(s)} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200 font-semibold text-stone-800">Riwayat Pembelian dari Supplier</div>
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">No. Ref</th>
              <th className="px-5 py-3">Supplier</th>
              <th className="px-5 py-3">Produk</th>
              <th className="px-5 py-3">Qty</th>
              <th className="px-5 py-3">Total Biaya</th>
              <th className="px-5 py-3">Tanggal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {history.length === 0 ? (
              <tr><td colSpan={6} className="px-5 py-6 text-center text-stone-400">Belum ada riwayat pembelian</td></tr>
            ) : (
              history.map((h) => (
                <tr key={h.id}>
                  <td className="px-5 py-3 font-mono text-xs">{h.referenceNo}</td>
                  <td className="px-5 py-3">{h.supplierName || '-'}</td>
                  <td className="px-5 py-3 font-medium">{h.productName}</td>
                  <td className="px-5 py-3">{h.quantity}</td>
                  <td className="px-5 py-3">Rp {Number(h.totalCost || 0).toLocaleString('id-ID')}</td>
                  <td className="px-5 py-3 text-xs text-stone-500">{h.createdAt}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
