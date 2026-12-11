import { useState } from 'react';
import { ChevronDown, Flower2, LogOut, ShoppingBag, Sparkles, Store, User } from 'lucide-react';

const NAV_PAGES = [
  { page: 'studio', label: 'Home' },
  { page: 'catalog', label: 'Katalog' },
  { page: 'builder', label: 'Studio Buket 3D' },
  { page: 'orders', label: 'Lacak & Bantuan' },
];

export default function Navbar({
  currentPage,
  onNavigatePage,
  cartCount,
  onOpenCart,
  onOpenAuth,
  currentUser,
  onBackStorefront,
  onLogout,
}) {
  const [expanded, setExpanded] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const firstName = currentUser?.name ? currentUser.name.split(' ')[0] : '';
  const activeLabel =
    NAV_PAGES.find((p) => p.page === currentPage)?.label ||
    (currentPage === 'kasir-checkout' ? 'Kasir' : 'Home');

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-4 z-50 flex justify-center px-4">
      <div
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => {
          setExpanded(false);
          setUserMenuOpen(false);
        }}
        className="pointer-events-auto relative flex items-center gap-2 rounded-full border border-[#F43F5E]/65 bg-[#F8FAFC]/95 px-3.5 py-2 text-xs text-[#0F172A] shadow-[0_12px_36px_rgba(61,35,26,0.14)] backdrop-blur-md transition-all duration-300"
      >
        {/* Brand Pill */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-2 rounded-full px-1.5 py-0.5 text-left"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E3A8A] text-[#F8FAFC] shadow-xs">
            <Flower2 className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-sm font-extrabold tracking-wide text-[#0F172A]">
            AVELORA FLORIST
          </span>
          {!expanded && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1E3A8A]">
              • {activeLabel}
              <ChevronDown className="h-3 w-3" />
            </span>
          )}
        </button>

        {/* Expanded Navigation */}
        {expanded && (
          <nav className="flex flex-wrap items-center gap-1 border-l border-[#F43F5E]/40 pl-2">
            <button
              type="button"
              onClick={onBackStorefront}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-bold text-[#0F172A]/80 transition hover:bg-[#E2E8F0]/50 hover:text-[#1E3A8A]"
            >
              <Store className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Fasad</span>
            </button>

            {NAV_PAGES.map((item) => {
              const active = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => {
                    onNavigatePage(item.page);
                    setExpanded(false);
                  }}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                    active
                      ? 'bg-[#1E3A8A] text-[#F8FAFC] shadow-xs'
                      : 'text-[#0F172A]/85 hover:bg-[#E2E8F0]/50 hover:text-[#1E3A8A]'
                  }`}
                >
                  {item.page === 'builder' && <Sparkles className="h-3 w-3" />}
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Cart & Account Icons */}
        <div className="flex items-center gap-1.5 border-l border-[#F43F5E]/40 pl-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex h-8 items-center gap-1.5 rounded-full border border-[#F43F5E]/50 bg-white px-2.5 text-[11px] font-bold text-[#0F172A] transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
            aria-label="Buka keranjang"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#1E3A8A]" />
            <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1E3A8A] px-1 text-[10px] font-extrabold text-white">
  {Number.isFinite(Number(cartCount)) ? Number(cartCount) : 0}
</span>
          </button>

          {currentUser ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[#F43F5E]/50 bg-white px-2.5 text-[11px] font-bold text-[#0F172A] hover:border-[#1E3A8A]"
              >
                <User className="h-3.5 w-3.5 text-[#1E3A8A]" />
                <span className="hidden md:inline">{firstName}</span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-[#F43F5E]/40 bg-white p-2 text-left shadow-xl">
                  <div className="border-b border-[#E2E8F0] px-3 py-2">
                    <p className="text-xs font-bold text-[#0F172A]">{currentUser.name}</p>
                    <p className="truncate text-[10px] text-[#0F172A]/60">{currentUser.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      onLogout();
                    }}
                    className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-[#1E3A8A] hover:bg-[#F8FAFC]"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F43F5E]/50 bg-white text-[#0F172A] transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              aria-label="Masuk atau daftar akun"
            >
              <User className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
