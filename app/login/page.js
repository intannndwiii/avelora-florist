'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Lock,
  User,
  LogIn,
  Flower2,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  ShoppingCart,
  Eye,
  EyeOff,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Simpan sesi login staf SPA agar langsung masuk ke Workspace tanpa balik ke /#/admin/login
  function enterSpaWorkspace(email, roleName, displayName) {
    const normalizedRole =
      roleName === 'FLORIST' || roleName === 'PETUGAS' || roleName === 'petugas'
        ? 'petugas'
        : 'admin';
    const sessionPayload = {
      email,
      role: normalizedRole,
      roleLabel: normalizedRole === 'petugas' ? 'Petugas Florist' : 'Super Admin',
      name: displayName,
      loggedInAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem('avelora_admin_session_v1', JSON.stringify(sessionPayload));
      localStorage.setItem('avelora_admin_session', JSON.stringify(sessionPayload));
      localStorage.setItem('avelora_staff_session', JSON.stringify(sessionPayload));
      localStorage.setItem('avelora_auth', JSON.stringify(sessionPayload));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }

    // Arahkan langsung ke workspace utama SPA (bukan /#/admin/login)
    window.location.href = '/#/admin/dashboard';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const cleanId = identifier.trim().toLowerCase();

    try {
      // 1. Login menggunakan akun SPA Admin / Karyawan Florist (@avelora.id)
      if (
        cleanId === 'admin@avelora.id' ||
        cleanId === 'florist@avelora.id' ||
        cleanId === 'kasir@avelora.id'
      ) {
        const validSpa =
          (cleanId === 'admin@avelora.id' && password === 'aveloraAdmin2026') ||
          (cleanId === 'florist@avelora.id' && password === 'florist2026') ||
          (cleanId === 'kasir@avelora.id' && password === 'kasir2026');

        if (!validSpa) {
          setError('Email atau kata sandi akun staf tidak sesuai.');
          setLoading(false);
          return;
        }

        // Jika kasir@avelora.id, login ke sistem POS /kasir menggunakan akun kasir1
        if (cleanId === 'kasir@avelora.id') {
          const resPos = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'kasir1', password: 'kasir123' }),
          });
          if (resPos.ok) {
            router.push('/kasir');
            router.refresh();
            return;
          }
        }

        // Langsung masuk ke workspace Admin / Florist pada SPA utama
        if (cleanId === 'florist@avelora.id') {
          enterSpaWorkspace('florist@avelora.id', 'FLORIST', 'Petugas Florist');
        } else {
          enterSpaWorkspace('admin@avelora.id', 'ADMIN', 'Super Admin Avelora');
        }
        return;
      }

      // 2. Login via API Database POS (kasir1, admin, petugas)
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: identifier.trim(), password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Username/email atau kata sandi salah.');
        setLoading(false);
        return;
      }

      if (data.user?.role === 'KASIR') {
        router.push('/kasir');
        router.refresh();
      } else {
        const role = data.user?.role === 'PETUGAS' ? 'FLORIST' : 'ADMIN';
        enterSpaWorkspace(
          data.user?.email || `${identifier.trim()}@avelora.id`,
          role,
          data.user?.name || 'Staf Avelora'
        );
      }
    } catch {
      setError('Terjadi kesalahan jaringan saat menghubungi server.');
      setLoading(false);
    }
  }

  function fillDemo(userDemo, passDemo) {
    setIdentifier(userDemo);
    setPassword(passDemo);
    setError('');
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white font-sans">
      {/* PANEL KIRI: Studio Workspace Portal */}
      <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#F4F8FF] via-[#E8F0FE] to-[#DCE8FD] p-8 sm:p-12 lg:p-14 overflow-hidden">
        {/* Top Bar Kiri */}
        <div className="flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white shadow-md">
              <Flower2 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-lg font-bold tracking-[0.14em] text-[#0F172A] leading-none">
                AVELORA
              </p>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1E3A8A] mt-1">
                STUDIO WORKSPACE PORTAL
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/90 hover:bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] shadow-xs border border-blue-100 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Ke Toko 3D</span>
          </Link>
        </div>

        {/* Konten Utama Kiri */}
        <div className="my-10 lg:my-0 z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-blue-100 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1E3A8A] shadow-2xs mb-5">
            <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>SEMUA BISA DIBUKETKAN</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F172A] leading-[1.18] tracking-tight">
            Kelola Studio Buket Lebih Cerah, Rapi &amp; Real-Time.
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Satu portal terpadu untuk <strong>Super Admin</strong>, <strong>Petugas Florist</strong>, dan <strong>Kasir POS</strong> — pantau produksi custom buket, transaksi toko, validasi stok otomatis, hingga laporan penjualan.
          </p>

          {/* 3 Kartu Peran Staf */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-white p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] mb-1.5">
                <ShieldCheck className="h-4 w-4 text-[#2563EB] shrink-0" />
                <span>Super Admin</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Dashboard omzet, kelola katalog, verifikasi QRIS, &amp; laporan lengkap.
              </p>
            </div>

            <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-white p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] mb-1.5">
                <Flower2 className="h-4 w-4 text-rose-500 shrink-0" />
                <span>Petugas Florist</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Papan antrean produksi buket, kartu ucapan, &amp; pantauan stok bunga.
              </p>
            </div>

            <div className="rounded-2xl bg-white/90 backdrop-blur-xs border border-white p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] mb-1.5">
                <ShoppingCart className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Kasir POS</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Transaksi langsung di studio, struk belanja, &amp; rekap kas harian.
              </p>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-between text-[11px] font-medium text-slate-500 z-10">
          <span>© 2026 AVELORA Florist &amp; Gift Studio</span>
          <span>Unified Staff Portal</span>
        </div>
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-blue-300/25 blur-3xl" />
      </div>

      {/* PANEL KANAN: Form Autentikasi Terpadu */}
      <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12 bg-white">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-xl shadow-slate-200/50">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-rose-600">
                AUTENTIKASI STAF
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
                Masuk Studio AVELORA
              </h2>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#1E3A8A] border border-blue-100">
              <Lock className="h-5 w-5" />
            </div>
          </div>

          <div className="mb-5 rounded-2xl bg-[#EFF6FF] border border-blue-100 px-4 py-3 text-xs text-[#1E3A8A] leading-relaxed">
            Satu pintu masuk untuk seluruh tim. Sistem akan otomatis mengarahkan ke workspace <strong>Admin</strong>, <strong>Florist</strong>, atau <strong>Kasir POS</strong> sesuai akun.
          </div>

          {error && (
            <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email atau Username Staf
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  suppressHydrationWarning
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="admin@avelora.id / florist@avelora.id / kasir1"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] text-sm font-medium text-slate-800 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  suppressHydrationWarning
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] text-sm font-medium text-slate-800 transition"
                />
                <button
                suppressHydrationWarning
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
                suppressHydrationWarning
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-bold text-sm shadow-md shadow-blue-900/15 transition disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Memproses...' : 'Masuk ke Workspace AVELORA'}</span>
            </button>
          </form>

          {/* 3 Kartu Akun Demo Klik Cepat */}
          <div className="mt-6 pt-5 border-t border-slate-100 space-y-2">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
              AKUN DEMO UJI COBA (KLIK UNTUK ISI OTOMATIS)
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                suppressHydrationWarning
                type="button"
                onClick={() => fillDemo('admin@avelora.id', 'aveloraAdmin2026')}
                className="flex items-start justify-between rounded-2xl border border-blue-200 bg-[#F8FAFC] hover:bg-blue-50/70 p-3 text-left transition"
              >
                <div>
                  <p className="text-xs font-extrabold text-[#1E3A8A]">Super Admin</p>
                  <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                    admin@avelora.id
                  </p>
                  <p className="text-[10px] text-slate-400">PW: aveloraAdmin2026</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#1E3A8A] mt-1" />
              </button>

              <button
                suppressHydrationWarning
                type="button"
                onClick={() => fillDemo('florist@avelora.id', 'florist2026')}
                className="flex items-start justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] hover:bg-rose-50/50 p-3 text-left transition"
              >
                <div>
                  <p className="text-xs font-extrabold text-rose-600">Petugas / Florist</p>
                  <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                    florist@avelora.id
                  </p>
                  <p className="text-[10px] text-slate-400">PW: florist2026</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-rose-500 mt-1" />
              </button>
            </div>

            <button
                suppressHydrationWarning
              type="button"
              onClick={() => fillDemo('kasir1', 'kasir123')}
              className="w-full flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50 px-3.5 py-2.5 text-left transition"
            >
              <div>
                <p className="text-xs font-extrabold text-emerald-800">Kasir POS Studio</p>
                <p className="text-[11px] font-medium text-slate-600">
                  User: <strong>kasir1</strong> • PW: <strong>kasir123</strong>
                </p>
              </div>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                Buka POS →
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}