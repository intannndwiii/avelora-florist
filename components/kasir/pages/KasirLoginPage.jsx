import { useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Eye,
  EyeOff,
  Flower2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { ADMIN_DEMO_ACCOUNTS } from '../../admin/data/adminMockData';
import { navigateAdmin } from '../../admin/routes/adminRoutes';

function getAvailableStaffAccounts() {
  try {
    const raw = localStorage.getItem('avelora_admin_store_v2');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed?.staffAccounts) && parsed.staffAccounts.length > 0) {
        return parsed.staffAccounts;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return ADMIN_DEMO_ACCOUNTS;
}

export default function KasirLoginPage({
  customerUser,
  onLoginSuccess,
  onBackToStorefront,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const demoKasir =
    ADMIN_DEMO_ACCOUNTS.find((a) => a.role === 'kasir') || ADMIN_DEMO_ACCOUNTS[2];

  const handleQuickFill = () => {
    if (!demoKasir) return;
    setEmail(demoKasir.email);
    setPassword(demoKasir.password);
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    const accounts = getAvailableStaffAccounts();
    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === cleanEmail && acc.password === password
    );

    if (!matched) {
      setErrorMsg('Email atau kata sandi kasir tidak sesuai.');
      return;
    }

    if (matched.status === 'Nonaktif') {
      setErrorMsg('Akun kasir ini sedang dinonaktifkan.');
      return;
    }

    if (matched.role !== 'kasir' && matched.role !== 'admin') {
      setErrorMsg('Akun Florist/Petugas silakan masuk melalui halaman /admin/login.');
      return;
    }

    onLoginSuccess(
      {
        id: matched.id,
        name: matched.name,
        email: matched.email,
        role: matched.role,
        roleLabel: matched.roleLabel,
        phone: matched.phone,
      },
      rememberMe
    );
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F8FAFC] px-5 py-8 text-[#0F172A] sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <button
          type="button"
          onClick={onBackToStorefront}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD6C7] bg-white px-3.5 py-2 text-xs font-bold text-[#0F172A] shadow-sm transition hover:border-[#0284C7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Storefront Pelanggan
        </button>

        <button
          type="button"
          onClick={() => navigateAdmin('/admin/login')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-bold text-[#F8FAFC] transition hover:bg-[#0284C7]"
        >
          Portal Admin / Florist
        </button>
      </div>

      <div className="mx-auto my-8 grid w-full max-w-4xl overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-xl lg:grid-cols-12">
        {/* Left Highlight */}
        <div className="flex flex-col justify-between bg-[#0F172A] p-8 text-[#F8FAFC] lg:col-span-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0284C7]">
              <Flower2 className="h-5 w-5 text-[#FBCFE8]" />
            </div>
            <div>
              <span className="font-display block text-2xl font-bold text-white leading-none">
                AVELORA
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBCFE8]">
                Kasir &amp; POS Counter
              </span>
            </div>
          </div>

          <div className="my-8 space-y-3 text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBCFE8]/20 px-3 py-1 text-[11px] font-bold text-[#FBCFE8]">
              <Calculator className="h-3.5 w-3.5" />
              Halaman Khusus Kasir
            </span>
            <h1 className="font-display text-3xl font-bold text-white">
              Meja Kasir &amp; Verifikasi Pembayaran
            </h1>
            <p className="text-xs leading-relaxed text-[#F8FAFC]/75">
              Input pesanan walk-in custom buket (bunga, uang, sayuran, kopi + 7 Korean Wrap),
              verifikasi QRIS/transfer, dan cetak struk pelanggan langsung di studio.
            </p>
          </div>

          <p className="text-[11px] text-[#F8FAFC]/55">
            Terpisah dari /admin/* dan storefront pelanggan
          </p>
        </div>

        {/* Right Form */}
        <div className="p-6 text-left sm:p-8 lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#0284C7]">
            /kasir/login
          </p>
          <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A]">
            Masuk Dashboard Kasir
          </h2>

          {customerUser && (
            <div className="mt-3 rounded-xl border border-[#FBCFE8] bg-[#FFF6F6] px-3.5 py-2.5 text-xs text-[#7D3A3A]">
              Sesi pelanggan aktif ({customerUser.email}). Masuk di bawah untuk beralih ke mode Kasir.
            </div>
          )}

          {errorMsg && (
            <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                Email Kasir
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kasir@avelora.id"
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/70 px-3.5 py-2.5 text-sm outline-none focus:border-[#0284C7] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi kasir"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/70 px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#0284C7] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#4F594C]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-[#0284C7]"
              />
              Tetap masuk di perangkat kasir ini
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0284C7] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#0F172A]"
            >
              Buka Meja Kasir
            </button>
          </form>

          {demoKasir && (
            <div className="mt-5 rounded-xl border border-[#E6DDD0] bg-[#F8FAFC] p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F172A]">
                <Sparkles className="h-3.5 w-3.5 text-[#0284C7]" />
                Akun Demo Petugas Kasir
              </p>
              <button
                type="button"
                onClick={handleQuickFill}
                className="mt-2 flex w-full items-center justify-between rounded-xl border border-[#DFD6C7] bg-white px-3.5 py-2.5 text-left transition hover:border-[#0284C7] hover:bg-[#EDF3EA]"
              >
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                  <UserCheck className="h-4 w-4 text-[#0284C7]" />
                  {demoKasir.name} — {demoKasir.roleLabel}
                </span>
                <span className="text-[11px] font-semibold text-[#0284C7]">{demoKasir.email}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] text-[#64748B]">
        AVELORA Florist &amp; Gift Studio • Portal Kasir Terpisah
      </p>
    </div>
  );
}
