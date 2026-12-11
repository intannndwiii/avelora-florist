'use client';

import { useEffect, useState } from 'react';
import { Plus, Search, Edit2, Trash2, Power, X } from 'lucide-react';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function AdminProdukPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    sku: '',
    barcode: '',
    name: '',
    categoryId: '',
    buyPrice: '',
    sellPrice: '',
    unit: 'pcs',
    stock: '0',
    minStock: '5',
    imageUrl: '',
  });
  const [msg, setMsg] = useState(null);

  async function load() {
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (categoryId) p.set('categoryId', categoryId);
    const res = await fetch(`/api/admin/products?${p.toString()}`);
    const data = await res.json();
    setProducts(data.products || []);
    setCategories(data.categories || []);
  }

  useEffect(() => {
    load();
  }, [q, categoryId]);

  function openCreate() {
    setEditing(null);
    setForm({
      sku: '',
      barcode: '',
      name: '',
      categoryId: categories[0]?.id || '',
      buyPrice: '',
      sellPrice: '',
      unit: 'pcs',
      stock: '0',
      minStock: '5',
      imageUrl: '',
    });
    setModalOpen(true);
  }

  function openEdit(p) {
    setEditing(p);
    setForm({
      sku: p.sku,
      barcode: p.barcode || '',
      name: p.name,
      categoryId: String(p.categoryId),
      buyPrice: String(p.buyPrice),
      sellPrice: String(p.sellPrice),
      unit: p.unit,
      stock: String(p.stock),
      minStock: String(p.minStock),
      imageUrl: p.imageUrl || '',
    });
    setModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);
    const method = editing ? 'PUT' : 'POST';
    const body = editing ? { ...form, id: editing.id } : form;
    const res = await fetch('/api/admin/products', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg({ type: 'error', text: data.error });
    } else {
      setModalOpen(false);
      load();
    }
  }

  async function toggleActive(p) {
    await fetch('/api/admin/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: p.id, toggleActive: !p.isActive }),
    });
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Yakin ingin menghapus produk ini?')) return;
    const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) alert(data.error);
    else load();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Manajemen Data Produk</h1>
          <p className="text-sm text-stone-500">Tambah, edit, aktifkan/nonaktifkan, dan kelola harga produk</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Tambah Produk
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari nama, SKU, atau barcode..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm"
          />
        </div>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm"
        >
          <option value="">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">SKU / Barcode</th>
                <th className="px-4 py-3">Nama Produk</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Harga Beli</th>
                <th className="px-4 py-3">Harga Jual</th>
                <th className="px-4 py-3">Stok</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/60">
                  <td className="px-4 py-3 font-mono text-xs">
                    <div>{p.sku}</div>
                    <div className="text-stone-400">{p.barcode || '-'}</div>
                  </td>
                  <td className="px-4 py-3 font-medium text-stone-800">{p.name}</td>
                  <td className="px-4 py-3 text-stone-600">{p.categoryName}</td>
                  <td className="px-4 py-3 text-stone-600">{formatRp(p.buyPrice)}</td>
                  <td className="px-4 py-3 font-semibold text-rose-600">{formatRp(p.sellPrice)}</td>
                  <td className="px-4 py-3">
                    {p.stock} {p.unit}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        p.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {p.isActive ? 'Aktif' : 'Nonaktif'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => toggleActive(p)} className="p-1.5 rounded-lg hover:bg-stone-100 text-amber-600">
                      <Power className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-semibold text-stone-800">{editing ? 'Edit Produk' : 'Tambah Produk'}</h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-stone-400" />
              </button>
            </div>
            {msg && <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs">{msg.text}</div>}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-medium mb-1">SKU *</label>
                <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Barcode</label>
                <input value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium mb-1">Nama Produk *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium mb-1">Kategori *</label>
                <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300">
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Harga Beli</label>
                <input type="number" value={form.buyPrice} onChange={(e) => setForm({ ...form, buyPrice: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Harga Jual *</label>
                <input type="number" required value={form.sellPrice} onChange={(e) => setForm({ ...form, sellPrice: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Satuan</label>
                <input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Stok Minimum</label>
                <input type="number" value={form.minStock} onChange={(e) => setForm({ ...form, minStock: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
              </div>
              {!editing && (
                <div>
                  <label className="block text-xs font-medium mb-1">Stok Awal</label>
                  <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-stone-300" />
                </div>
              )}
              <div className="col-span-2 pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border text-stone-600">Batal</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-rose-600 text-white font-medium">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
