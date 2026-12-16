'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Flower2,
  HelpCircle,
  LogOut,
  Menu,
  PackageSearch,
  ReceiptText,
  ShoppingBag,
  User,
  UserCog,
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

  const scrollToMatchingSection = (keywords = []) => {
    const sections = Array.from(document.querySelectorAll('section, div[id]'));
    const target = sections.find((el) => {
      const idText = `${el.id || ''} ${el.textContent?.slice(0, 120) || ''}`.toLowerCase();
      return keywords.some((kw) => idText.includes(kw));
    });
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubClick = (subId) => {
    setSelectedSub(subId);
    setMobileMenuOpen(false);

    if (onSelectSubmenu) {
      onSelectSubmenu(subId);
    }

    // Dispatch event global agar komponen Katalog / Builder ikut merespons filter/step
    window.dispatchEvent(
      new CustomEvent('avelora-submenu-change', {
        detail: { page: currentPage, subId },
      })
    );

    // 1. Submenu di Halaman Studio
    if (subId === 'koleksi') {
      handleSelectPage('catalog');
      return;
    }
    if (subId === 'custom-info') {
      if (currentPage !== 'studio') {
        handleSelectPage('studio');
        setTimeout(() => scrollToMatchingSection(['cara pesan', 'proses', 'rangkai']), 250);
      } else {
        scrollToMatchingSection(['cara pesan', 'proses', 'rangkai']);
      }
      return;
    }
    if (subId === 'lokasi') {
      if (currentPage !== 'studio') {
        handleSelectPage('studio');
        setTimeout(() => scrollToMatchingSection(['lokasi', 'kemang', 'jam buka', 'maps']), 250);
      } else {
        scrollToMatchingSection(['lokasi', 'kemang', 'jam buka', 'maps']);
      }
      return;
    }

    // 2. Submenu di Halaman Katalog (Filter Kategori)
    if (['all', 'flower', 'money', 'snack', 'graduation'].includes(subId)) {
      if (currentPage !== 'catalog') {
        handleSelectPage('catalog');
      }
      setTimeout(() => {
        const buttons = Array.from(document.querySelectorAll('main button'));
        const labelMap = {
          all: 'semua',
          flower: 'flower',
          money: 'money',
          snack: 'snack',
          graduation: 'graduation',
        };
        const matchBtn = buttons.find((b) =>
          b.textContent?.toLowerCase().includes(labelMap[subId])
        );
        matchBtn?.click();
      }, 150);
      return;
    }

    // 3. Submenu di Halaman Rangkai Custom (Step 1 - 3)
    if (['step-1', 'step-2', 'step-3'].includes(subId)) {
      if (currentPage !== 'builder') {
        handleSelectPage('builder');
      }
      setTimeout(() => {
        const stepMap = {
          'step-1': ['jenis', 'tipe', 'isi buket', 'langkah 1'],
          'step-2': ['kertas', 'wrap', 'warna', 'langkah 2'],
          'step-3': ['ucapan', 'kartu', 'catatan', 'langkah 3'],
        };
        scrollToMatchingSection(stepMap[subId] || []);
      }, 150);
      return;
    }

    // 4. Submenu di Halaman Kasir / Checkout
    if (subId === 'pengiriman' || subId === 'pembayaran') {
      if (currentPage !== 'checkout' && currentPage !== 'kasir') {
        handleSelectPage('checkout');
      }
      setTimeout(() => {
        scrollToMatchingSection(
          subId === 'pengiriman' ? ['pengiriman', 'gosend', 'kurir'] : ['qris', 'pembayaran', 'transfer']
        );
      }, 150);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* PRIMARY BLUE FOLDER BAR */}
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

          {/* Tengah: Folder Tabs */}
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
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-1.5 text-left shadow-xl">
                    <div className="border-b border-slate-100 px-3 py-2">
                      <p className="text-xs font-bold text-[#0F172A]">
                        {currentUser.name}
                      </p>
                      <p className="truncate text-[10px] text-slate-500">
                        {currentUser.email}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        handleSelectPage('akun');
                      }}
                      className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <UserCog className="h-3.5 w-3.5 text-[#1E3A8A]" />
                      Profil Akun Saya
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        handleSelectPage('orders');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <PackageSearch className="h-3.5 w-3.5 text-[#1E3A8A]" />
                      Lacak Pesanan &amp; Struk
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        handleSelectPage('help');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <HelpCircle className="h-3.5 w-3.5 text-[#1E3A8A]" />
                      Pusat Bantuan &amp; Retur
                    </button>

                    {isStaffOrAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          handleSelectPage('kasir');
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#1E3A8A] hover:bg-blue-50"
                      >
                        <ReceiptText className="h-3.5 w-3.5 text-[#1E3A8A]" />
                        Ke Halaman Kasir (POS)
                      </button>
                    )}

                    <div className="my-1 border-t border-slate-100" />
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

        {/* SECONDARY LAYERED SUBMENU PILL */}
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

              {/* Submenu di Mobile Drawer */}
              {currentTabObj?.submenus?.length > 0 && (
                <div className="mt-2 border-t border-slate-100 pt-2">
                  <p className="px-3.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Menu Cepat {currentTabObj.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5 px-2">
                    {currentTabObj.submenus.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleSubClick(sub.id)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          selectedSub === sub.id
                            ? 'bg-[#1E3A8A] text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}