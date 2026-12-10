export const ADMIN_SESSION_KEY = 'avelora_admin_session_v1';
export const CUSTOMER_SESSION_KEY = 'avelora_session_v1';

export const ADMIN_ROLES = {
  ADMIN: 'admin',
  PETUGAS: 'petugas',
  KASIR: 'kasir',
};

export const ADMIN_MENU_GROUPS = [
  {
    groupLabel: 'Utama',
    items: [
      {
        id: 'dashboard',
        path: '/admin/dashboard',
        label: 'Dashboard',
        subtitle: 'Ringkasan aktivitas & statistik studio',
        icon: 'LayoutDashboard',
        allowedRoles: ['admin', 'petugas'],
      },
    ],
  },
  {
    groupLabel: 'Katalog & Inventaris',
    items: [
      {
        id: 'products',
        path: '/admin/products',
        label: 'Katalog & Komponen',
        subtitle: 'Bunga, uang, sayuran, kopi & Korean wrap',
        icon: 'Flower2',
        allowedRoles: ['admin', 'petugas'],
      },
      {
        id: 'categories',
        path: '/admin/categories',
        label: 'Kategori Buket',
        subtitle: 'Kelompok produk & komponen custom',
        icon: 'Tags',
        allowedRoles: ['admin', 'petugas'],
      },
      {
        id: 'inventory',
        path: '/admin/inventory',
        label: 'Stok & Inventaris',
        subtitle: 'Pantau stok masuk, keluar & peringatan',
        icon: 'Boxes',
        allowedRoles: ['admin', 'petugas'],
        badgeKey: 'lowStock',
      },
    ],
  },
  {
    groupLabel: 'Pesanan & Logistik',
    items: [
      {
        id: 'orders',
        path: '/admin/orders',
        label: 'Pesanan & Detail',
        subtitle: 'Komposisi buket custom & alur status',
        icon: 'ShoppingBag',
        allowedRoles: ['admin', 'petugas'],
        badgeKey: 'newOrders',
      },
      {
        id: 'payments',
        path: '/admin/payments',
        label: 'Pembayaran (QRIS / TF)',
        subtitle: 'Verifikasi bukti bayar pelanggan',
        icon: 'CreditCard',
        allowedRoles: ['admin'],
      },
      {
        id: 'shipping',
        path: '/admin/shipping',
        label: 'Pengiriman (GoSend)',
        subtitle: 'Kurir GoSend, resi & tracking tujuan',
        icon: 'Truck',
        allowedRoles: ['admin', 'petugas'],
      },
      {
        id: 'returns',
        path: '/admin/returns',
        label: 'Komplain & Retur',
        subtitle: 'Bukti foto kerusakan, pengembalian & refund',
        icon: 'RotateCcw',
        allowedRoles: ['admin'],
        badgeKey: 'pendingReturns',
      },
    ],
  },
  {
    groupLabel: 'Pelanggan & Promosi',
    items: [
      {
        id: 'customers',
        path: '/admin/customers',
        label: 'Data Pelanggan',
        subtitle: 'Kontak WhatsApp & riwayat pesanan',
        icon: 'Users',
        allowedRoles: ['admin'],
      },
      {
        id: 'promotions',
        path: '/admin/promotions',
        label: 'Promosi, Ulasan & Banner',
        subtitle: 'Voucher diskon, rating, favorit & galeri',
        icon: 'Sparkles',
        allowedRoles: ['admin'],
      },
    ],
  },
  {
    groupLabel: 'Laporan & Pengaturan',
    items: [
      {
        id: 'reports',
        path: '/admin/reports',
        label: 'Laporan & Transaksi',
        subtitle: 'Rekap penjualan, stok & export cetak',
        icon: 'BarChart3',
        allowedRoles: ['admin'],
      },
      {
        id: 'settings',
        path: '/admin/settings',
        label: 'Admin & Pengaturan Toko',
        subtitle: 'Akun admin, hak akses, log & profil toko',
        icon: 'Settings',
        allowedRoles: ['admin'],
      },
    ],
  },
];

export const ALL_ADMIN_MENU_ITEMS = ADMIN_MENU_GROUPS.flatMap((group) => group.items);

export function getAdminRouteMeta(path) {
  return ALL_ADMIN_MENU_ITEMS.find((item) => item.path === path) || null;
}

const STAFF_KASIR_SUBROUTES = [
  '/kasir/login',
  '/kasir/pos',
  '/kasir/dashboard',
  '/kasir/payments',
  '/kasir/history',
  '/kasir/orders',
];

export function parseAdminLocation() {
  if (typeof window === 'undefined') {
    return { isAdminRoute: false, isKasirRoute: false, path: '/' };
  }
  const hash = window.location.hash || '';
  const pathname = window.location.pathname || '/';

  let rawPath = '';
  if (hash.startsWith('#/admin') || hash.startsWith('#/kasir/')) {
    rawPath = hash.slice(1);
  } else if (pathname.startsWith('/admin') || pathname.startsWith('/kasir/')) {
    rawPath = pathname;
  }

  if (!rawPath) {
    return { isAdminRoute: false, isKasirRoute: false, adminPath: '' };
  }

  const normalized = rawPath.replace(/\/+$/, '') || '/admin';
  if (normalized === '/admin') {
    return { isAdminRoute: true, isKasirRoute: false, adminPath: '/admin/dashboard' };
  }

  const isStaffKasir = STAFF_KASIR_SUBROUTES.some(
    (route) => normalized === route || normalized.startsWith(`${route}/`)
  );
  if (isStaffKasir) {
    const mapped = normalized === '/kasir/dashboard' ? '/kasir/pos' : normalized;
    return { isAdminRoute: false, isKasirRoute: true, adminPath: mapped };
  }

  if (normalized.startsWith('/admin')) {
    return {
      isAdminRoute: true,
      isKasirRoute: false,
      adminPath: normalized,
    };
  }

  return { isAdminRoute: false, isKasirRoute: false, adminPath: '' };
}

export function navigateAdmin(path) {
  const target =
    path.startsWith('/admin') || path.startsWith('/kasir')
      ? path
      : `/admin/${path.replace(/^\/+/, '')}`;
  const targetHash = `#${target}`;
  if (window.location.pathname.startsWith('/admin') || window.location.pathname.startsWith('/kasir')) {
    window.history.replaceState(null, '', `/${targetHash}`);
  }
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  }
  window.dispatchEvent(new Event('avelora-route-change'));
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function navigateKasir(path) {
  const target = path.startsWith('/kasir') ? path : `/kasir/${path.replace(/^\/+/, '')}`;
  navigateAdmin(target);
}

export function navigateToCustomerStudio(targetHash = '#/studio') {
  const cleanHash = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
  if (window.location.pathname.startsWith('/admin') || window.location.pathname.startsWith('/kasir')) {
    window.history.replaceState(null, '', `/${cleanHash}`);
  }
  if (window.location.hash !== cleanHash) {
    window.location.hash = cleanHash;
  }
  window.dispatchEvent(new Event('avelora-route-change'));
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function isStaffRole(role) {
  return (
    role === ADMIN_ROLES.ADMIN ||
    role === ADMIN_ROLES.PETUGAS ||
    role === ADMIN_ROLES.KASIR
  );
}

export function isAdminPanelRole(role) {
  return role === ADMIN_ROLES.ADMIN || role === ADMIN_ROLES.PETUGAS;
}

export function isKasirPanelRole(role) {
  return role === ADMIN_ROLES.KASIR || role === ADMIN_ROLES.ADMIN;
}
