import { useState } from 'react';
import {
  Boxes,
  Flower2,
  LayoutDashboard,
  LogOut,
  RotateCcw,
  Sparkles,
  Store,
  Tags,
  Truck,
} from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';
import { useAdminData } from '../context/useAdminData';
import { ADMIN_ROLES, navigateAdmin, navigateToCustomerStudio } from '../routes/adminRoutes';

const PETUGAS_NAV_ITEMS = [
  { path: '/admin/dashboard', label: 'Workspace Produksi', icon: LayoutDashboard },
  { path: '/admin/orders', label: 'Daftar Pesanan', icon: Flower2 },
  { path: '/admin/products', label: 'Katalog & Bahan', icon: Boxes },
  { path: '/admin/inventory', label: 'Cek Stok Bahan', icon: Tags },
  { path: '/admin/shipping', label: 'Pengiriman Kurir', icon: Truck },
];

export default function AdminLayout({ currentPath, adminUser, onLogout, children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { derived } = useAdminData();

  const isPetugas = adminUser?.role === ADMIN_ROLES.PETUGAS;

  // Petugas / Florist View: Dedicated Pink Top Navigation Bar (NO managerial left sidebar)
  if (isPetugas) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_bottom_right,_#CFE3FF_0%,_#E5F0FF_32%,_#F6FAFF_68%,_#FFFFFF_100%)] text-[#0F172A]">
        <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white text-[#0F172A] shadow-sm">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            {/* Brand & Florist Badge */}
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white shadow-sm">
                <Flower2 className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-display text-lg font-extrabold leading-none tracking-wide text-[#1E3A8A]">
                    AVELORA
                  </p>
                  <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                    Florist Studio
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-[#64748B]">
                  Halo, <strong className="text-[#0F172A]">{adminUser?.name}</strong> • Fokus Perangkaian Buket
                </p>
              </div>
            </div>

            {/* Navigation Pills */}
            <nav className="flex flex-1 items-center justify-center gap-1.5 overflow-x-auto py-0.5" aria-label="Navigasi Florist">
              {PETUGAS_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => navigateAdmin(item.path)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? 'bg-[#1E3A8A] text-white shadow-sm'
                        : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E3A8A]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                    {item.path === '/admin/dashboard' && derived.newOrdersCount > 0 && (
                      <span className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${active ? 'bg-[#F43F5E] text-white' : 'bg-[#1E3A8A] text-white'}`}>
                        {derived.newOrdersCount}
                      </span>
                    )}
                    {item.path === '/admin/inventory' && derived.lowStockCount > 0 && (
                      <span className="rounded-full bg-[#F43F5E] px-1.5 py-0.2 text-[10px] font-extrabold text-white">
                        {derived.lowStockCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => navigateToCustomerStudio()}
                className="hidden items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#1E3A8A] hover:text-white xl:inline-flex"
              >
                <Store className="h-3.5 w-3.5" />
                Toko 3D
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-600 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>

        <footer className="mt-8 border-t border-[#FBCFE8]/60 bg-white/60 py-4 text-center text-[11px] font-medium text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#172554]" />
            AVELORA Workspace Produksi Florist • Semua Bisa Dibuketkan
          </span>
        </footer>
      </div>
    );
  }

  // Super Admin View: Sticky Ocean/Sky Blue Left Sidebar + Single Right Scroll
  return (
    <div className="flex min-h-screen bg-[radial-gradient(circle_at_bottom_right,_#CFE3FF_0%,_#E5F0FF_32%,_#F6FAFF_68%,_#FFFFFF_100%)] text-[#0F172A]">
      <AdminSidebar
        currentPath={currentPath}
        adminUser={adminUser}
        badges={{
          newOrders: derived.newOrdersCount,
          lowStock: derived.lowStockCount,
          pendingReturns: derived.pendingReturnsCount,
        }}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onLogout={onLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar
          currentPath={currentPath}
          adminUser={adminUser}
          notifications={derived.notifications}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onLogout={onLogout}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export { RotateCcw };
