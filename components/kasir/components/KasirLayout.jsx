import {
  CreditCard,
  Flower2,
  LogOut,
  ReceiptText,
  ShoppingCart,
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
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_bottom_right,_#CFE3FF_0%,_#E5F0FF_32%,_#F6FAFF_68%,_#FFFFFF_100%)] text-[#0F172A]">
      {/* Compact Full-Width Cashier Topbar */}
      <header className="sticky top-0 z-30 h-16 shrink-0 border-b border-[#DFD6C7] bg-[#0F172A] text-[#F8FAFC] shadow-sm">
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigateKasir('/kasir/pos')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0284C7] ring-1 ring-white/15">
              <Flower2 className="h-5 w-5 text-[#FBCFE8]" />
            </div>
            <div>
              <span className="font-display block text-lg font-bold tracking-wider text-white leading-none sm:text-xl">
                AVELORA KASIR
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FBCFE8]">
                POS Counter Studio
              </span>
            </div>
          </button>

          {/* Kasir Navigation Tabs */}
          <nav className="flex items-center gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = item.matchPaths.includes(currentPath);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigateKasir(item.path)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#FBCFE8] text-[#0F172A] shadow-sm'
                      : 'bg-white/10 text-[#F8FAFC]/85 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-[#0F172A] text-[#FBCFE8]'
                          : 'bg-[#FBCFE8] text-[#0F172A]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Active Cashier Profile & Logout */}
          <div className="flex items-center gap-2">
            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => navigateAdmin('/admin/dashboard')}
                className="hidden rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-[#F8FAFC] hover:bg-white/20 md:inline-flex"
              >
                Ke Panel Admin
              </button>
            )}

            <div className="hidden items-center gap-2 rounded-xl bg-white/10 px-3 py-1.5 sm:flex">
              <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#FBCFE8]" />
              <div className="text-left leading-tight">
                <p className="text-xs font-bold text-white">{kasirUser?.name || 'Dinda Putri'}</p>
                <p className="text-[10px] text-[#FBCFE8]">{displayRole}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FBCFE8]/20 px-3 py-2 text-xs font-bold text-[#FBCFE8] transition hover:bg-rose-500 hover:text-white"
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
