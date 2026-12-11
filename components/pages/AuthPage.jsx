'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Check, Sparkles } from 'lucide-react';
import { loadAveloraStore, saveAveloraStore } from '../../lib/aveloraStore';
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

  const handleQuickFill = (role) => {
    setMode('login');
    if (role === 'admin') {
      setFormData({ ...formData, email: 'admin@avelora.id', password: '••••••••' });
    } else {
      setFormData({ ...formData, email: 'dimas@avelora.id', password: '••••••••' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = formData.email.trim().toLowerCase();
    if (cleanEmail.includes('admin') || cleanEmail.includes('dimas')) {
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
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#DBEAFE] flex flex-col justify-between font-sans select-none">
      {/* Dekorasi Cahaya Latar Belakang Halus */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-rose-200/30 blur-3xl" />

      {/* Top Header Minimalis (Dikunci tingginya agar tidak makan ruang) */}
      <header className="relative z-20 flex items-center justify-between px-6 pt-5 md:px-12">
        <button
          type="button"
          onClick={onBackStudio}
          className="flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-[#1E3A8A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Beranda</span>
        </button>

        <div className="text-center">
          <h1 className="font-serif text-xl font-semibold tracking-[0.2em] text-[#1E3A8A] md:text-2xl">
            AVELORA
          </h1>
          <p className="text-[9px] font-medium tracking-[0.25em] text-slate-500 uppercase">
            Florist Studio
          </p>
        </div>

        {/* Spacer penyeimbang kanan */}
        <div className="w-20 hidden md:block" />
      </header>

      {/* Main Content Area: 100% Fit di Layar Tanpa Scroll */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 md:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12">

          {/* KIRI: Kartu Frosted Glass Login / Daftar */}
          <div className="md:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[400px] rounded-3xl border border-white/90 bg-white/75 p-6 pt-11 shadow-[0_20px_50px_rgba(30,58,138,0.08)] backdrop-blur-xl">

              {/* Medali Bulat Royal Cobalt Blue 'A' */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#1E3A8A] text-white shadow-lg">
                  <span className="font-serif text-2xl font-medium">A</span>
                </div>
              </div>

              {/* Judul Dinamis */}
              <div className="mb-4 text-center">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  {mode === 'login' ? 'Masuk ke Studio' : 'Daftar Akun'}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {mode === 'login'
                    ? 'Kelola pesanan dan kreasi buket spesialmu'
                    : 'Bergabung & rangkai buket impianmu sekarang'}
                </p>
              </div>

              {/* Tab Switcher Ramping */}
              <div className="mb-4 grid grid-cols-2 rounded-full bg-slate-100/90 p-1">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`rounded-full py-1.5 text-xs font-semibold transition-all ${
                    mode === 'login'
                      ? 'bg-[#1E3A8A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Masuk
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className={`rounded-full py-1.5 text-xs font-semibold transition-all ${
                    mode === 'register'
                      ? 'bg-[#1E3A8A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Daftar Akun
                </button>
              </div>

              {/* Form Input Padat & Rapi (Anti Scroll) */}
              <form onSubmit={handleSubmit} className="space-y-2.5">
                {mode === 'register' && (
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Nama Lengkap"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/10"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="No. WhatsApp"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/10"
                      required
                    />
                  </div>
                )}

                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/10"
                  required
                />

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Kata Sandi"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 pr-9 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {/* Checkbox & Lupa Sandi */}
                <div className="flex items-center justify-between pt-0.5 text-[11px] text-slate-600">
                  <label className="flex cursor-pointer items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setRememberMe(!rememberMe)}
                      className={`flex h-3.5 w-3.5 items-center justify-center rounded border transition ${
                        rememberMe ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {rememberMe && <Check className="h-2.5 w-2.5" />}
                    </button>
                    <span>{mode === 'login' ? 'Ingat saya' : 'Ingat sesi saya'}</span>
                  </label>
                  {mode === 'login' && (
                    <button type="button" className="font-medium text-[#1E3A8A] hover:underline">
                      Lupa kata sandi?
                    </button>
                  )}
                </div>

                {/* Tombol Utama Electric Coral */}
                <button
                  type="submit"
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(15,23,42,0.25)] transition hover:bg-[#1E3A8A] active:scale-[0.99]"
                >
                  <span>{mode === 'login' ? 'Masuk' : 'Daftar Sekarang'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>

              {/* 1-Klik Akun Demo Pembeli */}
              <div className="mt-4 border-t border-slate-200/70 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    const demoUser = {
                      id: 'cust-nadia-demo',
                      name: 'Nadia Kusuma',
                      email: 'nadia.demo@avelora.id',
                      whatsapp: '0812-3456-7890',
                      phone: '0812-3456-7890',
                      address: 'Jl. Melati No. 18, Antapani, Bandung',
                      role: 'customer',
                    };
                    const store = loadAveloraStore();
                    const existingIds = new Set((store.orders || []).map((o) => o.id));
                    const demoOrders = [
                      {
                        id: 'ord-nadia-1',
                        orderCode: 'AVL-771204',
                        receiptNo: 'TRX-771204',
                        customerName: 'Nadia Kusuma',
                        customerEmail: 'nadia.demo@avelora.id',
                        whatsapp: '0812-3456-7890',
                        bouquetType: 'Sky Pastel Pink Rose Bouquet',
                        category: 'Flower',
                        image: '/images/bouquets/flower-bouquet.jpg',
                        courier: 'Kurir Lokal / Same-Day',
                        courierLocation: 'Studio Avelora — Florist sedang memilih & merangkai buket',
                        address: 'Jl. Melati No. 18, Antapani, Bandung',
                        totalAmount: 195000,
                        subtotal: 185000,
                        shippingFee: 10000,
                        paymentMethod: 'QRIS',
                        paymentStatus: 'Lunas',
                        status: 'Sedang Diproses',
                        createdAt: 'Hari ini, 10:15 WIB',
                      },
                      {
                        id: 'ord-nadia-2',
                        orderCode: 'AVL-654890',
                        receiptNo: 'TRX-654890',
                        customerName: 'Nadia Kusuma',
                        customerEmail: 'nadia.demo@avelora.id',
                        whatsapp: '0812-3456-7890',
                        bouquetType: 'Royal Sky Money Bouquet',
                        category: 'Money',
                        image: '/images/bouquets/money-bouquet.jpg',
                        courier: 'GoSend / Grab Instant (Motor)',
                        courierLocation: 'Pesanan telah diterima oleh Nadia Kusuma',
                        address: 'Jl. Melati No. 18, Antapani, Bandung',
                        totalAmount: 265000,
                        subtotal: 250000,
                        shippingFee: 15000,
                        paymentMethod: 'QRIS',
                        paymentStatus: 'Lunas',
                        status: 'Pesanan Selesai',
                        createdAt: '3 hari lalu, 14:30 WIB',
                      },
                    ].filter((o) => !existingIds.has(o.id));
                    if (demoOrders.length > 0) {
                      saveAveloraStore({
                        ...store,
                        orders: [...demoOrders, ...(store.orders || [])],
                      });
                    }
                    onAuthSuccess(demoUser, true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#1E3A8A]/25 bg-[#EFF6FF] py-2.5 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#1E3A8A] hover:text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Masuk sebagai Akun Demo (Nadia Kusuma)
                </button>
              </div>

              {/* Akses Cepat Demo */}
              <div className="mt-4 border-t border-slate-200/70 pt-3">
                <p className="mb-2 text-center text-[9px] font-semibold tracking-widest text-slate-400 uppercase">
                  Akses Cepat Studio
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickFill('admin')}
                    className="rounded-full border border-slate-200 bg-white/80 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFill('petugas')}
                    className="rounded-full border border-slate-200 bg-white/80 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                  >
                    Petugas
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* KANAN: Widget Showcase & Pedestal Marmer 3D (Sembunyi otomatis di layar HP kecil) */}
          <div className="hidden md:col-span-6 md:flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center">

              {/* Bingkai Kaca Buket */}
              <div className="relative z-10 flex h-64 w-60 items-center justify-center rounded-3xl border border-white/90 bg-white/55 p-4 shadow-[0_20px_40px_rgba(30,58,138,0.06)] backdrop-blur-md">
                <img
                  src="/images/bouquets/flower-bouquet.jpg"
                  alt="Avelora Signature Bouquet"
                  className="h-52 w-auto rounded-2xl object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.12)] transition-transform duration-500 hover:scale-105"
                />

                {/* 3 Badge Pil Melayang */}
                <div className="absolute -left-10 top-8 rounded-full border border-white bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-slate-700 shadow-md backdrop-blur-md">
                  ✨ Custom Buket 3D
                </div>
                <div className="absolute -left-12 bottom-10 rounded-full border border-white bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-slate-700 shadow-md backdrop-blur-md">
                  🛵 Lacak Kurir GoSend
                </div>
                <div className="absolute -right-8 bottom-4 rounded-full border border-white bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-slate-700 shadow-md backdrop-blur-md">
                  💌 Kartu Ucapan Digital
                </div>
              </div>

              {/* Pedestal Marmer 3D CSS */}
              <div className="relative -mt-3 flex flex-col items-center">
                {/* Permukaan Atas Pedestal (Perspektif 3D) */}
                <div
                  className="h-7 w-64 rounded-t-lg border-t border-white"
                  style={{
                    background:
                      'linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 45%, #E2E8F0 75%, #F8FAFC 100%)',
                    transform: 'perspective(300px) rotateX(28deg)',
                    boxShadow: '0 -4px 12px rgba(255,255,255,0.8)',
                  }}
                />
                {/* Badan Pedestal Marmer dengan Urat Halus */}
                <div
                  className="h-24 w-60 rounded-b-xl border-x border-b border-white/80 shadow-[0_20px_35px_rgba(15,23,42,0.08)]"
                  style={{
                    background: `
                      radial-gradient(circle at 20% 30%, rgba(203, 213, 225, 0.35) 0%, transparent 50%),
                      radial-gradient(circle at 80% 70%, rgba(148, 163, 184, 0.25) 0%, transparent 45%),
                      linear-gradient(160deg, #FFFFFF 0%, #F1F5F9 50%, #E2E8F0 100%)
                    `,
                  }}
                />
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Bottom Spacer */}
      <div className="h-4" />
    </div>
  );
}
