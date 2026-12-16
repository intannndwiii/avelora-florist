import { useState } from 'react';
import {
  Boxes,
  ExternalLink,
  Flower2,
  LayoutDashboard,
  LogOut,
  Menu,
  RotateCcw,
  Sparkles,
  Tags,
  Truck,
  X,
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
  { path: '/admin/shipping', label: 'Pengiriman', icon: Truck },
];

export default function AdminLayout({ currentPath, adminUser, onLogout, children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { derived } = useAdminData();

  const isPetugas = adminUser?.role === ADMIN_ROLES.PETUGAS;

  // Petugas / Florist View: Fixed Left Sidebar (w-64) with Avelora Navy gradient
  if (isPetugas) {
    const handlePetugasNav = (path) => {
      navigateAdmin(path);
      setMobileSidebarOpen(false);
    };

    const petugasSidebarContent = (
      <div className="flex h-full flex-col bg-gradient-to-b from-[#0F172A] to-[#1E3A8A] text-[#F8FAFC] shadow-xl">
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-white/15 px-5 py-5">
          <button
            type="button"
            onClick={() => handlePetugasNav('/admin/dashboard')}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#1E3A8A] shadow-md">
              <Flower2 className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display block text-lg font-extrabold leading-none tracking-wide text-white">
                AVELORA
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
                Florist Studio
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="rounded-xl p-1.5 text-white/80 hover:bg-white/15 hover:text-white lg:hidden"
            aria-label="Tutup menu florist"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3.5 py-5" aria-label="Navigasi Florist">
          <p className="mb-2 px-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/75">
            Workspace Florist
          </p>
          {PETUGAS_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handlePetugasNav(item.path)}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                  active
                    ? 'bg-white text-[#1E3A8A] shadow-sm'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.path === '/admin/dashboard' && derived.newOrdersCount > 0 && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${active ? 'bg-[#F43F5E] text-white' : 'bg-white/20 text-white'}`}>
                    {derived.newOrdersCount}
                  </span>
                )}
                {item.path === '/admin/inventory' && derived.lowStockCount > 0 && (
                  <span className="rounded-full bg-[#F43F5E] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    {derived.lowStockCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="space-y-2 border-t border-white/15 p-4">
          <div className="rounded-xl bg-white/10 px-3 py-2.5">
            <p className="truncate text-xs font-bold text-white">{adminUser?.name || 'Florist'}</p>
            <p className="truncate text-[10px] text-blue-200">{adminUser?.email || 'florist@avelora.id'}</p>
          </div>
          <button
            type="button"
            onClick={() => navigateToCustomerStudio()}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Lihat Toko 3D
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/20 px-3 py-2 text-xs font-bold text-rose-200 transition hover:bg-rose-600 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar Akun
          </button>
        </div>
      </div>
    );

    return (
      <div className="flex min-h-screen bg-[radial-gradient(circle_at_bottom_right,_#CFE3FF_0%,_#E5F0FF_32%,_#F6FAFF_68%,_#FFFFFF_100%)] text-[#0F172A]">
        {/* Desktop Fixed Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
          {petugasSidebarContent}
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <aside className="relative z-10 h-full w-64 shrink-0">
              {petugasSidebarContent}
            </aside>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile Topbar */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E2E8F0] bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#1E3A8A]"
              aria-label="Buka menu florist"
            >
              <Menu className="h-4 w-4" />
              Menu
            </button>
            <span className="font-display text-sm font-extrabold tracking-wide text-[#1E3A8A]">
              AVELORA FLORIST
            </span>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700"
            >
              Keluar
            </button>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>

          <footer className="border-t border-[#E2E8F0] bg-white/60 py-3.5 text-center text-[11px] font-medium text-[#64748B]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#1E3A8A]" />
              AVELORA Workspace Produksi Florist • Semua Bisa Dibuketkan
            </span>
          </footer>
        </div>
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
