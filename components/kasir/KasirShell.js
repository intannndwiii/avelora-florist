'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import AveloraLoadingScreen from '../common/AveloraLoadingScreen';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  History,
  RotateCcw,
  BarChart3,
  UserCircle,
  LogOut,
  Menu,
  X,
  Flower2,
  ExternalLink,
  Store,
} from 'lucide-react';

const NAV_GROUPS = [
  {
    title: 'Operasional Kasir',
    items: [
      { href: '/kasir', label: 'Dashboard Kasir', icon: LayoutDashboard },
      { href: '/kasir/pos', label: 'Transaksi (POS)', icon: ShoppingCart, badge: 'Kasir' },
      { href: '/kasir/produk', label: 'Katalog & Stok', icon: Package },
      { href: '/kasir/riwayat', label: 'Riwayat Transaksi', icon: History },
      { href: '/kasir/retur', label: 'Retur & Pembatalan', icon: RotateCcw },
    ],
  },
  {
    title: 'Rekap & Akun',
    items: [
      { href: '/kasir/laporan', label: 'Laporan Penjualan', icon: BarChart3 },
      { href: '/kasir/profil', label: 'Profil Kasir', icon: UserCircle },
    ],
  },
];

export default function KasirShell({ user, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsBooting(false), 900);
    return () => clearTimeout(timer);
  }, []);

  if (isBooting) {
    return (
      <AveloraLoadingScreen
        message="Membuka meja kasir..."
        subtitle="Menyiapkan transaksi & POS AVELORA"
      />
    );
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F4F7FC] flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between bg-[#1E3A8A] text-white px-4 py-3 sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
            <Flower2 className="w-4 h-4 text-white" />
          </span>
          <div>
            <span className="font-bold tracking-wider text-sm block leading-none">
              AVELORA POS
            </span>
            <span className="text-[10px] text-blue-200">Studio Kasir</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Sidebar Biru Navy AVELORA */}
      <aside
        className={`${
          mobileOpen ? 'fixed inset-0 z-40 flex' : 'hidden'
        } print:hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 md:left-0 bg-gradient-to-b from-[#172554] via-[#101D3B] to-[#0F172A] text-white shadow-xl`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          {/* Brand Header */}
          <div className="flex items-center justify-between h-16 px-5 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 text-white flex items-center justify-center shadow-xs">
                <Flower2 className="w-4 h-4" />
              </div>
              <div>
                <p className="font-serif font-bold text-sm tracking-[0.14em] text-white leading-none">
                  AVELORA
                </p>
                <p className="text-[11px] font-medium text-blue-200 mt-1">
                  Kasir &amp; POS Studio
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="md:hidden p-1.5 rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Status Shift Banner */}
          <div className="px-4 pt-3 shrink-0">
            <div className="flex items-center justify-between rounded-xl bg-white/10 border border-white/15 px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-blue-50">Studio Buka</span>
              </div>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-blue-100">
                POS Aktif
              </span>
            </div>
          </div>

          {/* Navigation Groups */}
          <nav className="flex-1 px-3 py-3 space-y-4 overflow-y-auto">
            {NAV_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-300/80">
                  {group.title}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                          active
                            ? 'bg-white text-[#1E3A8A] shadow-sm'
                            : 'text-blue-100 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-[#2563EB]' : 'text-blue-300'
                            }`}
                          />
                          {item.label}
                        </span>
                        {item.badge && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              active
                                ? 'bg-blue-100 text-[#1E3A8A]'
                                : 'bg-white/15 text-blue-100'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Pintasan Etalase */}
          <div className="p-3.5 border-t border-white/10 bg-[#0F172A]/60 shrink-0">
            <a
              href="/studio"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-2 text-xs font-semibold text-blue-100 transition"
            >
              <span className="flex items-center gap-2">
                <Store className="w-3.5 h-3.5 text-blue-300" />
                <span>Buka Etalase Pembeli</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-75" />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 min-w-0">
        <div className="hidden print:hidden md:flex items-center justify-between bg-white border-b border-slate-200/80 px-6 py-3 sticky top-0 z-20">
          <p className="text-xs font-semibold text-slate-500">
            Sistem Point of Sale (POS) —{' '}
            <span className="text-[#1E3A8A] font-bold">AVELORA Florist &amp; Gift Studio</span>
          </p>
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1E3A8A] text-[11px] font-extrabold text-white">
                {user?.name?.charAt(0).toUpperCase() || 'K'}
              </span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-[#0F172A]">{user?.name}</p>
                <p className="text-[10px] font-semibold uppercase text-[#64748B]">{user?.role}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FECACA] bg-[#FFF1F2] px-3 py-2 text-xs font-bold text-[#F43F5E] transition hover:bg-[#F43F5E] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        <div className="p-4 md:p-6 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}