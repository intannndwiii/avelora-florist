import { useEffect, useState } from 'react';
import AveloraLoadingScreen from '../../common/AveloraLoadingScreen';
import AdminGuard from '../../admin/components/AdminGuard';
import { AdminDataProvider } from '../../admin/context/AdminDataContext';
import AdminPaymentsPage from '../../admin/pages/AdminPaymentsPage';
import {
  ADMIN_ROLES,
  ADMIN_SESSION_KEY,
  CUSTOMER_SESSION_KEY,
  isStaffRole,
  navigateAdmin,
  navigateKasir,
} from '../../admin/routes/adminRoutes';
import KasirLayout from '../components/KasirLayout';
import KasirDashboardPage from './KasirDashboardPage';
import KasirLoginPage from './KasirLoginPage';
import KasirOrdersPage from './KasirOrdersPage';

function readStoredSession(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Normalize older demo kasir identity if cached
    if (parsed?.id === 'adm-03' && parsed?.email === 'kasir@avelora.id') {
      return {
        ...parsed,
        name: 'Dinda Putri',
        role: 'kasir',
        roleLabel: 'Kasir & Florist',
      };
    }
    return parsed;
  } catch {
    return null;
  }
}

export default function KasirApp({ kasirPath }) {
  const [staffUser, setStaffUser] = useState(() => readStoredSession(ADMIN_SESSION_KEY));
  const [customerUser, setCustomerUser] = useState(() => readStoredSession(CUSTOMER_SESSION_KEY));

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === CUSTOMER_SESSION_KEY) {
        setCustomerUser(readStoredSession(CUSTOMER_SESSION_KEY));
      }
      if (event.key === ADMIN_SESSION_KEY) {
        setStaffUser(readStoredSession(ADMIN_SESSION_KEY));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    if (kasirPath === '/kasir/login' && staffUser && isStaffRole(staffUser.role)) {
      const target =
        staffUser.role === ADMIN_ROLES.KASIR || staffUser.role === ADMIN_ROLES.ADMIN
          ? '/kasir/pos'
          : '/admin/dashboard';
      if (target.startsWith('/kasir')) {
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
  }, [kasirPath, staffUser]);

  const handleLoginSuccess = (user, persistSession) => {
    setStaffUser(user);
    if (persistSession) {
      try {
        localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(user));
      } catch {
        // Ignore storage errors
      }
    }
    navigateKasir('/kasir/pos');
  };

  const handleLogout = () => {
    setStaffUser(null);
    try {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    navigateKasir('/kasir/login');
  };

  const handleLogoutCustomerAndGoLogin = () => {
    setCustomerUser(null);
    try {
      localStorage.removeItem(CUSTOMER_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    navigateKasir('/kasir/login');
  };

  if (kasirPath === '/kasir/login') {
    if (staffUser && isStaffRole(staffUser.role)) {
      return (
        <AveloraLoadingScreen
          message="Membuka POS Kasir AVELORA..."
          subMessage="Menyiapkan daftar pesanan & transaksi"
        />
      );
    }
    return (
      <KasirLoginPage
        customerUser={customerUser}
        onLoginSuccess={handleLoginSuccess}
        onBackToStorefront={() => {
          if (window.location.pathname.startsWith('/kasir')) {
            window.history.replaceState(null, '', '/#/depan');
          }
          window.location.hash = '#/depan';
          window.dispatchEvent(new Event('avelora-route-change'));
        }}
      />
    );
  }

  const renderKasirContent = () => {
    switch (kasirPath) {
      case '/kasir/payments':
        return (
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            <AdminPaymentsPage />
          </div>
        );
      case '/kasir/history':
      case '/kasir/orders':
        return (
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            <KasirOrdersPage />
          </div>
        );
      case '/kasir/pos':
      case '/kasir/dashboard':
      default:
        return <KasirDashboardPage kasirUser={staffUser} />;
    }
  };

  return (
    <AdminGuard
      adminUser={staffUser}
      customerUser={customerUser}
      currentPath={kasirPath}
      onLogoutCustomerAndGoLogin={handleLogoutCustomerAndGoLogin}
    >
      <AdminDataProvider adminUser={staffUser}>
        <KasirLayout
          currentPath={kasirPath}
          kasirUser={staffUser}
          onLogout={handleLogout}
        >
          {renderKasirContent()}
        </KasirLayout>
      </AdminDataProvider>
    </AdminGuard>
  );
}
