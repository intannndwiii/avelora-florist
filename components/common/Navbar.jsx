import { useEffect, useState } from 'react';
import {
  ClipboardList,
  Flower2,
  Grid,
  Home,
  LogOut,
  ShoppingBag,
  Sparkles,
  User,
} from 'lucide-react';

const NAV_PAGES = [
  { page: 'studio', label: 'Beranda' },
  { page: 'catalog', label: 'Katalog' },
  { page: 'builder', label: 'Studio Buket 3D' },
  { page: 'orders', label: 'Lacak Pesanan' },
];

export default function Navbar({
  currentPage,
  onNavigatePage,
  cartCount,
  onOpenCart,
  onOpenAuth,
  currentUser,
  onLogout,
}) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const safeUser = isMounted ? currentUser : null;
  const safeCartCount = isMounted && Number.isFinite(Number(cartCount)) ? Number(cartCount) : 0;

  const nameParts = (safeUser?.name || '').trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || '';
  const initials =
    nameParts.length >= 2
      ? `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
      : (nameParts[0]?.slice(0, 2) || 'U').toUpperCase();

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-16 bg-gradient-to-b from-[#F8FAFC]/90 via-[#F8FAFC]/60 to-transparent backdrop-blur-[2px]"
      />
      <header className="pointer-events-none fixed left-0 right-0 top-4 z-[60] flex justify-center px-3 sm:px-4">
        <div
          onMouseLeave={() => setUserMenuOpen(false)}
          className="pointer-events-auto relative flex items-center gap-2 rounded-full border border-[#1E3A8A]/15 bg-[#F8FAFC]/95 px-3.5 py-2 text-xs text-[#0F172A] shadow-[0_12px_36px_rgba(15,23,42,0.12)] backdrop-blur-md"
        >
          {/* Brand Pill */}
          <button
            type="button"
            onClick={() => onNavigatePage('studio')}
            className="flex items-center gap-2 rounded-full px-1 py-0.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E3A8A] text-[#F8FAFC] shadow-xs">
              <Flower2 className="h-3.5 w-3.5" />
            </span>
            <span className="font-display text-sm font-extrabold tracking-wide text-[#0F172A]">
              AVELORA FLORIST
            </span>
          </button>

          {/* Desktop Navigation (Always Visible, 4 Menus) */}
          <nav className="hidden items-center gap-1 border-l border-[#E2E8F0] pl-2 md:flex">
            {NAV_PAGES.map((item) => {
              const active = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => onNavigatePage(item.page)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                    active
                      ? 'bg-[#1E3A8A] text-[#F8FAFC] shadow-xs'
                      : 'text-[#0F172A]/85 hover:bg-[#EFF6FF] hover:text-[#1E3A8A]'
                  }`}
                >
                  {item.page === 'builder' && <Sparkles className="h-3 w-3" />}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Cart & Dynamic Account Badge */}
          <div className="flex items-center gap-1.5 border-l border-[#E2E8F0] pl-2">
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-2.5 text-[11px] font-bold text-[#0F172A] transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              aria-label="Buka keranjang"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#1E3A8A]" />
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1E3A8A] px-1 text-[10px] font-extrabold text-white">
                {safeCartCount}
              </span>
            </button>

            {safeUser ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#1E3A8A]/20 bg-white pl-1 pr-2.5 text-[11px] font-bold text-[#0F172A] transition hover:border-[#1E3A8A]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1E3A8A] text-[10px] font-extrabold text-white">
                    {initials}
                  </span>
                  <span className="hidden sm:inline">{firstName}</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 text-left shadow-xl">
                    <div className="border-b border-[#E2E8F0] px-2.5 pb-2">
                      <p className="text-xs font-extrabold text-[#0F172A]">{safeUser.name}</p>
                      <p className="truncate text-[10px] text-[#0F172A]/60">{safeUser.email}</p>
                      {safeUser.phone && (
                        <p className="mt-0.5 text-[10px] text-[#0F172A]/60">{safeUser.phone}</p>
                      )}
                      {safeUser.address && (
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-[#0F172A]/60">
                          {safeUser.address}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        onLogout();
                      }}
                      className="mt-1.5 flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-bold text-[#1E3A8A] hover:bg-[#EFF6FF]"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Keluar Akun
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-2.5 text-[11px] font-bold text-[#0F172A] transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                aria-label="Masuk atau daftar akun"
              >
                <User className="h-3.5 w-3.5 text-[#1E3A8A]" />
                <span className="hidden sm:inline">Masuk</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (< 768px) */}
      <nav
        aria-label="Navigasi Mobile"
        className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-5 border-t border-[#E2E8F0] bg-[#F8FAFC]/95 px-1 py-1.5 backdrop-blur-md md:hidden"
      >
        {[
          { page: 'studio', label: 'Beranda', Icon: Home },
          { page: 'catalog', label: 'Katalog', Icon: Grid },
          { page: 'builder', label: 'Studio 3D', Icon: Sparkles },
          { page: 'orders', label: 'Pesanan', Icon: ClipboardList },
        ].map(({ page, label, Icon }) => {
          const active = currentPage === page;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onNavigatePage(page)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition ${
                active ? 'text-[#1E3A8A]' : 'text-[#0F172A]/60 hover:text-[#1E3A8A]'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-[#1E3A8A]' : ''}`} />
              <span>{label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            if (safeUser) {
              setUserMenuOpen((prev) => !prev);
            } else {
              onOpenAuth('login');
            }
          }}
          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition ${
            safeUser ? 'text-[#1E3A8A]' : 'text-[#0F172A]/60 hover:text-[#1E3A8A]'
          }`}
        >
          <User className="h-4 w-4" />
          <span>{safeUser ? firstName : 'Akun'}</span>
        </button>
      </nav>
    </>
  );
}
