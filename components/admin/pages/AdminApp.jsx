import { useEffect, useState } from 'react';
import AveloraLoadingScreen from '../../common/AveloraLoadingScreen';
import AdminGuard from '../components/AdminGuard';
import AdminLayout from '../components/AdminLayout';
import { AdminDataProvider } from '../context/AdminDataContext';
import AdminCategoriesPage from './AdminCategoriesPage';
import AdminCustomersPage from './AdminCustomersPage';
import AdminDashboardPage from './AdminDashboardPage';
import AdminInventoryPage from './AdminInventoryPage';
import AdminLoginPage from './AdminLoginPage';
import AdminOrdersPage from './AdminOrdersPage';
import AdminPaymentsPage from './AdminPaymentsPage';
import AdminProductsPage from './AdminProductsPage';
import AdminPromotionsPage from './AdminPromotionsPage';
import AdminReportsPage from './AdminReportsPage';
import AdminReturnsPage from './AdminReturnsPage';
import AdminSettingsPage from './AdminSettingsPage';
import AdminShippingPage from './AdminShippingPage';
import {
  ADMIN_ROLES,
  ADMIN_SESSION_KEY,
  CUSTOMER_SESSION_KEY,
  isStaffRole,
  navigateAdmin,
  navigateKasir,
} from '../routes/adminRoutes';

function readStoredSession(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function AdminApp({ adminPath }) {
  const [adminUser, setAdminUser] = useState(() => readStoredSession(ADMIN_SESSION_KEY));
  const [customerUser, setCustomerUser] = useState(() => readStoredSession(CUSTOMER_SESSION_KEY));

  // Sync sessions if changed in another tab
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === CUSTOMER_SESSION_KEY) {
        setCustomerUser(readStoredSession(CUSTOMER_SESSION_KEY));
      }
      if (event.key === ADMIN_SESSION_KEY) {
        setAdminUser(readStoredSession(ADMIN_SESSION_KEY));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // If authenticated staff visits /admin/login, route by role with 1s safety fallback
  useEffect(() => {
    if (adminPath === '/admin/login' && adminUser && isStaffRole(adminUser.role)) {
      const target = adminUser.role === ADMIN_ROLES.KASIR ? '/kasir/pos' : '/admin/dashboard';
      if (adminUser.role === ADMIN_ROLES.KASIR) {
        navigateKasir(target);
      } else {
        navigateAdmin(target);
      }
      const fallback = window.setTimeout(() => {
        if (window.location.hash !== `#${target}`) {
          window.location.hash = `#${target}`;
          window.dispatchEvent(new Event('avelora-route-change'));
        }
      }, 900);
      return () => window.clearTimeout(fallback);
    }
    return undefined;
  }, [adminPath, adminUser]);

  const handleAdminLoginSuccess = (staffUser, persistSession) => {
    setAdminUser(staffUser);
    if (persistSession) {
      try {
        localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(staffUser));
      } catch {
        // Ignore storage quota errors
      }
    }
    if (staffUser.role === ADMIN_ROLES.KASIR) {
      navigateKasir('/kasir/pos');
    } else {
      navigateAdmin('/admin/dashboard');
    }
  };

  const handleAdminLogout = () => {
    setAdminUser(null);
    try {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    navigateAdmin('/admin/login');
  };

  const handleLogoutCustomerAndGoLogin = () => {
    setCustomerUser(null);
    try {
      localStorage.removeItem(CUSTOMER_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    navigateAdmin('/admin/login');
  };

  // Dedicated /admin/login route (no sidebar/topbar)
  if (adminPath === '/admin/login') {
    if (adminUser && isStaffRole(adminUser.role)) {
      return (
        <AveloraLoadingScreen
          message="Membuka ruang kerja studio..."
          subMessage="Mengalihkan ke dashboard sesuai peran Anda"
        />
      );
    }
    return (
      <AdminLoginPage
        customerUser={customerUser}
        onLoginSuccess={handleAdminLoginSuccess}
        onBackToStorefront={() => {
          if (window.location.pathname.startsWith('/admin')) {
            window.history.replaceState(null, '', '/#/depan');
          }
          window.location.hash = '#/depan';
          window.dispatchEvent(new Event('avelora-route-change'));
        }}
      />
    );
  }

  const renderAdminContent = () => {
    switch (adminPath) {
      case '/admin/dashboard':
        return <AdminDashboardPage adminUser={adminUser} />;
      case '/admin/products':
        return <AdminProductsPage />;
      case '/admin/categories':
        return <AdminCategoriesPage />;
      case '/admin/inventory':
        return <AdminInventoryPage />;
      case '/admin/orders':
        return <AdminOrdersPage />;
      case '/admin/payments':
        return <AdminPaymentsPage />;
      case '/admin/shipping':
        return <AdminShippingPage />;
      case '/admin/returns':
        return <AdminReturnsPage />;
      case '/admin/customers':
        return <AdminCustomersPage />;
      case '/admin/promotions':
        return <AdminPromotionsPage />;
      case '/admin/reports':
        return <AdminReportsPage />;
      case '/admin/settings':
        return <AdminSettingsPage adminUser={adminUser} />;
      default:
        return <AdminDashboardPage adminUser={adminUser} />;
    }
  };

  return (
    <AdminGuard
      adminUser={adminUser}
      customerUser={customerUser}
      currentPath={adminPath}
      onLogoutCustomerAndGoLogin={handleLogoutCustomerAndGoLogin}
    >
      <AdminDataProvider adminUser={adminUser}>
        <AdminLayout
          currentPath={adminPath}
          adminUser={adminUser}
          onLogout={handleAdminLogout}
        >
          {renderAdminContent()}
        </AdminLayout>
      </AdminDataProvider>
    </AdminGuard>
  );
}
