'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Flower2 } from 'lucide-react';
import { navigateAdmin } from '../admin/routes/adminRoutes';

const CHARACTER_GREETINGS = [
  'Hai! Selamat datang di Avelora Studio 💙',
  'Masuk dulu buat cek pesanan & buket custom-mu!',
  'Bunga segar & wrap biru siap dirangkai hari ini ✨',
];

export default function AuthPage({
  initialMode = 'login',
  onAuthSuccess,
  onBackStudio,
}) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [tapCount, setTapCount] = useState(0);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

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

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerShift({ x: nx * 10, y: ny * 8 });
  };

  const handleCardPointerLeave = () => {
    setPointerShift({ x: 0, y: 0 });
  };

  const activeGreeting = CHARACTER_GREETINGS[tapCount % CHARACTER_GREETINGS.length];

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-[#EFF6FF] to-[#DBEAFE] px-4 py-12 font-sans select-none">
      {/* Top-left Back to Home Button */}
      <button
        type="button"
        onClick={onBackStudio}
        className="fixed left-5 top-5 z-30 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/80 bg-white/85 px-4 py-2 text-xs font-semibold text-[#1E3A8A] shadow-sm backdrop-blur-md transition hover:bg-white hover:shadow-md sm:left-8 sm:top-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Beranda</span>
      </button>

      {/* Main Split-Screen Card */}
      <div
        onPointerMove={handleCardPointerMove}
        onPointerLeave={handleCardPointerLeave}
        className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl lg:min-h-[580px] lg:flex-row"
      >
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
              className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-all duration-300 ${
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
              className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-all duration-300 ${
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
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 transition hover:text-[#1E3A8A]"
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
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] py-3 text-xs font-bold text-white shadow-md transition hover:brightness-110"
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

        {/* RIGHT SIDE (55%): Biru Segar + Karakter Florist Hidup + Organic Wave Divider */}
        <div className="relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-6 text-white lg:min-h-[580px] lg:w-[55%] lg:p-8">
          {/* Cahaya Biru Dekoratif */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#60A5FA]/25 blur-3xl animate-[pulseGlow_5s_ease-in-out_infinite_alternate]" />
          <div className="pointer-events-none absolute bottom-12 left-10 h-52 w-52 rounded-full bg-[#38BDF8]/20 blur-3xl animate-[pulseGlow_6s_ease-in-out_infinite_alternate]" />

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

          {/* Badge Kecil di Atas */}
          <div className="relative z-20 flex items-center justify-end gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11px] font-semibold text-sky-100 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-sky-200" />
              <span>Klik karakter florist untuk menyapa</span>
            </span>
          </div>

          {/* KARAKTER FLORIST & BUKET BIRU HIDUP */}
          <div className="relative z-20 my-auto flex flex-col items-center justify-center py-2">
            {/* Balon Sapaan Interaktif */}
            <div
              key={tapCount}
              className="mb-2 max-w-xs animate-[fadeSlide_0.3s_ease-out] rounded-2xl border border-sky-200/50 bg-[#0F172A]/80 px-4 py-2 text-center text-xs font-semibold text-sky-100 shadow-lg backdrop-blur-xs"
            >
              {activeGreeting}
            </div>

            <button
              type="button"
              onClick={() => setTapCount((c) => c + 1)}
              aria-label="Karakter Florist Avelora"
              style={{
                transform: `translate3d(${pointerShift.x}px, ${pointerShift.y}px, 0)`,
              }}
              className="group relative cursor-pointer rounded-3xl p-2 transition-transform duration-200 ease-out focus:outline-none"
            >
              <svg
                key={tapCount}
                viewBox="0 0 240 230"
                className="h-44 w-44 drop-shadow-[0_16px_26px_rgba(15,23,42,0.45)] animate-[charBounceTap_0.45s_ease-out] sm:h-52 sm:w-52"
                role="img"
                aria-label="Ilustrasi karakter florist dengan buket biru"
              >
                {/* Bintang & Kelopak Melayang */}
                <circle
                  cx="42"
                  cy="48"
                  r="4.5"
                  fill="#BAE6FD"
                  className="animate-[twinkle_2.4s_ease-in-out_infinite]"
                />
                <path
                  d="M196 42 L199 49 L206 52 L199 55 L196 62 L193 55 L186 52 L193 49 Z"
                  fill="#93C5FD"
                  className="animate-[twinkle_3s_ease-in-out_infinite_0.6s]"
                />
                <circle
                  cx="204"
                  cy="128"
                  r="3.5"
                  fill="#E0F2FE"
                  className="animate-[twinkle_2.8s_ease-in-out_infinite_1s]"
                />

                {/* Grup Karakter Berayun Halus */}
                <g className="animate-[charFloat_3.4s_ease-in-out_infinite]">
                  {/* Badan & Apron Biru */}
                  <path
                    d="M84 146 Q120 132 156 146 L166 206 Q120 216 74 206 Z"
                    fill="#EFF6FF"
                  />
                  <path
                    d="M92 152 L148 152 L154 206 Q120 214 86 206 Z"
                    fill="#3B82F6"
                  />
                  {/* Saku Apron */}
                  <path
                    d="M104 176 H136 V194 Q120 200 104 194 Z"
                    fill="#1D4ED8"
                  />

                  {/* Kepala */}
                  <circle cx="120" cy="96" r="34" fill="#FDE6D8" />

                  {/* Rambut Biru Navy Estetik */}
                  <path
                    d="M84 94 C84 56, 156 56, 156 94 C156 80, 145 72, 120 72 C95 72, 84 80, 84 94 Z"
                    fill="#172554"
                  />
                  <circle cx="85" cy="98" r="9" fill="#172554" />
                  <circle cx="155" cy="98" r="9" fill="#172554" />

                  {/* Pita Biru di Kepala */}
                  <path
                    d="M142 66 L154 58 L152 70 Z"
                    fill="#93C5FD"
                  />
                  <path
                    d="M142 66 L132 58 L134 70 Z"
                    fill="#60A5FA"
                  />

                  {/* Mata Berkedip Halus */}
                  <g className="animate-[eyeBlink_4.2s_ease-in-out_infinite]">
                    <circle cx="107" cy="98" r="3.6" fill="#0F172A" />
                    <circle cx="133" cy="98" r="3.6" fill="#0F172A" />
                    <circle cx="108.2" cy="96.6" r="1.2" fill="#FFFFFF" />
                    <circle cx="134.2" cy="96.6" r="1.2" fill="#FFFFFF" />
                  </g>

                  {/* Pipi Merona & Senyum Ramah */}
                  <ellipse cx="97" cy="106" rx="5.5" ry="3" fill="#93C5FD" opacity="0.7" />
                  <ellipse cx="143" cy="106" rx="5.5" ry="3" fill="#93C5FD" opacity="0.7" />
                  <path
                    d="M112 109 Q120 116 128 109"
                    stroke="#0F172A"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Buket Bunga Biru di Pelukan */}
                  <g transform="translate(88, 128)">
                    {/* Wrap Kertas Biru */}
                    <polygon points="8,24 56,24 32,74" fill="#DBEAFE" />
                    <polygon points="14,24 50,24 32,68" fill="#93C5FD" />
                    {/* Pita */}
                    <rect x="26" y="46" width="12" height="6" rx="3" fill="#1E3A8A" />
                    {/* Bunga-bunga */}
                    <circle cx="18" cy="18" r="10" fill="#FFFFFF" />
                    <circle cx="18" cy="18" r="4" fill="#2563EB" />
                    <circle cx="32" cy="12" r="11" fill="#E0F2FE" />
                    <circle cx="32" cy="12" r="4.5" fill="#1D4ED8" />
                    <circle cx="46" cy="18" r="10" fill="#FFFFFF" />
                    <circle cx="46" cy="18" r="4" fill="#2563EB" />
                  </g>
                </g>
              </svg>
            </button>
          </div>

          {/* Bottom-Right Editorial Typography */}
          <div className="relative z-20 max-w-xs self-end text-right">
            <p className="font-serif text-2xl font-bold leading-tight tracking-wide text-white drop-shadow-sm sm:text-3xl">
              EVERY BLOOM TELLS A STORY
            </p>
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-blue-100">
              Avelora Florist &amp; Gift Atelier
            </p>
          </div>
        </div>
      </div>

      {/* Custom Keyframes */}
      <style jsx>{`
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
        @keyframes charFloat {
          0%,
          100% {
            transform: translateY(0px) rotate(-0.8deg);
          }
          50% {
            transform: translateY(-7px) rotate(1deg);
          }
        }
        @keyframes charBounceTap {
          0% {
            transform: scale(0.95);
          }
          55% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }
        @keyframes eyeBlink {
          0%,
          92%,
          100% {
            transform: scaleY(1);
          }
          96% {
            transform: scaleY(0.12);
          }
        }
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.45;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }
        @keyframes pulseGlow {
          0% {
            opacity: 0.55;
            transform: scale(0.96);
          }
          100% {
            opacity: 0.9;
            transform: scale(1.06);
          }
        }
      `}</style>
    </div>
  );
}