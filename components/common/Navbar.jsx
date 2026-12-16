import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Flower2,
  LogOut,
  Menu,
  ReceiptText,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';

const NAV_PAGES = [
  {
    page: 'studio',
    label: 'Halaman Studio',
    submenus: [
      { id: 'koleksi', label: 'Koleksi Signature' },
      { id: 'custom-info', label: 'Cara Pesan Custom' },
      { id: 'lokasi', label: 'Lokasi & Jam Buka' },
    ],
  },
  {
    page: 'catalog',
    label: 'Katalog',
    submenus: [
      { id: 'all', label: 'Semua Buket' },
      { id: 'flower', label: 'Flower Bouquet' },
      { id: 'money', label: 'Money Bouquet' },
      { id: 'snack', label: 'Snack & Gift' },
      { id: 'graduation', label: 'Graduation' },
    ],
  },
  {
    page: 'builder',
    label: 'Rangkai Custom',
    submenus: [
      { id: 'step-1', label: '1. Pilih Jenis Buket' },
      { id: 'step-2', label: '2. Warna Kertas Wrap' },
      { id: 'step-3', label: '3. Kartu Ucapan' },
    ],
  },
  {
    page: 'kasir',
    label: 'Kasir',
    submenus: [
      { id: 'pengiriman', label: 'Atur Pengiriman' },
      { id: 'pembayaran', label: 'Metode QRIS / Transfer' },
    ],
  },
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
  activeSubmenu,
  onSelectSubmenu,
}) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSub, setSelectedSub] = useState('');
  const dropdownRef = useRef(null);

  const firstName = currentUser?.name ? currentUser.name.split(' ')[0] : '';
  const safeCartCount = Number.isFinite(Number(cartCount)) ? Number(cartCount) : 0;
  const isStaffOrAdmin = ['ADMIN', 'KASIR', 'PETUGAS', 'STAFF', 'STAF'].includes(
    String(currentUser?.role || '').toUpperCase()
  );
  const visibleNavPages = isStaffOrAdmin
    ? NAV_PAGES
    : NAV_PAGES.filter((item) => item.page !== 'kasir');

  const currentTabObj =
    visibleNavPages.find((item) => item.page === currentPage) || visibleNavPages[0];

  useEffect(() => {
    if (currentTabObj?.submenus?.length > 0) {
      setSelectedSub(activeSubmenu || currentTabObj.submenus[0].id);
    }
  }, [currentPage, activeSubmenu, currentTabObj]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectPage = (page) => {
    setMobileMenuOpen(false);
    onNavigatePage(page);
  };

  const handleSubClick = (subId) => {
    setSelectedSub(subId);
    if (onSelectSubmenu) {
      onSelectSubmenu(subId);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* PRIMARY BLUE FOLDER BAR (Seperti Referensi Atas) */}
        <div className="relative flex h-14 items-end justify-between rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#2345A3] to-[#1E3A8A] px-4 shadow-md sm:px-6">
          {/* Kiri: Brand */}
          <button
            type="button"
            onClick={onBackStorefront || (() => handleSelectPage('studio'))}
            className="mb-3 flex items-center gap-2.5 text-left text-white transition hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
              <Flower2 className="h-4 w-4 text-white" />
            </span>
            <span className="font-display text-sm font-bold tracking-[0.14em] sm:text-base">
              AVELORA FLORIST
            </span>
          </button>

          {/* Tengah: Folder Tabs (Tab Aktif Menonjol Putih & Menyatu ke Bawah) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden h-full items-end gap-1 pt-2.5 md:flex"
          >
            {visibleNavPages.map((item, idx) => {
              const active = currentPage === item.page;
              return (
                <div key={item.page} className="flex h-full items-end">
                  <button
                    type="button"
                    onClick={() => handleSelectPage(item.page)}
                    className={`relative flex items-center gap-1.5 px-5 text-xs font-bold tracking-wide transition-all ${
                      active
                        ? 'h-[42px] rounded-t-2xl bg-white text-[#1E3A8A] shadow-xs'
                        : 'mb-2.5 rounded-xl py-2 text-blue-100 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1E3A8A]" />
                    )}
                    <span>{item.label}</span>
                  </button>

                  {/* Garis pemisah tipis antar tab tidak aktif */}
                  {!active &&
                    idx < visibleNavPages.length - 1 &&
                    visibleNavPages[idx + 1].page !== currentPage && (
                      <span className="mb-4 h-3.5 w-[1px] bg-white/20" />
                    )}
                </div>
              );
            })}
          </nav>

          {/* Kanan: Keranjang & Akun */}
          <div className="mb-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] shadow-xs transition hover:bg-blue-50"
              aria-label="Buka keranjang"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keranjang</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1E3A8A] px-1 text-[10px] font-bold text-white">
                {safeCartCount}
              </span>
            </button>

            {currentUser ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <User className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{firstName}</span>
                  <ChevronDown className="h-3 w-3 opacity-80" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 text-left shadow-xl">
                    <div className="border-b border-slate-100 px-3 py-2">
                      <p className="text-xs font-bold text-[#0F172A]">
                        {currentUser.name}
                      </p>
                      <p className="truncate text-[10px] text-slate-500">
                        {currentUser.email}
                      </p>
                    </div>
                    {isStaffOrAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          handleSelectPage('kasir');
                        }}
                        className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <ReceiptText className="h-3.5 w-3.5 text-[#1E3A8A]" />
                        Ke Halaman Kasir
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        onLogout();
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Masuk atau daftar akun"
              >
                <User className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Hamburger Mobile */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white md:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* SECONDARY LAYERED SUBMENU PILL (Kapsul Putih Melayang di Bawah Tab Aktif) */}
        <div className="hidden justify-center md:flex">
          <div className="-mt-1 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1.5 shadow-md">
            {currentTabObj.submenus.map((sub) => {
              const isSubActive = selectedSub === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleSubClick(sub.id)}
                  className={`rounded-full px-3.5 py-1 text-[11px] font-semibold transition-all ${
                    isSubActive
                      ? 'bg-[#1E3A8A] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#1E3A8A]'
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl md:hidden">
            <div className="flex flex-col gap-1">
              {visibleNavPages.map((item) => {
                const active = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => handleSelectPage(item.page)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                      active
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}