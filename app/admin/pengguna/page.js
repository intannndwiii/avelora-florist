'use client';

import { useEffect, useState } from 'react';
import { Plus, Power, Trash2 } from 'lucide-react';

export default function AdminPenggunaPage() {
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [form, setForm] = useState({ username: '', name: '', password: '', role: 'KASIR', phone: '', email: '' });

  async function load() {
    const res = await fetch('/api/admin/users');
    const data = await res.json();
    setUsers(data.users || []);
    setActivities(data.activities || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) alert(data.error);
    else {
      setForm({ username: '', name: '', password: '', role: 'KASIR', phone: '', email: '' });
      load();
    }
  }

  async function toggleActive(u) {
    await fetch('/api/admin/users', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: u.id, toggleActive: !u.isActive }),
    });
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Hapus pengguna ini?')) return;
    const res = await fetch(`/api/admin/users?id=${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) alert(data.error);
    else load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Pengguna</h1>
        <p className="text-sm text-stone-500">Kelola akun Admin, Petugas Gudang, dan Kasir</p>
      </div>

      <form onSubmit={handleCreate} className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <input required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Username *" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama Lengkap *" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password *" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="px-3 py-2 rounded-xl border border-stone-300 text-sm">
          <option value="KASIR">KASIR</option>
          <option value="PETUGAS">PETUGAS</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Telepon" className="px-3 py-2 rounded-xl border border-stone-300 text-sm" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium">
          <Plus className="w-4 h-4" />
          Tambah
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">Username</th>
              <th className="px-5 py-3">Nama</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3 font-mono text-xs">{u.username}</td>
                <td className="px-5 py-3 font-medium text-stone-800">{u.name}</td>
                <td className="px-5 py-3"><span className="px-2 py-0.5 rounded-full text-xs bg-stone-100 font-medium">{u.role}</span></td>
                <td className="px-5 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {u.isActive ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="px-5 py-3 text-right space-x-1">
                  <button onClick={() => toggleActive(u)} className="p-1.5 rounded-lg hover:bg-stone-100 text-amber-600"><Power className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(u.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200 font-semibold text-stone-800">Aktivitas Pengguna</div>
        <div className="divide-y divide-stone-100 max-h-64 overflow-y-auto">
          {activities.map((a) => (
            <div key={a.id} className="px-5 py-2.5 flex justify-between text-xs">
              <div><span className="font-semibold">{a.userName}</span> — {a.action} ({a.details})</div>
              <span className="text-stone-400">{a.createdAt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
