'use client';

import { Component, useEffect, useState } from 'react';
import { Clock, Flower2, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import AuthPage from './pages/AuthPage';
import dynamic from 'next/dynamic';
const AveloraStudio3D = dynamic(() => import('./studio3d/AveloraStudio3D'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] items-center justify-center bg-[#0F172A] text-sm font-medium text-white/70">
      Memuat Studio 3D AVELORA...
    </div>
  ),
});
import AveloraStoryVideo from './studio3d/AveloraStoryVideo';
import StorefrontPage from './storefront/StorefrontPage';
import BackToStudioBar from './common/BackToStudioBar';
import BouquetBuilder from './studio3d/BouquetBuilder';
import CartDrawer from './checkout/CartDrawer';
import CheckoutModal from './checkout/CheckoutModal';
import CustomerKasirPage from './pages/CustomerKasirPage';
import AccountPage from './pages/AccountPage';
import CustomerOrdersHelpPage from './pages/CustomerOrdersHelpPage';
import CustomerChatPage from './pages/CustomerChatPage';
import Navbar from './common/Navbar';
import SignatureCatalog from './storefront/SignatureCatalog';
import SpecialOccasionModal from './checkout/SpecialOccasionModal';
import StoryAndProcessSections from './storefront/StoryAndProcessSections';
const StudioLocationSection = dynamic(() => import('./storefront/StudioLocationSection'), { ssr: false });

class StudioErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || '' };
  }
  componentDidCatch(error, info) {
    console.error('StudioErrorBoundary caught an error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[420px] flex-col items-center justify-center bg-[#0F172A] px-6 py-16 text-center text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            AVELORA 3D Studio
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold">
            Tampilan 3D tidak tersedia di perangkat ini
          </h2>
          <p className="mt-2 max-w-md text-xs text-slate-300">
            Anda tetap dapat menjelajahi koleksi buket kami melalui Katalog atau Rangkai Custom.
          </p>
          <button
            type="button"
            onClick={this.props.onFallbackCatalog}
            className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0F172A] transition hover:bg-amber-100"
          >
            Buka Katalog Buket
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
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

  // Normalisasi URL lama ber-hash (#/...) ke clean path
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    const cleanPath = window.location.hash.slice(1);
    window.history.replaceState({}, '', cleanPath);
  }

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/login') return { page: 'auth', authMode: 'login' };
  if (pathname === '/register') return { page: 'auth', authMode: 'register' };
  if (pathname === '/studio') return { page: 'studio', authMode: 'login' };
  if (pathname === '/katalog' || pathname === '/koleksi') return { page: 'catalog', authMode: 'login' };
  if (pathname === '/rangkai' || pathname === '/builder') return { page: 'builder', authMode: 'login' };
  if (pathname === '/checkout' || pathname === '/kasir') return { page: 'checkout', authMode: 'login' };
  if (pathname === '/akun') return { page: 'akun', authMode: 'login' };
  if (pathname === '/pesanan') return { page: 'orders', authMode: 'login' };
  if (pathname === '/bantuan') return { page: 'help', authMode: 'login' };
  if (pathname === '/chat') return { page: 'chat', authMode: 'login' };
  return { page: 'storefront', authMode: 'login' };
}

