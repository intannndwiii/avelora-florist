import { useEffect, useState } from 'react';
import { ArrowLeft, LogIn, ShieldAlert, Sparkles, Store } from 'lucide-react';
import AveloraLoadingScreen from '../../common/AveloraLoadingScreen';
import {
  ADMIN_ROLES,
  getAdminRouteMeta,
  isStaffRole,
  navigateAdmin,
  navigateKasir,
  navigateToCustomerStudio,
} from '../routes/adminRoutes';

function Unauthorized403View({
  reason,
  activeEmail,
  activeRole,
  activeUserRole,
  isKasirRoute,
  onLogoutCustomer,
}) {
  const [countdown, setCountdown] = useState(8);
  const [autoRedirectPaused, setAutoRedirectPaused] = useState(false);

  useEffect(() => {
    if (reason !== 'customer-forbidden' || autoRedirectPaused) return undefined;
    if (countdown <= 0) {
      navigateToCustomerStudio();
      return undefined;
    }
    const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, reason, autoRedirectPaused]);

  const isCustomerBlocked = reason === 'customer-forbidden';
  const isKasirBlockedFromAdmin = activeUserRole === ADMIN_ROLES.KASIR && !isKasirRoute;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F0F9FF] via-[#FFFFFF] to-[#FFF1F2] px-4 py-12 text-[#0F172A]">
      <div className="w-full max-w-lg rounded-3xl border border-[#EFF6FF] bg-white p-8 text-center shadow-[0_20px_50px_rgba(56,189,248,0.14)]">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FCE7F3] text-[#F43F5E]">
          <ShieldAlert className="h-8 w-8" />
        </div>

        <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
          403 • Unauthorized Access
        </p>

        <h1 className="font-display mt-3 text-3xl font-bold text-[#0F172A]">
          {isCustomerBlocked
            ? 'Akses Terbatas untuk Pelanggan'
            : isKasirBlockedFromAdmin
              ? 'Halaman Khusus Admin & Florist'
              : 'Hak Akses Tidak Mencukupi'}
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          {isCustomerBlocked ? (
            <>
              Akun <strong className="text-[#0F172A]">{activeEmail || 'pelanggan'}</strong>{' '}
              memiliki role <span className="font-semibold text-[#F43F5E]">Pelanggan</span> dan
              tidak diizinkan mengakses area manajemen{' '}
              <code className="rounded bg-[#F0F9FF] px-1.5 py-0.5 text-xs text-[#1E3A8A]">
                {isKasirRoute ? '/kasir/*' : '/admin/*'}
              </code>
              .
            </>
          ) : isKasirBlockedFromAdmin ? (
            <>
              Akun Anda berperan sebagai <strong>Petugas Kasir</strong>. Dashboard kasir berada di
              halaman terpisah (<code className="rounded bg-[#F0F9FF] px-1.5 py-0.5 text-xs text-[#1E3A8A]">/kasir/pos</code>).
            </>
          ) : (
            <>
              Halaman ini tidak tersedia untuk peran{' '}
              <span className="font-semibold text-[#F43F5E]">{activeRole}</span>.
            </>
          )}
        </p>

        {isCustomerBlocked && (
          <div className="mt-4 rounded-xl border border-[#FBCFE8] bg-[#FFF1F2] px-4 py-2.5 text-xs text-[#9D174D]">
            {autoRedirectPaused ? (
              <span>Pengalihan otomatis dijeda.</span>
            ) : (
              <span>
                Mengalihkan otomatis ke Studio Pelanggan dalam{' '}
                <strong className="text-[#0F172A]">{countdown} detik</strong>...{' '}
                <button
                  type="button"
                  onClick={() => setAutoRedirectPaused(true)}
                  className="ml-1 font-bold underline hover:text-[#F43F5E]"
                >
                  Tahan halaman
                </button>
              </span>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          {isCustomerBlocked ? (
            <>
              <button
                type="button"
                onClick={navigateToCustomerStudio}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#172554] to-[#1E3A8A] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-105"
              >
                <Store className="h-4 w-4" />
                Kembali ke Studio Pelanggan
              </button>
              <button
                type="button"
                onClick={onLogoutCustomer}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-5 py-2.5 text-xs font-bold text-[#1E3A8A] transition hover:border-[#F43F5E] hover:bg-white"
              >
                <LogIn className="h-4 w-4 text-[#F43F5E]" />
                {isKasirRoute ? 'Masuk sebagai Kasir' : 'Masuk sebagai Admin'}
              </button>
            </>
          ) : isKasirBlockedFromAdmin ? (
            <button
              type="button"
              onClick={() => navigateKasir('/kasir/pos')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#172554] to-[#1E3A8A] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-105"
            >
              <ArrowLeft className="h-4 w-4" />
              Buka POS Kasir
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/dashboard')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F43F5E] to-[#F43F5E] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-105"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Dashboard Admin
            </button>
          )}
        </div>

        <p className="mt-6 inline-flex items-center gap-1.5 text-[11px] text-[#64748B]">
          <Sparkles className="h-3.5 w-3.5 text-[#172554]" />
          Role-Based Access Control • AVELORA Florist &amp; Gift Studio
        </p>
      </div>
    </div>
  );
}

/**
 * RBAC Middleware for /admin/* and /kasir/* routes.
 */
export default function AdminGuard({
  adminUser,
  customerUser,
  currentPath,
  onLogoutCustomerAndGoLogin,
  children,
}) {
  const isKasirRoute = currentPath.startsWith('/kasir');
  const hasStaffSession = Boolean(adminUser && isStaffRole(adminUser.role));
  const hasCustomerOnlySession = Boolean(!hasStaffSession && customerUser);

  useEffect(() => {
    if (!hasStaffSession && !hasCustomerOnlySession) {
      const target = isKasirRoute ? '/kasir/login' : '/admin/login';
      if (isKasirRoute) {
        navigateKasir(target);
      } else {
        navigateAdmin(target);
      }
      const fallbackTimer = window.setTimeout(() => {
        if (window.location.hash !== `#${target}`) {
          window.location.hash = `#${target}`;
          window.dispatchEvent(new Event('avelora-route-change'));
        }
      }, 900);
      return () => window.clearTimeout(fallbackTimer);
    }
    return undefined;
  }, [hasStaffSession, hasCustomerOnlySession, isKasirRoute]);

  if (hasCustomerOnlySession) {
    return (
      <Unauthorized403View
        reason="customer-forbidden"
        activeEmail={customerUser.email}
        activeRole="Pelanggan"
        isKasirRoute={isKasirRoute}
        onLogoutCustomer={onLogoutCustomerAndGoLogin}
      />
    );
  }

  if (!hasStaffSession) {
    return (
      <AveloraLoadingScreen
        message="Mengalihkan ke halaman login studio..."
        subMessage="Menyiapkan autentikasi staf AVELORA"
      />
    );
  }

  // Enforce strict route separation between /kasir/* and /admin/*
  if (isKasirRoute) {
    const allowedKasir =
      adminUser.role === ADMIN_ROLES.KASIR || adminUser.role === ADMIN_ROLES.ADMIN;
    if (!allowedKasir) {
      return (
        <Unauthorized403View
          reason="role-restricted"
          activeEmail={adminUser.email}
          activeRole={adminUser.roleLabel || adminUser.role}
          activeUserRole={adminUser.role}
          isKasirRoute
          onLogoutCustomer={onLogoutCustomerAndGoLogin}
        />
      );
    }
    return children;
  }

  // /admin/* routes are only for admin & petugas (never kasir)
  if (adminUser.role === ADMIN_ROLES.KASIR) {
    return (
      <Unauthorized403View
        reason="role-restricted"
        activeEmail={adminUser.email}
        activeRole={adminUser.roleLabel || 'Kasir Studio'}
        activeUserRole={adminUser.role}
        isKasirRoute={false}
        onLogoutCustomer={onLogoutCustomerAndGoLogin}
      />
    );
  }

  const routeMeta = getAdminRouteMeta(currentPath);
  const allowedRoles = routeMeta?.allowedRoles || [ADMIN_ROLES.ADMIN, ADMIN_ROLES.PETUGAS];

  if (!allowedRoles.includes(adminUser.role)) {
    return (
      <Unauthorized403View
        reason="role-restricted"
        activeEmail={adminUser.email}
        activeRole={adminUser.roleLabel || adminUser.role}
        activeUserRole={adminUser.role}
        isKasirRoute={false}
        onLogoutCustomer={onLogoutCustomerAndGoLogin}
      />
    );
  }

  return children;
}
