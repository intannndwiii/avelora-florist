'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function AdminKategoriPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const res = await fetch('/api/admin/categories');
    const data = await res.json();
    setCategories(data.categories || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    await fetch('/api/admin/categories', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editingId, name, description }),
    });
    setName('');
    setDescription('');
    setEditingId(null);
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Hapus kategori ini?')) return;
    const res = await fetch(`/api/admin/categories?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) alert(data.error);
    else load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Kategori</h1>
        <p className="text-sm text-stone-500">Kelola kategori produk toko</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama kategori"
          className="px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Deskripsi kategori"
          className="px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
        />
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium">
          <Plus className="w-4 h-4" />
          {editingId ? 'Update Kategori' : 'Tambah Kategori'}
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">Nama Kategori</th>
              <th className="px-5 py-3">Deskripsi</th>
              <th className="px-5 py-3">Jumlah Produk</th>
              <th className="px-5 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="px-5 py-3 font-medium text-stone-800">{c.name}</td>
                <td className="px-5 py-3 text-stone-500">{c.description || '-'}</td>
                <td className="px-5 py-3">{c.productCount}</td>
                <td className="px-5 py-3 text-right space-x-1">
                  <button
                    onClick={() => {
                      setEditingId(c.id);
                      setName(c.name);
                      setDescription(c.description || '');
                    }}
                    className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(c.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
