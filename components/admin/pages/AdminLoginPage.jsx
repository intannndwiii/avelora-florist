import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Flower2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Store,
  UserCog,
} from 'lucide-react';
import { ADMIN_DEMO_ACCOUNTS } from '../data/adminMockData';
import { navigateKasir } from '../routes/adminRoutes';

export default function AdminLoginPage({ customerUser, onLoginSuccess, onBackToStorefront }) {
  const [email, setEmail] = useState('admin@avelora.id');
  const [password, setPassword] = useState('aveloraAdmin2026');
  const [rememberSession, setRememberSession] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setErrorMessage('Mohon masukkan email dan kata sandi akun staf AVELORA.');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const matched = ADMIN_DEMO_ACCOUNTS.find(
        (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
      );

      setIsSubmitting(false);

      if (!matched) {
        setErrorMessage(
          'Email atau password tidak sesuai. Pastikan menggunakan akun Admin atau Petugas AVELORA.'
        );
        return;
      }

      onLoginSuccess(
        {
          id: matched.id,
          name: matched.name,
          email: matched.email,
          role: matched.role,
          roleLabel: matched.roleLabel,
          loggedInAt: new Date().toISOString(),
        },
        rememberSession
      );
    }, 280);
  };

  const applyDemoAccount = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setErrorMessage('');
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#FFFFFF] text-[#0F172A] lg:flex-row">
      <style>{`
        @keyframes aveloraFloatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(4deg); }
        }
        @keyframes aveloraFadeSlideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0px); }
        }
      `}</style>

      {/* Left Visual Gradient Panel: Sky Blue -> Pastel/Coral Pink */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-[#7DD3FC]/45 to-[#FBCFE8] px-6 py-8 sm:px-12 sm:py-12 lg:w-[48%] lg:px-14">
        {/* Decorative floating orbs & petals */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#172554]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#F43F5E]/35 blur-3xl" />

        {/* Floating vector bouquet accent */}
        <div
          className="pointer-events-none absolute right-8 top-24 hidden opacity-85 lg:block"
          style={{ animation: 'aveloraFloatSlow 5.5s ease-in-out infinite' }}
        >
          <svg viewBox="0 0 160 160" className="h-36 w-36 drop-shadow-lg" aria-hidden="true">
            <circle cx="58" cy="46" r="14" fill="#F43F5E" />
            <circle cx="88" cy="40" r="16" fill="#FB7185" />
            <circle cx="108" cy="58" r="13" fill="#F43F5E" />
            <circle cx="74" cy="60" r="15" fill="#FBCFE8" />
            <circle cx="86" cy="44" r="5" fill="#FEF08A" />
            <path d="M48 72 L116 72 L82 138 Z" fill="#172554" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
            <path d="M56 76 L92 104 L82 138 Z" fill="#F43F5E" />
            <circle cx="82" cy="108" r="6" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#172554] text-white shadow-md">
              <Flower2 className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#0F172A]">
                AVELORA
              </p>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1E3A8A]">
                Studio Workspace Portal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToStorefront}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-bold text-[#0F172A] shadow-sm backdrop-blur-md transition hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#1E3A8A]" />
            Ke Toko 3D
          </button>
        </div>

        {/* Center Pitch */}
        <div
          className="relative z-10 my-8 lg:my-0"
          style={{ animation: 'aveloraFadeSlideUp 0.55s ease-out both' }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/80 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#F43F5E] shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#172554]" />
            Semua Bisa Dibuketkan
          </span>

          <h1 className="font-display mt-4 text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl lg:text-[42px]">
            Kelola Studio Buket Lebih Cerah, Rapi &amp; Real-Time.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#334155]">
            Satu portal untuk <strong className="text-[#1E3A8A]">Super Admin</strong> dan{' '}
            <strong className="text-[#F43F5E]">Florist Studio</strong> — pantau produksi custom
            buket, validasi stok otomatis, resi pengiriman, hingga pengembalian barang.
          </p>

          {/* Glassmorphism Role Summary Cards */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_12px_30px_rgba(2,132,199,0.08)] backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#1E3A8A]">
                <ShieldCheck className="h-4 w-4 text-[#1E3A8A]" />
                Super Admin
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569]">
                Dashboard omzet, 10 kategori, verifikasi QRIS, retur komplain &amp; laporan lengkap.
              </p>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_12px_30px_rgba(236,72,153,0.08)] backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#F43F5E]">
                <Flower2 className="h-4 w-4 text-[#F43F5E]" />
                Petugas Florist
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569]">
                Workspace Produksi khusus papan antrean buket, kartu ucapan &amp; pantauan stok bahan.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <p className="relative z-10 text-xs font-medium text-[#475569]">
          © 2026 AVELORA Florist &amp; Gift Studio • Kemang, Jakarta Selatan
        </p>
      </div>

      {/* Right Login Card Panel: Crisp Pure White */}
      <div className="flex flex-1 items-center justify-center bg-[#FFFFFF] px-5 py-10 sm:px-10">
        <div
          className="w-full max-w-md rounded-3xl border border-[#EFF6FF] bg-white p-6 shadow-[0_24px_60px_rgba(56,189,248,0.12)] sm:p-8"
          style={{ animation: 'aveloraFadeSlideUp 0.65s ease-out both' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F43F5E]">
                Autentikasi Staf
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0F172A]">
                Masuk Studio AVELORA
              </h2>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#172554]/15 to-[#F43F5E]/20 text-[#1E3A8A]">
              <Lock className="h-5 w-5" />
            </div>
          </div>

          {customerUser && (
            <div className="mt-4 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-2.5 text-xs text-[#0369A1]">
              Saat ini sesi pelanggan <strong>{customerUser.email}</strong> aktif. Login di sini akan
              membuka workspace staf sesuai peran akun.
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-2xl border border-[#FBCFE8] bg-[#FFF1F2] px-3.5 py-3 text-xs font-semibold text-[#BE185D]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F5E]" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-bold text-[#334155]"
              >
                Email Akun Staf
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#172554]" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@avelora.id atau florist@avelora.id"
                  className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] py-3 pl-10 pr-4 text-sm font-medium text-[#0F172A] outline-none transition focus:border-[#172554] focus:bg-white focus:ring-4 focus:ring-[#172554]/20"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-bold text-[#334155]"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F43F5E]" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] py-3 pl-10 pr-11 text-sm font-medium text-[#0F172A] outline-none transition focus:border-[#F43F5E] focus:bg-white focus:ring-4 focus:ring-[#F43F5E]/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#64748B] hover:text-[#1E3A8A]"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[#475569]">
                <input
                  type="checkbox"
                  checked={rememberSession}
                  onChange={(e) => setRememberSession(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#1E3A8A] focus:ring-[#172554]"
                />
                Ingat sesi kerja saya
              </label>
              <button
                type="button"
                onClick={() => navigateKasir('/kasir/login')}
                className="font-bold text-[#1E3A8A] hover:text-[#F43F5E] hover:underline"
              >
                Portal Kasir →
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#172554] to-[#F43F5E] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(56,189,248,0.28)] transition hover:scale-[1.01] hover:brightness-105 disabled:opacity-60"
            >
              {isSubmitting ? 'Memverifikasi akun studio...' : 'Masuk ke Workspace AVELORA'}
            </button>
          </form>

          {/* Demo Accounts Quick-Fill Cards */}
          <div className="mt-7 border-t border-[#F1F5F9] pt-5">
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <UserCog className="h-3.5 w-3.5 text-[#172554]" />
              Akun Demo Uji Coba (Klik untuk Isi Otomatis)
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ADMIN_DEMO_ACCOUNTS.filter((a) => a.role !== 'kasir').map((acc) => {
                const isSelected = email.toLowerCase() === acc.email.toLowerCase();
                const isFlorist = acc.role === 'petugas';
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => applyDemoAccount(acc)}
                    className={`rounded-2xl border p-3 text-left transition ${
                      isSelected
                        ? isFlorist
                          ? 'border-[#F43F5E] bg-[#FFF1F2] shadow-sm'
                          : 'border-[#172554] bg-[#F0F9FF] shadow-sm'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#BAE6FD] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-xs font-extrabold ${
                          isFlorist ? 'text-[#F43F5E]' : 'text-[#1E3A8A]'
                        }`}
                      >
                        {acc.roleLabel}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isFlorist ? 'bg-[#F43F5E]' : 'bg-[#172554]'
                        }`}
                      />
                    </div>
                    <p className="mt-1 truncate text-[11px] font-semibold text-[#0F172A]">
                      {acc.email}
                    </p>
                    <p className="text-[10px] text-[#64748B]">PW: {acc.password}</p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => navigateKasir('/kasir/login')}
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[#BAE6FD] bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#1E3A8A] transition hover:border-[#F43F5E] hover:bg-[#FFF1F2] hover:text-[#F43F5E]"
            >
              <Store className="h-3.5 w-3.5" />
              Buka Halaman Login Khusus Kasir (kasir@avelora.id)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
