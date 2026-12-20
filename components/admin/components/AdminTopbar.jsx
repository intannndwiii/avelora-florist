import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  RotateCcw,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import { getAdminRouteMeta, navigateAdmin } from '../routes/adminRoutes';
import { useAdminData } from '../context/useAdminData';

export default function AdminTopbar({
  currentPath,
  adminUser,
  notifications = [],
  onOpenMobileSidebar,
  onLogout,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const routeMeta = getAdminRouteMeta(currentPath);
  const pageTitle = routeMeta?.label || 'Dashboard Admin';
  const pageSubtitle =
    routeMeta?.subtitle || 'AVELORA Florist & Gift Studio — Pusat Operasional';

  const { derived } = useAdminData();
  const newOrderNotifs = derived.newOrdersCount ?? notifications.filter((n) => n.type === 'order').length;
  const lowStockNotifs = derived.lowStockCount ?? notifications.filter((n) => n.type === 'stock').length;
  const pendingReturnNotifs = derived.pendingReturnsCount ?? notifications.filter((n) => n.type === 'return').length;
  const totalNotifCount = newOrderNotifs + lowStockNotifs + pendingReturnNotifs;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = (adminUser?.name || 'AD')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md print:hidden">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu Toggle + Breadcrumb / Title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] text-[#1E3A8A] transition hover:border-[#172554] lg:hidden"
            aria-label="Buka menu navigasi admin"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0 text-left">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1E3A8A]">
              <span>AVELORA Studio</span>
              <ChevronRight className="h-3 w-3 text-[#94A3B8]" />
              <span className="truncate text-[#F43F5E]">{pageTitle}</span>
            </div>
            <h1 className="font-display truncate text-xl font-extrabold leading-tight text-[#0F172A] sm:text-2xl">
              {pageTitle}
            </h1>
            <p className="hidden truncate text-xs text-[#64748B] sm:block">{pageSubtitle}</p>
          </div>
        </div>

        {/* Right: Notifications, Admin Profile, Logout */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden items-center gap-2 xl:flex">
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/orders')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1.5 text-xs font-bold text-[#1E3A8A] transition hover:border-[#172554]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#1E3A8A]" />
              <span>{newOrderNotifs} Pesanan Aktif</span>
            </button>
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/inventory')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#FBCFE8] bg-[#FFF1F2] px-3 py-1.5 text-xs font-bold text-[#F43F5E] transition hover:bg-[#FCE7F3]"
            >
              <AlertTriangle className="h-3.5 w-3.5 text-[#F43F5E]" />
              <span>{lowStockNotifs} Stok Menipis</span>
            </button>
          </div>

          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition hover:border-[#172554] hover:bg-white"
              aria-label="Notifikasi pesanan baru dan stok menipis"
            >
              <Bell className="h-5 w-5 text-[#1E3A8A]" />
              {totalNotifCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F43F5E] px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
                  {totalNotifCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#E2E8F0] bg-white p-3 text-left shadow-xl sm:w-96">
                <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5">
                  <div>
                    <p className="text-xs font-extrabold text-[#0F172A]">Pusat Notifikasi Studio</p>
                    <p className="text-[11px] text-[#64748B]">
                      Pesanan baru, stok menipis &amp; komplain retur
                    </p>
                  </div>
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E3A8A]">
                    {totalNotifCount} Aktif
                  </span>
                </div>

                <div className="mt-2 max-h-96 space-y-1.5 overflow-y-auto">
                  {notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        navigateAdmin(item.targetPath);
                      }}
                      className="flex w-full items-start gap-2.5 rounded-xl border border-transparent p-2.5 text-left transition hover:border-[#BAE6FD] hover:bg-[#F0F9FF]"
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          item.type === 'stock' || item.type === 'return'
                            ? 'bg-[#FCE7F3] text-[#F43F5E]'
                            : 'bg-[#EFF6FF] text-[#1E3A8A]'
                        }`}
                      >
                        {item.type === 'stock' ? (
                          <AlertTriangle className="h-3.5 w-3.5" />
                        ) : item.type === 'return' ? (
                          <RotateCcw className="h-3.5 w-3.5" />
                        ) : (
                          <ShoppingBag className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <strong className="block truncate text-xs text-[#0F172A]">
                          {item.title}
                        </strong>
                        <span className="mt-0.5 block text-[11px] capitalize leading-snug text-[#64748B]">
                          {item.detail}
                        </span>
                        <span className="mt-1 block text-[10px] font-semibold text-[#94A3B8]">
                          {item.time}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Admin Profile */}
          <div className="hidden items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 sm:flex">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#172554] text-[11px] font-extrabold text-white">
              {initials}
            </div>
            <div className="text-left leading-tight">
              <p className="text-xs font-extrabold text-[#0F172A]">{adminUser?.name}</p>
              <p className="inline-flex items-center gap-1 text-[10px] font-bold text-[#1E3A8A]">
                <UserCheck className="h-3 w-3 text-[#F43F5E]" />
                {adminUser?.roleLabel || 'Super Admin'}
              </p>
            </div>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FBCFE8] bg-[#FFF1F2] px-3 py-2 text-xs font-bold text-[#F43F5E] transition hover:bg-[#F43F5E] hover:text-white"
            title="Keluar dari akun admin"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
