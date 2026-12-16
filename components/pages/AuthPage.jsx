'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Flower2, ShieldCheck, Store } from 'lucide-react';
import { navigateAdmin } from '../admin/routes/adminRoutes';

export default function AuthPage({
  initialMode = 'login',
  onAuthSuccess,
  onBackStudio,
}) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = formData.email.trim().toLowerCase();

    // Otomatis arahkan ke Portal Kasir jika email mengandung 'kasir'
    if (cleanEmail.includes('kasir')) {
      navigateAdmin('/kasir/login');
      return;
    }

    // Otomatis arahkan ke Portal Admin/Karyawan jika email mengandung 'admin', 'karyawan', atau 'dimas'
    if (
      cleanEmail.includes('admin') ||
      cleanEmail.includes('karyawan') ||
      cleanEmail.includes('dimas')
    ) {
      navigateAdmin('/admin/login');
      return;
    }

    if (onAuthSuccess) {
      onAuthSuccess({
        name:
          mode === 'register' && formData.name.trim()
            ? formData.name.trim()
            : cleanEmail.split('@')[0] || 'Pelanggan',
        whatsapp: formData.whatsapp.trim() || '0812-9876-5432',
        email: cleanEmail,
        role: 'customer',
        remember: rememberMe,
      });
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-[#EFF6FF] to-[#DBEAFE] px-4 py-12 font-sans select-none">
      {/* Top-left Back to Home Button */}
      <button
        type="button"
        onClick={onBackStudio}
        className="fixed left-5 top-5 z-30 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-4 py-2 text-xs font-semibold text-[#1E3A8A] shadow-sm backdrop-blur-md transition hover:bg-white hover:shadow-md sm:left-8 sm:top-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Beranda</span>
      </button>

      {/* Main Split-Screen Card */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl lg:min-h-[580px] lg:flex-row">
        {/* LEFT SIDE (45%): Clean White Form */}
        <div className="relative z-20 flex w-full flex-col justify-center bg-white px-7 py-10 sm:px-10 lg:w-[45%] lg:py-12">
          {/* Brand Logo */}
          <div className="mb-6 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3A8A] text-white shadow-xs">
              <Flower2 className="h-4 w-4" />
            </span>
            <div>
              <p className="font-serif text-base font-bold tracking-[0.18em] text-[#1E3A8A]">
                AVELORA
              </p>
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Florist &amp; Gift Studio
              </p>
            </div>
          </div>

          {/* Dynamic Heading */}
          <div className="mb-5">
            <h1 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              {mode === 'login' ? 'Masuk ke Studio' : 'Daftar Akun'}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {mode === 'login'
                ? 'Kelola pesanan dan kreasi buket spesialmu'
                : 'Bergabung & rangkai buket impianmu sekarang'}
            </p>
          </div>

          {/* Smooth Tab Switcher */}
          <div className="mb-5 grid grid-cols-2 rounded-full bg-blue-50/70 p-1">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-full py-2 text-xs font-semibold transition-all duration-300 ${
                mode === 'login'
                  ? 'bg-[#1E3A8A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1E3A8A]'
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded-full py-2 text-xs font-semibold transition-all duration-300 ${
                mode === 'register'
                  ? 'bg-[#1E3A8A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1E3A8A]'
              }`}
            >
              Daftar Akun
            </button>
          </div>

          {/* Form with Fade-Slide Transition */}
          <form
            key={mode}
            onSubmit={handleSubmit}
            className="animate-[fadeSlide_0.35s_ease-out] space-y-3"
          >
            {mode === 'register' && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-full border border-blue-100 bg-blue-50/60 px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/10"
                  required
                />
                <input
                  type="tel"
                  placeholder="No. WhatsApp"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full rounded-full border border-blue-100 bg-blue-50/60 px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/10"
                  required
                />
              </div>
            )}

            <input
              type="email"
              placeholder="Alamat Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-full border border-blue-100 bg-blue-50/60 px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/10"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Kata Sandi"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full rounded-full border border-blue-100 bg-blue-50/60 px-4 py-2.5 pr-10 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:bg-white focus:ring-2 focus:ring-[#1E3A8A]/10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#1E3A8A]"
                aria-label="Toggle kata sandi"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                />
                <span>Ingat saya</span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#172554]"
            >
              <span>{mode === 'login' ? 'Masuk ke Studio' : 'Buat Akun Sekarang'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* Portal Pintasan Staf (Kasir, Admin & Karyawan) */}
          <div className="mt-6 border-t border-slate-100 pt-4">
            <p className="mb-2.5 text-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Akses Internal Studio AVELORA
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => navigateAdmin('/kasir/login')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-bold text-[#1E3A8A] transition hover:border-[#1E3A8A] hover:bg-blue-50"
              >
                <Store className="h-3.5 w-3.5" />
                <span>Login Kasir</span>
              </button>
              <button
                type="button"
                onClick={() => navigateAdmin('/admin/login')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-bold text-[#1E3A8A] transition hover:border-[#1E3A8A] hover:bg-blue-50"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Admin &amp; Karyawan</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (55%): Aesthetic Bouquet Visual + Organic Wave Divider */}
        <div className="relative min-h-[280px] w-full overflow-hidden bg-[#1E3A8A] lg:w-[55%]">
          {/* Ken Burns Animated Bouquet Image */}
          <img
            src="/images/bouquets/signature-blush.jpg"
            alt="Avelora Florist & Gift Atelier"
            className="h-full w-full object-cover animate-[kenBurns_22s_ease-in-out_infinite_alternate]"
          />

          {/* Soft Blue-Pastel / Navy Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#1E3A8A]/35 to-[#DBEAFE]/20" />

          {/* Vertical Organic SVG Wave Divider (Desktop) */}
          <svg
            viewBox="0 0 120 800"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -left-1 top-0 z-10 hidden h-full w-20 text-white lg:block animate-[waveFloat_9s_ease-in-out_infinite_alternate]"
            aria-hidden="true"
          >
            <path
              d="M0,0 L70,0 C35,140 105,260 55,400 C15,520 95,660 50,800 L0,800 Z"
              fill="currentColor"
            />
          </svg>

          {/* Bottom-Right Editorial Typography */}
          <div className="absolute bottom-6 right-6 z-20 max-w-xs text-right sm:bottom-8 sm:right-8">
            <p className="font-serif text-2xl font-bold leading-tight tracking-wide text-white drop-shadow-sm sm:text-3xl">
              EVERY BLOOM TELLS A STORY
            </p>
            <p className="mt-1.5 text-[11px] font-medium tracking-[0.2em] text-blue-100 uppercase">
              Avelora Florist &amp; Gift Atelier
            </p>
          </div>
        </div>
      </div>

      {/* Custom Keyframes for Organic Wave, Ken Burns & Fade-Slide */}
      <style jsx>{`
        @keyframes kenBurns {
          0% {
            transform: scale(1) translate(0, 0);
          }
          100% {
            transform: scale(1.08) translate(-1%, -1%);
          }
        }
        @keyframes waveFloat {
          0% {
            transform: translateX(0) scaleY(1);
          }
          100% {
            transform: translateX(-4px) scaleY(1.03);
          }
        }
        @keyframes fadeSlide {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}