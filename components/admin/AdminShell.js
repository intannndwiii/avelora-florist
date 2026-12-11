'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Tags,
  Truck,
  Users,
  Boxes,
  ArrowDownToLine,
  ArrowUpFromLine,
  Receipt,
  RotateCcw,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard Admin', icon: LayoutDashboard },
  { href: '/admin/produk', label: 'Data Produk', icon: Package },
  { href: '/admin/kategori', label: 'Kategori', icon: Tags },
  { href: '/admin/supplier', label: 'Supplier', icon: Truck },
  { href: '/admin/pengguna', label: 'Pengguna', icon: Users },
  { href: '/admin/stok', label: 'Manajemen Stok', icon: Boxes },
  { href: '/admin/barang-masuk', label: 'Barang Masuk', icon: ArrowDownToLine },
  { href: '/admin/barang-keluar', label: 'Barang Keluar', icon: ArrowUpFromLine },
  { href: '/admin/penjualan', label: 'Penjualan', icon: Receipt },
  { href: '/admin/retur', label: 'Manajemen Retur', icon: RotateCcw },
  { href: '/admin/laporan', label: 'Laporan', icon: BarChart3 },
  { href: '/admin/pengaturan', label: 'Pengaturan Sistem', icon: Settings },
];

export default function AdminShell({ user, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row">
      <header className="md:hidden flex items-center justify-between bg-white border-b border-stone-200 px-4 py-3 sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-rose-600" />
          <span className="font-bold text-stone-800">AVELORA ADMIN</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg text-stone-600 hover:bg-stone-100"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      <aside
        className={`${
          mobileOpen ? 'fixed inset-0 z-40 flex' : 'hidden'
        } md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-white border-r border-stone-200`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          <div className="flex items-center justify-between h-16 px-5 border-b border-stone-200">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-sm text-stone-800 leading-none">AVELORA</p>
                <p className="text-[11px] text-stone-500 mt-0.5">Panel Admin</p>
              </div>
            </div>
            <button onClick={() => setMobileOpen(false)} className="md:hidden p-1.5 text-stone-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-rose-600' : 'text-stone-400'}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-stone-200">
            <div className="flex items-center gap-3 mb-3 px-1">
              <div className="w-9 h-9 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center font-semibold text-sm">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-stone-800 truncate">{user.name}</p>
                <p className="text-xs text-stone-500 truncate">{user.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 border border-red-200/70 transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 md:pl-64 min-w-0">
        <div className="p-4 md:p-6 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
