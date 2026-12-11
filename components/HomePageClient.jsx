'use client';

import { useEffect, useState } from 'react';
import { Clock, Flower2, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { markOrderPaidAndProcessing } from '../lib/aveloraStore';
import { navigateAdmin } from './admin/routes/adminRoutes';
import AuthPage from './pages/AuthPage';
import AveloraStudio3D from './studio3d/AveloraStudio3D';
import AveloraStoryVideo from './studio3d/AveloraStoryVideo';
import BackToStudioBar from './common/BackToStudioBar';
import BouquetBuilder from './studio3d/BouquetBuilder';
import CartDrawer from './checkout/CartDrawer';
import CheckoutModal from './checkout/CheckoutModal';
import CustomerKasirPage from './pages/CustomerKasirPage';
import CustomerOrdersHelpPage from './pages/CustomerOrdersHelpPage';
import Navbar from './common/Navbar';
import SignatureCatalog from './storefront/SignatureCatalog';
import SpecialOccasionModal from './checkout/SpecialOccasionModal';
import StorefrontPage from './storefront/StorefrontPage';
import dynamic from 'next/dynamic';
import StoryAndProcessSections from './storefront/StoryAndProcessSections';
const StudioLocationSection = dynamic(() => import('./storefront/StudioLocationSection'), { ssr: false });
import TestimonialsAndGallery from './storefront/TestimonialsAndGallery';
import AdminApp from './admin/pages/AdminApp';
import KasirApp from './kasir/pages/KasirApp';
import { parseAdminLocation } from './admin/routes/adminRoutes';
import { OPEN_ORDER_SLOTS, STUDIO_INFO } from '../lib/data/floristData';
import { formatIDR } from '../lib/formatters';

const CART_STORAGE_KEY = 'avelora_cart_v2';
const SESSION_STORAGE_KEY = 'avelora_session_v1';

function resolveCustomerRoute() {
  if (typeof window === 'undefined') return { page: 'storefront', authMode: 'login' };
  const hash = window.location.hash;
  if (hash === '#/login') return { page: 'auth', authMode: 'login' };
  if (hash === '#/register') return { page: 'auth', authMode: 'register' };
  if (hash === '#/staff-login') return { page: 'staff-login', authMode: 'login' };
  if (hash === '#/studio') return { page: 'studio', authMode: 'login' };
  if (hash === '#/katalog' || hash === '#koleksi') return { page: 'catalog', authMode: 'login' };
  if (hash === '#/rangkai' || hash === '#builder') return { page: 'builder', authMode: 'login' };
  if (hash === '#/kasir') return { page: 'kasir-checkout', authMode: 'login' };
  if (hash === '#/pesanan') return { page: 'orders', authMode: 'login' };
  if (hash === '#/bantuan') return { page: 'help', authMode: 'login' };
  if (hash.startsWith('#/payment-success')) {
    const queryStr = hash.split('?')[1] || '';
    const params = new URLSearchParams(queryStr);
    return {
      page: 'payment-success',
      authMode: 'login',
      paymentOrder: params.get('order') || '',
      paymentTotal: Number(params.get('total') || 0),
    };
  }
  return { page: 'storefront', authMode: 'login' };
}

export default function App() {
  const [adminRoute, setAdminRoute] = useState({
    isAdminRoute: false,
    isKasirRoute: false,
    path: '/',
  });
  const [currentPage, setCurrentPage] = useState('storefront'); // 'storefront' | 'studio' | 'catalog' | 'builder' | 'kasir-checkout' | 'auth'
  const [authMode, setAuthMode] = useState('login');
  const [isMounted, setIsMounted] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState({ order: 'AVL-DEMO-001', total: 0 });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item) => {
          const itemName = item?.name || item?.title;
          const itemPrice = Number(item?.unitPrice ?? item?.price);
          const itemQty = Number(item?.quantity ?? item?.qty ?? 1);
          return Boolean(itemName) && Number.isFinite(itemPrice) && itemPrice > 0 && !Number.isNaN(itemQty) && itemQty > 0;
        })
        .map((item) => {
          const itemName = item.name || item.title;
          const itemPrice = Number(item.unitPrice ?? item.price);
          const itemQty = Number(item.quantity ?? item.qty ?? 1);
          return {
            ...item,
            name: itemName,
            title: itemName,
            price: itemPrice,
            unitPrice: itemPrice,
            qty: itemQty,
            quantity: itemQty,
          };
        });
    } catch {
      return [];
    }
  });
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [returnToCheckout, setReturnToCheckout] = useState(false);

  const [selectedSlotId, setSelectedSlotId] = useState(OPEN_ORDER_SLOTS[0].id);
  const [catalogCategory, setCatalogCategory] = useState('Semua');
  const [catalogSortBy, setCatalogSortBy] = useState('newest');
  const [catalogProductId, setCatalogProductId] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSpecialRoomOpen, setIsSpecialRoomOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    const syncRoute = () => {
      const nextAdminRoute = parseAdminLocation();
      setAdminRoute(nextAdminRoute);

      if (nextAdminRoute.isAdminRoute || nextAdminRoute.isKasirRoute) {
        return;
      }

      try {
        const saved = localStorage.getItem(SESSION_STORAGE_KEY);
        setCurrentUser(saved ? JSON.parse(saved) : null);
      } catch {
        // Ignore storage errors
      }

      const resolved = resolveCustomerRoute();
      setAuthMode(resolved.authMode);
      setCurrentPage(resolved.page);
      if (resolved.page === 'payment-success') {
        const orderCode = resolved.paymentOrder || 'AVL-DEMO-001';
        markOrderPaidAndProcessing(orderCode);
        setPaymentInfo({
          order: orderCode,
          total: Number(resolved.paymentTotal) || 0,
        });
      }
      window.scrollTo(0, 0);
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('avelora-route-change', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('avelora-route-change', syncRoute);
    };
  }, []);

  const navigateToPage = (page, nextAuthMode = 'login') => {
    if (page === 'auth') {
      setAuthMode(nextAuthMode);
      setCurrentPage('auth');
      window.location.hash = nextAuthMode === 'register' ? '#/register' : '#/login';
    } else if (page === 'storefront') {
      setCurrentPage('storefront');
      window.location.hash = '#/depan';
    } else if (page === 'catalog') {
      setCurrentPage('catalog');
      window.location.hash = '#/katalog';
    } else if (page === 'builder') {
      setCurrentPage('builder');
      window.location.hash = '#/rangkai';
    } else if (page === 'kasir-checkout') {
      setCurrentPage('kasir-checkout');
      window.location.hash = '#/kasir';
    } else if (page === 'orders') {
      setCurrentPage('orders');
      window.location.hash = '#/pesanan';
    } else if (page === 'help') {
      setCurrentPage('help');
      window.location.hash = '#/bantuan';
    } else {
      setCurrentPage('studio');
      window.location.hash = '#/studio';
    }
    window.scrollTo(0, 0);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2400);
  };

  const handleAddToCart = (item) => {
    const itemTitle = item?.title || item?.name || item?.nama || 'Buket Avelora';
    const itemPrice = Number(item?.unitPrice ?? item?.price ?? item?.harga ?? 0);
    const addQty = Number(item?.quantity ?? item?.qty ?? 1);
    const normalizedItem = {
      ...item,
      title: itemTitle,
      name: itemTitle,
      unitPrice: itemPrice,
      price: itemPrice,
      quantity: addQty,
    };

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((p) => p.id === normalizedItem.id);
      if (existingIndex >= 0) {
        return prev.map((p, idx) =>
          idx === existingIndex
            ? { ...p, quantity: Number(p.quantity ?? p.qty ?? 1) + addQty }
            : p
        );
      }
      return [...prev, normalizedItem];
    });
    showToast(`${itemTitle} masuk ke keranjang`);
  };

  const handleUpdateQty = (itemId, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== itemId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: nextQty, qty: nextQty } : item))
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenAuth = (mode = 'login', fromCheckout = false) => {
    setReturnToCheckout(fromCheckout);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    navigateToPage('auth', mode);
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
      window.dispatchEvent(new Event('avelora:session-updated'));
    } catch {
      // Ignore storage errors
    }
    navigateToPage('studio');
    showToast(`Selamat datang, ${user.name}!`);
    if (returnToCheckout) {
      setReturnToCheckout(false);
      navigateToPage('kasir-checkout');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      window.dispatchEvent(new Event('avelora:session-updated'));
    } catch {
      // Ignore storage errors
    }
    showToast('Anda telah keluar dari akun');
  };

  const handleNavigateZone = (zone, options) => {
    if (zone === 'catalog') {
      setCatalogCategory(options?.category || 'Semua');
      setCatalogSortBy(options?.sortBy || 'newest');
      setCatalogProductId(options?.productId || null);
      navigateToPage('catalog');
    } else if (zone === 'cart') {
      navigateToPage('kasir-checkout');
    } else if (zone === 'custom-room' || zone === 'builder') {
      navigateToPage('builder');
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + Number(item.quantity ?? item.qty ?? 0), 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.unitPrice ?? item.price ?? 0) * Number(item.quantity ?? item.qty ?? 0),
    0
  );

  // AREA KHUSUS KASIR STAF (/kasir/login, /kasir/pos, /kasir/payments, /kasir/history)
  if (adminRoute.isKasirRoute) {
    return <KasirApp kasirPath={adminRoute.adminPath} />;
  }

  // AREA KHUSUS ADMIN (/admin/*)
  if (adminRoute.isAdminRoute) {
    return <AdminApp adminPath={adminRoute.adminPath} />;
  }

  // HALAMAN DEPAN TOKO (EXTERIOR STOREFRONT: / atau #/depan)
  if (currentPage === 'storefront') {
    return (
      <div className="animate-page-enter">
        <StorefrontPage
          onEnterStudio={() => navigateToPage('studio')}
          onOpenAuth={(mode) => handleOpenAuth(mode, false)}
          currentUser={currentUser}
          cartCount={cartCount}
        />
      </div>
    );
  }

  // HALAMAN PORTAL INTERNAL STUDIO (#/staff-login)
  if (currentPage === 'staff-login') {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1E3A8A] px-4 py-12 text-white">
        <button
          type="button"
          onClick={() => navigateToPage('storefront')}
          className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-xs transition hover:bg-white/20 hover:text-white sm:left-6 sm:top-6"
        >
          ← Kembali ke Toko Pembeli
        </button>

        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#0F172A]/90 p-7 shadow-2xl backdrop-blur-md">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#93C5FD]">
              INTERNAL WORKSPACE • STAFF ONLY
            </span>
            <h1 className="font-display mt-3 text-2xl font-bold text-white">
              Portal Karyawan &amp; Admin Avelora
            </h1>
            <p className="mt-1 text-xs text-slate-300">
              Masuk ke Dashboard Internal, Manajemen Pesanan, atau Kasir POS.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              const email = String(form.get('email') || '').toLowerCase();
              if (email.includes('kasir') || email.includes('florist') || email.includes('petugas')) {
                navigateAdmin('/kasir/login');
              } else {
                navigateAdmin('/admin/login');
              }
            }}
            className="mt-6 space-y-3 text-xs"
          >
            <div>
              <label className="mb-1 block font-semibold text-slate-200">ID / Email Pegawai</label>
              <input
                name="email"
                type="email"
                required
                defaultValue="admin@avelora.id"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#60A5FA]"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-200">Kata Sandi</label>
              <input
                name="password"
                type="password"
                required
                defaultValue="••••••••"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#60A5FA]"
              />
            </div>
            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-[#1E3A8A] py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#2563EB]"
            >
              Masuk ke Portal Internal →
            </button>
          </form>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="mb-2.5 text-center text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              Pilihan Peran (Demo Cepat)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => navigateAdmin('/admin/login')}
                className="rounded-xl border border-white/15 bg-white/5 px-2 py-2 text-[11px] font-semibold text-slate-200 transition hover:border-[#60A5FA] hover:bg-white/10"
              >
                Admin / Owner
              </button>
              <button
                type="button"
                onClick={() => navigateAdmin('/kasir/login')}
                className="rounded-xl border border-white/15 bg-white/5 px-2 py-2 text-[11px] font-semibold text-slate-200 transition hover:border-[#60A5FA] hover:bg-white/10"
              >
                Kasir Studio (POS)
              </button>
              <button
                type="button"
                onClick={() => navigateAdmin('/kasir/login')}
                className="rounded-xl border border-white/15 bg-white/5 px-2 py-2 text-[11px] font-semibold text-slate-200 transition hover:border-[#60A5FA] hover:bg-white/10"
              >
                Florist / Petugas
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // HALAMAN LOGIN & DAFTAR AKUN (#/login, #/register)
  if (currentPage === 'auth') {
    return (
      <div className="animate-page-enter">
        <AuthPage
          key={authMode}
          initialMode={authMode}
          onBackStorefront={() => {
            setReturnToCheckout(false);
            navigateToPage('storefront');
          }}
          onEnterStudio={() => {
            setReturnToCheckout(false);
            navigateToPage('studio');
          }}
          onAuthSuccess={handleAuthSuccess}
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        currentPage={currentPage}
        onNavigatePage={navigateToPage}
        cartCount={isMounted ? cartCount : 0}
        onOpenCart={() => setIsCartOpen(true)}
        currentUser={isMounted ? currentUser : null}
        onOpenAuth={(mode) => handleOpenAuth(mode, false)}
        onBackStorefront={() => navigateToPage('storefront')}
        onLogout={handleLogout}
      />

      <main key={currentPage} className="animate-page-enter flex-1 pb-16 md:pb-0">
        {/* HALAMAN DALAM STUDIO (#/studio): Dalam Studio + Kartu Harapan + 4 Langkah + Testimoni + Lokasi */}
        {currentPage === 'studio' && (
          <>
            <AveloraStudio3D
              selectedSlotId={selectedSlotId}
              onSelectSlot={setSelectedSlotId}
              onNavigateZone={handleNavigateZone}
            />
            <AveloraStoryVideo
              onGoToCatalog={() => navigateToPage('catalog')}
              onGoToBuilder={() => navigateToPage('builder')}
            />
            <StoryAndProcessSections onNavigatePage={navigateToPage} />
            <TestimonialsAndGallery />
            <StudioLocationSection onGoToKasir={() => navigateToPage('kasir-checkout')} />
          </>
        )}

        {/* HALAMAN KHUSUS KATALOG (#/katalog) */}
        {currentPage === 'catalog' && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="Kulkas Display & Koleksi"
              title="Katalog Rak Display AVELORA"
              subtitle="Pilih buket signature atau custom isi & warna kertas Korean wrap"
            />
            <SignatureCatalog
              initialCategory={catalogCategory}
              initialSortBy={catalogSortBy}
              initialProductId={catalogProductId}
              onAddToCart={handleAddToCart}
              onGoToBuilder={() => navigateToPage('builder')}
              onGoToKasir={() => navigateToPage('kasir-checkout')}
            />
          </>
        )}

        {/* HALAMAN KHUSUS RANGKAI BUKET (#/rangkai) */}
        {currentPage === 'builder' && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="Custom Bouquet & Gift"
              title="Rangkai Sendiri & Cek Harga Per Tangkai"
              subtitle="Pilih tangkai bunga, uang, sayuran, kopi, 7 warna kertas Korean wrap & kartu ucapan"
              rightSlot={
                <button
                  type="button"
                  onClick={() => setIsSpecialRoomOpen(true)}
                  className="rounded-full border border-[#F43F5E]/60 bg-[#FAF4F6] px-4 py-2 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#F43F5E]/25"
                >
                  Inspirasi Momen Spesial
                </button>
              }
            />
            <BouquetBuilder
              onAddToCart={handleAddToCart}
              onGoToKasir={() => navigateToPage('kasir-checkout')}
            />
          </>
        )}

        {/* HALAMAN LACAK PESANAN, STRUK & BUTUH BANTUAN (#/pesanan, #/bantuan) */}
        {(currentPage === 'orders' || currentPage === 'help') && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="Layanan Pelanggan AVELORA"
              title="Lacak Pesanan, E-Receipt & Bantuan"
              subtitle="Pantau 9 tahap pengiriman, unduh E-Receipt resmi Avelora, ajukan retur, dan beri ulasan"
            />
            <CustomerOrdersHelpPage
              initialTab={currentPage === 'help' ? 'help' : 'tracking'}
              currentUser={isMounted ? currentUser : null}
              onShowToast={showToast}
              onOpenAuth={() => handleOpenAuth('login', false)}
              onAddToCart={handleAddToCart}
              onGoToKasir={() => navigateToPage('kasir-checkout')}
            />
          </>
        )}

        {/* HALAMAN KONFIRMASI PEMBAYARAN SUKSES (#/payment-success) */}
        {currentPage === 'payment-success' && (
          <section className="mx-auto max-w-xl px-4 pb-20 pt-28 sm:px-6">
            <div className="overflow-hidden rounded-3xl border border-[#1E3A8A]/15 bg-[#FFFDF9] shadow-2xl shadow-[#0F172A]/10">
              {/* Boutique Navy Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1E40AF] px-6 py-7 text-center text-white">
                {/* Subtle Botanical Corner Accent */}
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-white/10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M20,100 C40,60 70,40 110,20 M60,60 C55,35 70,20 90,15 M60,60 C80,65 95,55 105,40"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="90" cy="15" r="5" fill="currentColor" />
                  <circle cx="105" cy="40" r="4" fill="currentColor" />
                </svg>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#BFDBFE] backdrop-blur-xs">
                  VERIFIED BOUTIQUE ORDER
                </span>
                <p className="mt-2.5 font-serif text-xs font-semibold tracking-[0.24em] text-[#E2E8F0]">
                  AVELORA FLORIST &amp; GIFT STUDIO
                </p>
                <h1 className="font-display mt-1.5 text-3xl font-bold text-white">
                  Pembayaran Berhasil!
                </h1>
                <p className="mt-1 text-xs text-[#E2E8F0]/85">
                  Avelora Digital E-Receipt · Pesananmu sedang diteruskan ke florist kami.
                </p>
              </div>

              <div className="p-6 sm:p-7">
                {/* 3-Step Visual Progress: Perjalanan Buketmu */}
                <div className="mb-6">
                  <p className="mb-3 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#1E3A8A]">
                    Perjalanan Buketmu
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="flex flex-col items-center">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="mt-1.5 text-[10px] font-bold leading-tight text-[#0F172A]">
                        Pembayaran Diterima
                      </span>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E3A8A] text-white ring-4 ring-[#1E3A8A]/15">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
                        </svg>
                      </span>
                      <span className="mt-1.5 text-[10px] font-bold leading-tight text-[#1E3A8A]">
                        Sedang Dirangkai Florist
                      </span>
                    </div>

                    <div className="flex flex-col items-center opacity-50">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#64748B]">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14l-1.5 9h-11L5 8zm4 0V6a3 3 0 016 0v2" />
                        </svg>
                      </span>
                      <span className="mt-1.5 text-[10px] font-semibold leading-tight text-[#475569]">
                        Siap Dikirim / Diambil
                      </span>
                    </div>
                  </div>
                </div>

                {/* Elegant Receipt Details */}
                <div className="space-y-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#0F172A]/60">Nomor Order</span>
                    <strong className="font-bold text-[#0F172A]">
                      {paymentInfo.order || 'AVL-DEMO-001'}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#0F172A]/60">Tanggal &amp; Waktu</span>
                    <strong className="font-semibold text-[#0F172A]">
                      {isMounted ? new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '-'}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#0F172A]/60">Total Dibayar</span>
                    <strong className="font-bold text-[#1E3A8A]">
                      Rp {Number(paymentInfo.total || 0).toLocaleString('id-ID')}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#0F172A]/60">Metode Pembayaran</span>
                    <strong className="font-bold text-[#0F172A]">QRIS Instan</strong>
                  </div>
                  <div className="flex items-center justify-between border-t border-dashed border-[#CBD5E1] pt-2">
                    <span className="text-[#0F172A]/60">Estimasi Selesai Rangkai</span>
                    <strong className="font-bold text-[#1E3A8A]">± 45–60 menit</strong>
                  </div>
                </div>

                {/* Florist Greeting-Card Note */}
                <div className="mt-4 rounded-2xl border border-[#1E3A8A]/15 bg-[#EFF6FF]/70 p-3.5 text-center text-[11px] italic leading-relaxed text-[#1E3A8A]">
                  “Setiap tangkai dirangkai segar khusus untuk momen spesialmu. Kamu bisa meminta
                  foto hasil akhir buket melalui Chat Studio sebelum kurir berangkat.”
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigateToPage('orders')}
                    className="w-full rounded-full bg-[#1E3A8A] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F172A]"
                  >
                    Lacak Status Buket
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToPage('help')}
                    className="w-full rounded-full border border-[#1E3A8A]/25 bg-white py-3 text-sm font-bold text-[#1E3A8A] transition hover:bg-[#EFF6FF]"
                  >
                    Chat Studio (Minta Foto Buket)
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToPage('studio')}
                    className="mt-1 text-xs font-semibold text-[#0F172A]/60 underline-offset-4 hover:text-[#1E3A8A] hover:underline"
                  >
                    Kembali ke Beranda
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* HALAMAN KHUSUS KASIR & PENGIRIMAN (#/kasir) */}
        {currentPage === 'kasir-checkout' && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="CHECKOUT & PEMBAYARAN"
              title="Checkout & Pengiriman Buket"
              subtitle="Periksa keranjang belanja, pilih pengiriman Dalam/Luar Kota atau Ambil di Studio, dan selesaikan pembayaran"
            />
            <CustomerKasirPage
              items={cartItems}
              selectedSlotId={selectedSlotId}
              onSelectSlot={setSelectedSlotId}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              currentUser={currentUser}
              onGoToCatalog={() => navigateToPage('catalog')}
              onGoToBuilder={() => navigateToPage('builder')}
            />
          </>
        )}
      </main>

      {/* Boutique Sage & Warm Cream 4-Column Footer */}
      <footer className="border-t border-[#0F172A]/10 bg-[#0F172A] text-[#FFFFFF]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-left sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <Flower2 className="h-5 w-5 text-[#F43F5E]" />
              <span className="font-display text-2xl font-bold tracking-wide text-white">
                AVELORA
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#FFFFFF]/75">
              {STUDIO_INFO.tagline}. Custom buket bunga segar, artificial, uang, boneka, kopi, dan
              bahan dapur.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F43F5E]">
              Halaman Studio
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#FFFFFF]/85">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPage('storefront')}
                  className="hover:text-white hover:underline"
                >
                  Halaman Depan Toko
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPage('catalog')}
                  className="hover:text-white hover:underline"
                >
                  Kulkas Display &amp; Katalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPage('builder')}
                  className="hover:text-white hover:underline"
                >
                  Rangkai Buket Custom
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPage('kasir-checkout')}
                  className="hover:text-white hover:underline"
                >
                  Kasir, GoSend &amp; QRIS
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F43F5E]">
              Studio &amp; Maps
            </p>
            <div className="mt-3 space-y-2 text-xs text-[#FFFFFF]/85">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F5E]" />
                <span>{STUDIO_INFO.address}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F5E]" />
                <span>{STUDIO_INFO.operatingHours}</span>
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F43F5E]">
              GoSend, QRIS &amp; Kontak
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#FFFFFF]/80">
              Menerima pembayaran instan <strong>QRIS</strong> dan pengiriman{' '}
              <strong>GoSend Instant / Same-Day / GoCar</strong>.
            </p>
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#93C5FD] hover:text-[#0F172A]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#F43F5E]" />
              Chat WhatsApp Studio
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-4 text-center text-[11px] text-[#FFFFFF]/60">
          © 2026 {STUDIO_INFO.name} • {STUDIO_INFO.instagram}
        </div>
      </footer>

      {cartCount > 0 && !isCartOpen && !isCheckoutOpen && currentPage !== 'kasir-checkout' && (
        <div className="fixed bottom-4 left-4 right-4 z-30 md:hidden">
          <button
            type="button"
            onClick={() => navigateToPage('kasir-checkout')}
            className="flex w-full items-center justify-between rounded-full bg-[#0F172A] px-5 py-3.5 text-sm font-bold text-[#FFFFFF] shadow-xl"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-[#F43F5E]" />
              {cartCount} Item di Keranjang
            </span>
            <span>{formatIDR(cartSubtotal)} • Ke Kasir</span>
          </button>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-full bg-[#1E3A8A] px-5 py-2.5 text-xs font-bold text-white shadow-lg">
          {toastMessage}
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          navigateToPage('kasir-checkout');
        }}
      />

      <SpecialOccasionModal
        isOpen={isSpecialRoomOpen}
        onClose={() => setIsSpecialRoomOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        key={currentUser?.email || 'guest'}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        selectedSlotId={selectedSlotId}
        onSelectSlot={setSelectedSlotId}
        onClearCart={handleClearCart}
        currentUser={currentUser}
        onOpenAuth={(mode) => handleOpenAuth(mode, true)}
      />
    </div>
  );
}