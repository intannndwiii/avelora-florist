'use client';

import { useEffect, useState } from 'react';
import { User, KeyRound, Activity } from 'lucide-react';

const ACTIVITY_LABELS = {
  CREATE_SALE: 'Transaksi',
  LOGIN: 'Login',
  LOGOUT: 'Logout',
  CREATE_RETURN: 'Retur',
  UPDATE_PROFILE: 'Update Profil',
  CHANGE_PASSWORD: 'Ganti Password',
};

function formatActivityLabel(action) {
  return ACTIVITY_LABELS[action] || String(action || '').replace(/_/g, ' ');
}

function formatWIBDateTime(value) {
  if (!value) return '-';
  const raw = String(value).trim();
  const isoCandidate = raw.includes('T')
    ? raw
    : raw.replace(' ', 'T') + (raw.endsWith('Z') ? '' : 'Z');
  const parsed = new Date(isoCandidate);
  if (Number.isNaN(parsed.getTime())) return raw;
  return (
    new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(parsed) + ' WIB'
  );
}

export default function ProfilKasirPage() {
  const [user, setUser] = useState(null);
  const [activities, setActivities] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState(null);

  async function loadProfile() {
    const res = await fetch('/api/auth/me');
    const data = await res.json();
    if (data.user) {
      setUser(data.user);
      setName(data.user.name || '');
      setPhone(data.user.phone || '');
      setEmail(data.user.email || '');
      setActivities(data.activities || []);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  async function handleSaveProfile(e) {
    e.preventDefault();
    setMsg(null);
    const res = await fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, email }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg({ type: 'error', text: data.error });
    } else {
      setMsg({ type: 'success', text: 'Profil berhasil diperbarui.' });
      loadProfile();
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    setMsg(null);
    const res = await fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'change_password', currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg({ type: 'error', text: data.error });
    } else {
      setMsg({ type: 'success', text: 'Password berhasil diubah.' });
      setCurrentPassword('');
      setNewPassword('');
      loadProfile();
    }
  }

  if (!user) {
    return <div className="py-12 text-center text-sm text-stone-500">Memuat profil...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Profil Kasir</h1>
        <p className="text-sm text-stone-500">Kelola informasi akun dan pantau aktivitas Anda</p>
      </div>

      {msg && (
        <div
          className={`p-3 rounded-xl text-xs font-medium ${
            msg.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
          }`}
        >
          {msg.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveProfile}
          className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-4"
        >
          <h2 className="font-semibold text-stone-800 flex items-center gap-2">
            <User className="w-4 h-4 text-rose-600" />
            Informasi Profil
          </h2>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Username</label>
            <input
              type="text"
              disabled
              value={user.username}
              className="w-full px-3.5 py-2 rounded-xl bg-stone-100 border border-stone-200 text-sm text-stone-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Nama Lengkap</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">No. Telepon</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium"
          >
            Simpan Profil
          </button>
        </form>

        <form
          onSubmit={handleChangePassword}
          className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm space-y-4"
        >
          <h2 className="font-semibold text-stone-800 flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-rose-600" />
            Ubah Password
          </h2>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Password Lama</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Password Baru</label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-900 text-white text-sm font-medium"
          >
            Ubah Password
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center gap-2">
          <Activity className="w-4 h-4 text-rose-600" />
          <h2 className="font-semibold text-stone-800">Aktivitas Terbaru Anda</h2>
        </div>
        <div className="divide-y divide-stone-100">
          {activities.length === 0 ? (
            <p className="px-5 py-6 text-center text-sm text-stone-400">Belum ada aktivitas</p>
          ) : (
            activities.map((a) => (
              <div key={a.id} className="px-5 py-3 flex items-center justify-between text-sm">
                <div>
                  <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#1E3A8A]">
                    {formatActivityLabel(a.action)}
                  </span>
                  {a.details && <span className="text-stone-500 ml-2">— {a.details}</span>}
                </div>
                <span className="text-xs whitespace-nowrap text-stone-400">
                  {formatWIBDateTime(a.createdAt)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