export default function App() {
  const [adminRoute, setAdminRoute] = useState({
    isAdminRoute: false,
    isKasirRoute: false,
    path: '/',
  });
  const [currentPage, setCurrentPage] = useState('storefront');
  const [authMode, setAuthMode] = useState('login');

  // State awal dikosongkan agar SSR Server dan Client cocok (mencegah Hydration Error)
  const [isHydrated, setIsHydrated] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [returnToCheckout, setReturnToCheckout] = useState(false);

  const [selectedSlotId, setSelectedSlotId] = useState(OPEN_ORDER_SLOTS[0].id);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSpecialRoomOpen, setIsSpecialRoomOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Muat data cart & session dari localStorage HANYA setelah komponen jalan di browser
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }

      const savedUser = localStorage.getItem(SESSION_STORAGE_KEY);
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch {
      // Ignore storage errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Simpan cartItems ke localStorage hanya setelah proses load awal selesai (isHydrated === true)
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems, isHydrated]);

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
    let targetPath = '/';
    if (page === 'auth') {
      setAuthMode(nextAuthMode);
      setCurrentPage('auth');
      targetPath = nextAuthMode === 'register' ? '/register' : '/login';
    } else if (page === 'storefront') {
      setCurrentPage('storefront');
      targetPath = '/';
    } else if (page === 'catalog') {
      setCurrentPage('catalog');
      targetPath = '/katalog';
    } else if (page === 'builder') {
      setCurrentPage('builder');
      targetPath = '/rangkai';
    } else if (page === 'checkout' || page === 'kasir-checkout') {
      setCurrentPage('checkout');
      targetPath = '/checkout';
    } else if (page === 'kasir') {
      window.location.href = '/kasir';
      return;
    } else if (page === 'akun') {
      setCurrentPage('akun');
      targetPath = '/akun';
    } else if (page === 'orders') {
      setCurrentPage('orders');
      targetPath = '/pesanan';
    } else if (page === 'help') {
      setCurrentPage('help');
      targetPath = '/bantuan';
    } else if (page === 'chat') {
      setCurrentPage('chat');
      targetPath = '/chat';
    } else {
      setCurrentPage('studio');
      targetPath = '/studio';
    }
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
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
      navigateToPage('checkout');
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
    setCartItems([]);
    setIsCartOpen(false);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast('Anda telah keluar dari akun');
  };

  const handleNavigateZone = (zone) => {
    if (zone === 'catalog') {
      navigateToPage('catalog');
    } else if (zone === 'cart' || zone === 'checkout' || zone === 'kasir-checkout') {
      navigateToPage('checkout');
    } else if (zone === 'custom-room' || zone === 'builder') {
      navigateToPage('builder');
    } else if (zone === 'studio') {
      navigateToPage('studio');
    } else if (zone === 'chat') {
      navigateToPage('chat');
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

  if (adminRoute.isKasirRoute) {
    return <KasirApp kasirPath={adminRoute.adminPath} />;
  }

  if (adminRoute.isAdminRoute) {
    return <AdminApp adminPath={adminRoute.adminPath} />;
  }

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
    <div className="flex min-h-screen flex-col bg-[#EFF6FF] text-[#13264A]">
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
        {currentPage === 'studio' && (
          <>
            <StudioErrorBoundary onFallbackCatalog={() => navigateToPage('catalog')}>
              <AveloraStudio3D
                selectedSlotId={selectedSlotId}
                onSelectSlot={setSelectedSlotId}
                onNavigateZone={handleNavigateZone}
                cartCount={cartCount}
                onOpenCart={() => setIsCartOpen(true)}
              />
            </StudioErrorBoundary>
            <AveloraStoryVideo
              onGoToCatalog={() => navigateToPage('catalog')}
              onGoToBuilder={() => navigateToPage('builder')}
            />
            <StoryAndProcessSections onNavigatePage={navigateToPage} />
            <TestimonialsAndGallery />
            <StudioLocationSection onGoToKasir={() => navigateToPage('checkout')} />
          </>
        )}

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
              onGoToKasir={() => navigateToPage('checkout')}
            />
          </>
        )}

        {currentPage === 'builder' && (
          <BouquetBuilder
            onAddToCart={handleAddToCart}
            onGoToKasir={() => navigateToPage('kasir-checkout')}
            onBackStudio={() => navigateToPage('studio')}
            onOpenSpecialRoom={() => setIsSpecialRoomOpen(true)}
          />
        )}

        {(currentPage === 'orders' || currentPage === 'help') && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="Layanan Pelanggan AVELORA"
              title="Lacak Pesanan, Struk Digital & Bantuan"
              subtitle="Pantau progres rangkaian buket Anda, unduh struk digital, ajukan retur, dan beri ulasan"
            />
            <CustomerOrdersHelpPage
              initialTab={currentPage === 'help' ? 'help' : 'tracking'}
              currentUser={currentUser}
              onShowToast={showToast}
            />
          </>
        )}

        {currentPage === 'chat' && (
          <CustomerChatPage
            currentUser={currentUser}
            cartItems={cartItems}
            onOpenAuth={(mode) => handleOpenAuth(mode, false)}
            onBackStudio={() => navigateToPage('studio')}
          />
        )}

        {currentPage === 'akun' && (
          <AccountPage
            currentUser={currentUser}
            onUpdateUser={handleUpdateUser}
            onLogout={handleLogout}
            onNavigateCatalog={() => navigateToPage('catalog')}
            onBackStudio={() => navigateToPage('studio')}
          />
        )}

        {currentPage === 'checkout' && (
          <>
            <BackToStudioBar
              onBackStudio={() => navigateToPage('studio')}
              badgeText="Checkout & Pengiriman"
              title="Checkout, Estimasi Ongkir & Pembayaran QRIS"
              subtitle="Periksa keranjang belanja, pilih pengiriman dalam atau luar kota, dan selesaikan QRIS instan"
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

      <footer className="border-t border-sky-900/20 bg-[#15284B] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-left sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <Flower2 className="h-5 w-5 text-[#7FB3FF]" />
              <span className="font-display text-2xl font-bold tracking-wide text-white">
                AVELORA
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-sky-100/75">
              {STUDIO_INFO.tagline}. Custom buket bunga segar, artificial, uang, boneka, kopi, dan
              bahan dapur.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
              Halaman Studio
            </p>
            <ul className="mt-3 space-y-2 text-xs text-sky-100/85">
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
                  onClick={() => navigateToPage('checkout')}
                  className="hover:text-white hover:underline"
                >
                  Checkout, Ongkir &amp; QRIS
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
              Studio &amp; Maps
            </p>
            <div className="mt-3 space-y-2 text-xs text-sky-100/85">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7FB3FF]" />
                <span>{STUDIO_INFO.address}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7FB3FF]" />
                <span>{STUDIO_INFO.operatingHours}</span>
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
              Pengiriman, QRIS &amp; Kontak
            </p>
            <p className="mt-3 text-xs leading-relaxed text-sky-100/80">
              Menerima pembayaran instan <strong>QRIS</strong>, pengiriman{' '}
              <strong>GoSend / GoCar (Semarang &amp; sekitarnya)</strong>, serta ekspedisi{' '}
              <strong>Paxel / JNE</strong> ke seluruh Indonesia.
            </p>
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                navigateToPage('chat');
              }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#93C5FD] hover:text-[#15284B]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-sky-200" />
              Chat Studio
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-4 text-center text-[11px] text-sky-100/60">
          © 2026 {STUDIO_INFO.name} • {STUDIO_INFO.instagram}
        </div>
      </footer>

      {cartCount > 0 && !isCartOpen && !isCheckoutOpen && currentPage !== 'checkout' && (
        <div className="fixed bottom-4 left-4 right-4 z-30 md:hidden">
          <button
            type="button"
            onClick={() => navigateToPage('checkout')}
            className="flex w-full items-center justify-between rounded-full bg-[#15284B] px-5 py-3.5 text-sm font-bold text-white shadow-xl"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-[#7FB3FF]" />
              {cartCount} Item di Keranjang
            </span>
            <span>{formatIDR(cartSubtotal)} • Checkout</span>
          </button>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white shadow-lg">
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
          navigateToPage('checkout');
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