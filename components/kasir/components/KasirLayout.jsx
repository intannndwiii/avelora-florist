'use client';

import { motion } from 'framer-motion';
import {
  CreditCard,
  Flower2,
  LogOut,
  ReceiptText,
  ShoppingCart,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useAdminData } from '../../admin/context/useAdminData';
import { navigateAdmin, navigateKasir } from '../../admin/routes/adminRoutes';

export default function KasirLayout({
  currentPath,
  kasirUser,
  onLogout,
  children,
}) {
  const { orders } = useAdminData();
  const pendingVerifyCount = orders.filter(
    (o) => o.paymentStatus === 'Menunggu Verifikasi'
  ).length;

  const navItems = [
    {
      path: '/kasir/pos',
      matchPaths: ['/kasir/pos', '/kasir/dashboard'],
      label: 'POS & Input Order',
      icon: ShoppingCart,
    },
    {
      path: '/kasir/payments',
      matchPaths: ['/kasir/payments'],
      label: 'Verifikasi QRIS / TF',
      icon: CreditCard,
      badge: pendingVerifyCount,
    },
    {
      path: '/kasir/history',
      matchPaths: ['/kasir/history', '/kasir/orders'],
      label: 'Riwayat & Struk',
      icon: ReceiptText,
    },
  ];

  // Strictly hide "Ke Panel Admin" when logged in as Kasir
  const isSuperAdmin = kasirUser?.role === 'admin';
  const displayRole =
    kasirUser?.role === 'kasir'
      ? `Petugas Kasir • ${kasirUser?.roleLabel || 'Kasir & Florist'}`
      : kasirUser?.roleLabel || 'Super Admin';

  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_top_left,_#DBEAFE_0%,_#EFF6FF_38%,_#F8FAFC_72%,_#FFFFFF_100%)] text-[#0F172A]">
      {/* Topbar Kasir Nuansa Biru Segar */}
      <header className="sticky top-0 z-30 shrink-0 border-b border-sky-300/30 bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#1D4ED8] text-[#F8FAFC] shadow-[0_10px_30px_-10px_rgba(29,78,216,0.45)]">
        <div className="mx-auto flex min-h-16 max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          {/* Brand + Karakter Maskot Kasir Hidup */}
          <button
            type="button"
            onClick={() => navigateKasir('/kasir/pos')}
            className="group flex cursor-pointer items-center gap-3 text-left"
          >
            <motion.div
              animate={{ y: [0, -2.5, 0], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
              className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-200/40 bg-gradient-to-br from-[#38BDF8] to-[#2563EB] shadow-md"
            >
              <svg
                viewBox="0 0 48 48"
                className="h-7 w-7"
                aria-label="Maskot Kasir Avelora"
              >
                <circle cx="24" cy="21" r="10" fill="#FDE6D8" />
                <path
                  d="M14 20 C14 10, 34 10, 34 20 C30 15, 18 15, 14 20 Z"
                  fill="#0F172A"
                />
                <motion.g
                  animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                  transition={{ repeat: Infinity, duration: 4.2, times: [0, 0.46, 0.49, 0.52, 1] }}
                  style={{ transformOrigin: '24px 21px' }}
                >
                  <circle cx="20.5" cy="21" r="1.6" fill="#0F172A" />
                  <circle cx="27.5" cy="21" r="1.6" fill="#0F172A" />
                </motion.g>
                <path
                  d="M21 25 Q24 28 27 25"
                  stroke="#0F172A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M13 38 Q24 32 35 38 L37 44 H11 Z"
                  fill="#EFF6FF"
                />
              </svg>
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-sky-200 text-[#1E3A8A] shadow-2xs">
                <Flower2 className="h-2.5 w-2.5" />
              </span>
            </motion.div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display block text-lg font-bold tracking-wider text-white leading-none sm:text-xl">
                  AVELORA KASIR
                </span>
                <Sparkles className="hidden h-3.5 w-3.5 text-sky-200 sm:inline" />
              </div>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-sky-200">
                POS Counter Studio · Fresh Blue
              </span>
            </div>
          </button>

          {/* Navigasi Kasir */}
          <nav className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = item.matchPaths.includes(currentPath);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigateKasir(item.path)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-white text-[#1D4ED8] shadow-sm ring-1 ring-sky-200'
                      : 'border border-sky-200/15 bg-white/10 text-sky-50 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <motion.span
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                        active
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-sky-300 text-[#0F172A]'
                      }`}
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Profil Kasir Aktif & Logout */}
          <div className="flex items-center gap-2">
            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => navigateAdmin('/admin/dashboard')}
                className="hidden cursor-pointer rounded-xl border border-sky-200/30 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-sky-50 transition hover:bg-white/20 md:inline-flex"
              >
                Ke Panel Admin
              </button>
            )}

            <div className="hidden items-center gap-2 rounded-xl border border-sky-200/20 bg-white/10 px-3 py-1.5 sm:flex">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-sky-200" />
              <div className="text-left leading-tight">
                <p className="text-xs font-bold text-white">{kasirUser?.name || 'Dinda Putri'}</p>
                <p className="text-[10px] text-sky-200">{displayRole}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sky-200/25 bg-white/10 px-3 py-2 text-xs font-bold text-sky-100 transition hover:bg-sky-500 hover:text-white"
              title="Keluar dari akun kasir"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}