'use client';

import { useEffect, useState } from 'react';
import { Clock, Flower2, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import AuthPage from './pages/AuthPage';
import AveloraStudio3D from './studio3d/AveloraStudio3D';
import AveloraStoryVideo from './studio3d/AveloraStoryVideo';
import BackToStudioBar from './common/BackToStudioBar';
import BouquetBuilder from './studio3d/BouquetBuilder';
import CartDrawer from './checkout/CartDrawer';
import CheckoutModal from './checkout/CheckoutModal';
import CustomerKasirPage from './pages/CustomerKasirPage';
import AccountPage from './pages/AccountPage';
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
  if (hash === '#/studio') return { page: 'studio', authMode: 'login' };
  if (hash === '#/katalog' || hash === '#koleksi') return { page: 'catalog', authMode: 'login' };
  if (hash === '#/rangkai' || hash === '#builder') return { page: 'builder', authMode: 'login' };
  if (hash === '#/kasir') return { page: 'kasir-checkout', authMode: 'login' };
  if (hash === '#/akun') return { page: 'akun', authMode: 'login' };
  if (hash === '#/pesanan') return { page: 'orders', authMode: 'login' };
  if (hash === '#/bantuan') return { page: 'help', authMode: 'login' };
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

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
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
    } else if (page === 'akun') {
      setCurrentPage('akun');
      window.location.hash = '#/akun';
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
      qty: addQty,
    };

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((p) => p.id === normalizedItem.id);
      if (existingIndex >= 0) {
        return prev.map((p, idx) => {
          if (idx !== existingIndex) return p;
          const nextQty = Number(p.quantity ?? p.qty ?? 1) + addQty;
          return { ...p, quantity: nextQty, qty: nextQty };
        });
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
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity: nextQty, qty: nextQty } : item
      )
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

  const handleAuthSuccess = (user, persistSession = true) => {
    setCurrentUser(user);
    if (persistSession && user?.remember !== false) {
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
      } catch {
        // Ignore storage errors
      }
    }
    showToast(`Selamat datang, ${user.name}!`);
    if (returnToCheckout) {
      setReturnToCheckout(false);
      navigateToPage('kasir-checkout');
    } else {
      navigateToPage('akun');
    }
  };

  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updatedUser));
    } catch {
      // Ignore storage errors
    }
    showToast('Profil akun berhasil diperbarui');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast('Anda telah keluar dari akun');
  };

  const handleNavigateZone = (zone) => {
    if (zone === 'catalog') {
      navigateToPage('catalog');
    } else if (zone === 'cart') {
      navigateToPage('kasir-checkout');
    } else if (zone === 'custom-room' || zone === 'builder') {
      navigateToPage('builder');
    }
  };

  const cartCount = cartItems.reduce(
    (sum, item) => sum + (Number(item?.quantity ?? item?.qty ?? 0) || 0),
    0
  );
  const cartSubtotal = cartItems.reduce(
    (sum, item) =>
      sum +
      (Number(item?.unitPrice ?? item?.price ?? 0) || 0) *
        (Number(item?.quantity ?? item?.qty ?? 0) || 0),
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
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currentUser={currentUser}
        onOpenAuth={(mode) => handleOpenAuth(mode, false)}
        onBackStorefront={() => navigateToPage('storefront')}
        onLogout={handleLogout}
      />

      <main key={currentPage} className="animate-page-enter flex-1">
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
              onAddToCart={handleAddToCart}
              onGoToBuilder={() => navigateToPage('builder')}
              onGoToKasir={() => navigateToPage('kasir-checkout')}
            />
          </>
        )}

        {/* HALAMAN KHUSUS RANGKAI BUKET (#/rangkai) */}
        {currentPage === 'builder' && (
          <BouquetBuilder
            onAddToCart={handleAddToCart}
            onGoToKasir={() => navigateToPage('kasir-checkout')}
            onBackStudio={() => navigateToPage('studio')}
            onOpenSpecialRoom={() => setIsSpecialRoomOpen(true)}
          />
        )}

        {/* HALAMAN LACAK PESANAN, STRUK & BUTUH BANTUAN (#/pesanan, #/bantuan) */}
        {(currentPage === 'orders' || currentPage === 'help') && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="Layanan Pelanggan AVELORA"
              title="Lacak Pesanan, Struk Digital & Bantuan"
              subtitle="Pantau 9 tahap pengiriman, unduh struk minimarket, ajukan retur, dan beri ulasan"
            />
            <CustomerOrdersHelpPage
              initialTab={currentPage === 'help' ? 'help' : 'tracking'}
              currentUser={currentUser}
              onShowToast={showToast}
            />
          </>
        )}

        {/* HALAMAN KHUSUS KASIR & PENGIRIMAN (#/kasir) */}
        {currentPage === 'kasir-checkout' && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="Meja Kasir & POS"
              title="Kasir, Estimasi GoSend & Pembayaran QRIS"
              subtitle="Periksa keranjang belanja, cek ongkir GoSend/Maps, dan selesaikan QRIS instan"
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