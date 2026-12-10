import {
  BarChart3,
  Boxes,
  CreditCard,
  ExternalLink,
  Flower2,
  LayoutDashboard,
  LogOut,
  RotateCcw,
  Settings,
  ShoppingBag,
  Sparkles,
  Tags,
  Truck,
  Users,
  X,
} from 'lucide-react';
import {
  ADMIN_MENU_GROUPS,
  navigateAdmin,
  navigateToCustomerStudio,
} from '../routes/adminRoutes';

const ICON_MAP = {
  LayoutDashboard,
  Flower2,
  Tags,
  Boxes,
  ShoppingBag,
  CreditCard,
  Truck,
  RotateCcw,
  Users,
  Sparkles,
  BarChart3,
  Settings,
};

export default function AdminSidebar({
  currentPath,
  adminUser,
  badges = {},
  mobileOpen,
  onCloseMobile,
  onLogout,
}) {
  const userRole = adminUser?.role || 'admin';

  const handleNavClick = (path) => {
    navigateAdmin(path);
    onCloseMobile?.();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#0F172A] to-[#1E3A8A] text-[#F8FAFC] shadow-xl">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-5">
        <button
          type="button"
          onClick={() => handleNavClick('/admin/dashboard')}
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
              Super Admin Studio
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-xl p-1.5 text-white/80 hover:bg-white/15 hover:text-white lg:hidden"
          aria-label="Tutup menu admin"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav
        className="flex-1 space-y-5 overflow-y-auto px-3.5 py-5"
        aria-label="Navigasi Admin AVELORA"
      >
        {ADMIN_MENU_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) =>
            item.allowedRoles.includes(userRole)
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.groupLabel}>
              <p className="mb-2 px-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/75">
                {group.groupLabel}
              </p>
              <div className="space-y-1">
                {visibleItems.map((item) => {
                  const Icon = ICON_MAP[item.icon] || LayoutDashboard;
                  const isActive = currentPath === item.path;
                  const badgeValue = item.badgeKey ? badges[item.badgeKey] : 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.path)}
                      className={`group flex w-full items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                        isActive
                          ? 'bg-white text-[#1E3A8A] shadow-md'
                          : 'text-[#F8FAFC]/85 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive
                              ? 'text-[#F43F5E]'
                              : 'text-[#F8FAFC]/75 group-hover:text-white'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>

                      {badgeValue > 0 && (
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            isActive
                              ? 'bg-[#F43F5E] text-white'
                              : 'bg-[#F43F5E] text-white shadow-sm'
                          }`}
                        >
                          {badgeValue}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom Studio Link & Logout */}
      <div className="border-t border-white/15 p-4">
        <button
          type="button"
          onClick={() => navigateToCustomerStudio()}
          className="mb-2 flex w-full items-center justify-between rounded-2xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
        >
          <span className="inline-flex items-center gap-2">
            <ExternalLink className="h-3.5 w-3.5 text-white" />
            Lihat Studio 3D Pelanggan
          </span>
        </button>

        <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/15 px-3.5 py-2.5 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="truncate text-xs font-extrabold text-white">{adminUser?.name}</p>
            <p className="truncate text-[10px] font-medium text-white/85">
              {adminUser?.roleLabel || 'Super Admin'}
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white transition hover:bg-[#F43F5E]"
            title="Logout"
            aria-label="Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar (single right-side scroll) */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0 xl:w-72">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 max-w-[85vw]">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
