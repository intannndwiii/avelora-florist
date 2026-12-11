import {
  ADMIN_ACTIVITY_LOGS,
  ADMIN_CATEGORIES,
  ADMIN_DEMO_ACCOUNTS,
  ADMIN_PRODUCTS,
  ADMIN_RECENT_ORDERS,
  INITIAL_BANNERS,
  INITIAL_CUSTOMERS,
  INITIAL_FAVORITES,
  INITIAL_RETURNS,
  INITIAL_REVIEWS,
  INITIAL_STOCK_MOVEMENTS,
  INITIAL_STORE_SETTINGS,
  INITIAL_VOUCHERS,
  LEGACY_ORDER_STATUS_MAP,
} from '../components/admin/data/adminMockData';
import { resolveBouquetImage } from './bouquetImages';

export const STORE_STORAGE_KEY = 'avelora_admin_store_v2';
export const STORE_UPDATED_EVENT = 'avelora-store-updated';

export function formatNowTime() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm} WIB`;
}

export function formatNowDateTime() {
  const now = new Date();
  return `${now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })} • ${formatNowTime()}`;
}

export function normalizeOrderStatus(status) {
  return LEGACY_ORDER_STATUS_MAP[status] || status || 'Menunggu Pembayaran';
}

export function getDefaultAveloraStore() {
  return {
    products: ADMIN_PRODUCTS,
    categories: ADMIN_CATEGORIES,
    stockMovements: INITIAL_STOCK_MOVEMENTS,
    orders: ADMIN_RECENT_ORDERS,
    returns: INITIAL_RETURNS,
    customers: INITIAL_CUSTOMERS,
    vouchers: INITIAL_VOUCHERS,
    reviews: INITIAL_REVIEWS,
    banners: INITIAL_BANNERS,
    favorites: INITIAL_FAVORITES,
    staffAccounts: ADMIN_DEMO_ACCOUNTS,
    storeSettings: INITIAL_STORE_SETTINGS,
    activityLogs: ADMIN_ACTIVITY_LOGS,
  };
}

export function loadAveloraStore() {
  const defaults = getDefaultAveloraStore();
  try {
    const raw = localStorage.getItem(STORE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);

    // Ensure all 10 required categories & images exist even on cached localStorage
    const storedCategories = Array.isArray(parsed.categories) ? parsed.categories : [];
    const categoryIds = new Set(storedCategories.map((c) => c.id));
    const mergedCategories = [
      ...storedCategories.map((c) => ({
        ...c,
        image: c.image || resolveBouquetImage({ categoryId: c.id, name: c.name }),
      })),
      ...defaults.categories.filter((c) => !categoryIds.has(c.id)),
    ];

    const storedProducts = Array.isArray(parsed.products) ? parsed.products : defaults.products;
    const normalizedProducts = storedProducts.map((p) => ({
      ...p,
      type: p.type || (p.unit === 'per buket' ? 'Buket Jadi' : 'Komponen Custom'),
      createdAt: p.createdAt || '2026-11-20',
      image: resolveBouquetImage({ image: p.image, category: p.category, name: p.name }),
    }));

    const storedOrders = Array.isArray(parsed.orders) ? parsed.orders : defaults.orders;
    const normalizedOrders = storedOrders.map((ord) => {
      const normalizedStatus = normalizeOrderStatus(ord.status);
      return {
        ...ord,
        status: normalizedStatus,
        receiptNo: ord.receiptNo || `TRX-${ord.orderCode?.replace(/[^0-9]/g, '') || ord.id}`,
        courierLocation: ord.courierLocation || 'Studio AVELORA Kemang',
        image: resolveBouquetImage({ image: ord.image, category: ord.category, name: ord.bouquetType }),
        subtotal: Number(ord.subtotal ?? ord.totalAmount ?? 0),
        discountAmount: Number(ord.discountAmount ?? 0),
        shippingFee: Number(ord.shippingFee ?? 0),
        paidAmount: Number(ord.paidAmount ?? (ord.paymentStatus === 'Lunas' ? ord.totalAmount : 0)),
        changeAmount: Number(ord.changeAmount ?? 0),
        stockDeducted: Boolean(ord.stockDeducted ?? (ord.paymentStatus === 'Lunas')),
        stockRestored: Boolean(ord.stockRestored),
        statusHistory:
          Array.isArray(ord.statusHistory) && ord.statusHistory.length > 0
            ? ord.statusHistory.map((h) => ({ ...h, status: normalizeOrderStatus(h.status) }))
            : [{ status: normalizedStatus, timestamp: ord.createdAt || formatNowDateTime(), note: 'Status awal pesanan', actor: 'Sistem' }],
      };
    });

    const storedMovements = Array.isArray(parsed.stockMovements)
      ? parsed.stockMovements.map((m) => ({
          ...m,
          stockIn: m.stockIn ?? (m.type === 'Masuk' || m.type === 'Retur' ? m.qty : 0),
          stockOut: m.stockOut ?? (m.type !== 'Masuk' && m.type !== 'Retur' ? m.qty : 0),
        }))
      : defaults.stockMovements;

    return {
      ...defaults,
      ...parsed,
      categories: mergedCategories,
      products: normalizedProducts,
      orders: normalizedOrders,
      stockMovements: storedMovements,
      returns: Array.isArray(parsed.returns) ? parsed.returns : defaults.returns,
    };
  } catch {
    return defaults;
  }
}

export function saveAveloraStore(nextStore) {
  try {
    localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(nextStore));
    window.dispatchEvent(new CustomEvent(STORE_UPDATED_EVENT, { detail: nextStore }));
  } catch {
    // Ignore storage quota errors
  }
}

function appendLog(logs = [], actor = 'Sistem Studio', role = 'Sistem', action = '') {
  const entry = {
    id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    actor,
    role,
    action,
    time: formatNowTime(),
  };
  return [entry, ...logs].slice(0, 50);
}

/**
 * Resolve product IDs used by an order item list (both structured POS/storefront items & wrap ids).
 */
export function collectItemQuantities(order) {
  const qtyByProductId = new Map();
  if (Array.isArray(order?.items)) {
    order.items.forEach((item) => {
      const pid = item.productId || item.id;
      const qty = Math.max(1, Number(item.qty || 1));
      if (pid) {
        qtyByProductId.set(pid, (qtyByProductId.get(pid) || 0) + qty);
      }
    });
  }
  return qtyByProductId;
}

/**
 * Validate requested quantities against live stock in `avelora_admin_store_v2`.
 */
export function validateStockForItems(requestedItems = [], store = loadAveloraStore()) {
  const errors = [];
  const requestedMap = new Map();

  requestedItems.forEach((entry) => {
    const pid = entry.productId || entry.id;
    if (!pid) return;
    requestedMap.set(pid, (requestedMap.get(pid) || 0) + Math.max(1, Number(entry.qty || 1)));
  });

  requestedMap.forEach((qty, pid) => {
    const product = store.products.find((p) => p.id === pid);
    if (!product) return;
    if (product.stock < qty) {
      errors.push(
        `Stok "${product.name}" tidak mencukupi (diminta ${qty}, tersisa ${product.stock}).`
      );
    }
  });

  return { valid: errors.length === 0, errors };
}

/**
 * Atomic idempotent stock deduction executed once when payment is confirmed.
 */
export function deductStockForOrder(store, orderId, actor = 'Sistem Pembayaran') {
  const targetOrder = store.orders.find((o) => o.id === orderId);
  if (!targetOrder || targetOrder.stockDeducted) {
    return store;
  }

  const qtyByProductId = collectItemQuantities(targetOrder);
  const newMovements = [];
  const nowLabel = formatNowDateTime();

  const nextProducts = store.products.map((product) => {
    const usedQty = qtyByProductId.get(product.id) || 0;
    if (!usedQty) return product;

    const previousStock = product.stock;
    const nextStock = Math.max(0, previousStock - usedQty);
    newMovements.push({
      id: `stk-${Date.now()}-${product.id}`,
      productId: product.id,
      productName: product.name,
      type: 'Penjualan',
      qty: usedQty,
      stockIn: 0,
      stockOut: usedQty,
      previousStock,
      nextStock,
      note: `Pengurangan otomatis order ${targetOrder.orderCode} (Pembayaran Dikonfirmasi)`,
      actor,
      timestamp: nowLabel,
    });

    return {
      ...product,
      stock: nextStock,
      soldThisMonth: (product.soldThisMonth || 0) + usedQty,
    };
  });

  return {
    ...store,
    products: nextProducts,
    stockMovements: [...newMovements, ...store.stockMovements],
    orders: store.orders.map((o) => (o.id === orderId ? { ...o, stockDeducted: true } : o)),
  };
}

/**
 * Atomic stock restoration executed once when a previously deducted order is cancelled.
 */
export function restoreStockForOrder(store, orderId, actor = 'Admin Studio', reason = '') {
  const targetOrder = store.orders.find((o) => o.id === orderId);
  if (!targetOrder || !targetOrder.stockDeducted || targetOrder.stockRestored) {
    return store;
  }

  const qtyByProductId = collectItemQuantities(targetOrder);
  const restoreMovements = [];
  const nowLabel = formatNowDateTime();

  const nextProducts = store.products.map((product) => {
    const qty = qtyByProductId.get(product.id) || 0;
    if (!qty) return product;

    const previousStock = product.stock;
    const nextStock = previousStock + qty;
    restoreMovements.push({
      id: `stk-ret-${Date.now()}-${product.id}`,
      productId: product.id,
      productName: product.name,
      type: 'Retur',
      qty,
      stockIn: qty,
      stockOut: 0,
      previousStock,
      nextStock,
      note: `Pengembalian stok otomatis pembatalan ${targetOrder.orderCode}${reason ? ` (${reason})` : ''}`,
      actor,
      timestamp: nowLabel,
    });

    return {
      ...product,
      stock: nextStock,
    };
  });

  return {
    ...store,
    products: nextProducts,
    stockMovements: [...restoreMovements, ...store.stockMovements],
    orders: store.orders.map((o) => (o.id === orderId ? { ...o, stockRestored: true } : o)),
  };
}

/**
 * Build & persist a new order from Customer Storefront / Kasir Checkout directly into shared store.
 */
export function markOrderPaidAndProcessing(orderCodeOrId) {
  if (!orderCodeOrId || typeof window === 'undefined') return null;
  const store = loadAveloraStore();
  const target = (store.orders || []).find(
    (o) => o.orderCode === orderCodeOrId || o.id === orderCodeOrId
  );
  if (!target) return null;
  if (target.status !== 'Menunggu Pembayaran') return target;

  const now = formatNowTime();
  const nextOrders = (store.orders || []).map((ord) => {
    if (ord.id !== target.id) return ord;
    const prevHistory = Array.isArray(ord.statusHistory) ? ord.statusHistory : [];
    return {
      ...ord,
      status: 'Sedang Diproses',
      paymentStatus: 'Lunas',
      paidAmount: Number(ord.totalAmount ?? 0),
      courierLocation: 'Studio Avelora — Florist sedang memilih & merangkai buket',
      statusHistory: [
        ...prevHistory,
        {
          status: 'Pembayaran Berhasil',
          time: now,
          note: 'Verifikasi QRIS instan diterima',
        },
        {
          status: 'Sedang Diproses',
          time: now,
          note: 'Pesanan diteruskan ke artisan florist studio',
        },
      ],
    };
  });

  const nextStore = {
    ...store,
    orders: nextOrders,
  };
  saveAveloraStore(nextStore);
  return nextOrders.find((o) => o.id === target.id) || null;
}

export function createSharedCustomerOrder({
  customerName,
  customerEmail = '',
  whatsapp,
  cartItems = [],
  courier,
  address,
  deliverySlot = '',
  deliveryDate = '',
  paymentMethod = 'QRIS',
  paidDirectly = false,
  subtotal = 0,
  discountAmount = 0,
  shippingFee = 0,
  totalAmount = 0,
  paidAmount = 0,
  changeAmount = 0,
  voucherCode = '',
  actor = 'Pelanggan Web',
}) {
  const store = loadAveloraStore();

  // Map cart items to product stock IDs when applicable
  const mappedItems = [];
  cartItems.forEach((ci) => {
    if (Array.isArray(ci.itemsBreakdown) && ci.itemsBreakdown.length > 0) {
      ci.itemsBreakdown.forEach((b) => {
        mappedItems.push({
          productId: b.productId || b.id,
          name: b.name,
          qty: (b.qty || 1) * (ci.qty || 1),
          price: b.price || 0,
          image: b.image || resolveBouquetImage({ name: b.name }),
        });
      });
    } else {
      mappedItems.push({
        productId: ci.productId || ci.id,
        name: ci.name,
        qty: ci.qty || 1,
        price: ci.price || 0,
        image: ci.image || resolveBouquetImage({ name: ci.name, category: ci.category }),
      });
    }
  });

  const stockCheck = validateStockForItems(mappedItems, store);
  if (!stockCheck.valid) {
    return { ok: false, error: stockCheck.errors[0], errors: stockCheck.errors };
  }

  const now = new Date();
  const stamp = String(now.getTime()).slice(-6);
  const orderCode = `AVL-${stamp}`;
  const receiptNo = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${stamp}`;
  const nowLabel = formatNowDateTime();
  const initialStatus = paidDirectly ? 'Pembayaran Berhasil' : 'Menunggu Pembayaran';
  const compositionText = cartItems
    .map((c) => `${c.qty || 1}x ${c.name}${c.summary ? ` (${c.summary})` : ''}`)
    .join('; ');
  const firstWrap = cartItems.find((c) => c.wrapName)?.wrapName || 'Sky Blue & Pink Signature';
  const firstCard = cartItems.find((c) => c.greetingCard)?.greetingCard || '-';
  const firstImage = resolveBouquetImage({
    image: cartItems[0]?.image,
    category: cartItems[0]?.category,
    name: cartItems[0]?.name,
  });

  const newOrder = {
    id: `ord-${Date.now()}`,
    orderCode,
    receiptNo,
    createdAt: nowLabel,
    customerId: '',
    customerName: customerName?.trim() || 'Pelanggan AVELORA',
    customerEmail: customerEmail?.trim() || '',
    whatsapp: whatsapp?.trim() || '-',
    bouquetType:
      cartItems.length === 1
        ? cartItems[0].name
        : `${cartItems.length} Item Buket Custom & Pilihan`,
    category: cartItems[0]?.category || 'Custom Bouquet',
    image: firstImage,
    composition: compositionText || 'Custom Buket Studio',
    items: mappedItems,
    koreanWrap: firstWrap,
    greetingCard: firstCard,
    address:
      courier === 'Ambil di Studio'
        ? 'Ambil Langsung di Studio AVELORA Kemang'
        : address?.trim() || '-',
    courier,
    deliveryDate,
    deliverySlot,
    trackingCode: '',
    trackingUrl: '',
    courierLocation: paidDirectly
      ? 'Pembayaran diterima — Antrean Studio AVELORA'
      : 'Menunggu konfirmasi pembayaran',
    shippingStatus:
      courier === 'Ambil di Studio' ? 'Siap Diambil di Studio' : 'Menunggu Diproses',
    paymentMethod,
    paymentStatus: paidDirectly ? 'Lunas' : 'Menunggu Verifikasi',
    paymentProofRef: `${paymentMethod.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${stamp}`,
    paymentProofTime: nowLabel,
    voucherCode,
    subtotal: Number(subtotal || totalAmount),
    discountAmount: Number(discountAmount || 0),
    shippingFee: Number(shippingFee || 0),
    totalAmount: Number(totalAmount),
    paidAmount: paidDirectly ? Number(paidAmount || totalAmount) : 0,
    changeAmount: paidDirectly ? Number(changeAmount || 0) : 0,
    stockDeducted: false,
    stockRestored: false,
    reviewed: false,
    status: initialStatus,
    statusHistory: [
      {
        status: initialStatus,
        timestamp: nowLabel,
        note: paidDirectly
          ? `Pembayaran ${paymentMethod} berhasil tercatat.`
          : `Pesanan masuk (${paymentMethod}), menunggu konfirmasi studio.`,
        actor,
      },
    ],
  };

  let nextStore = {
    ...store,
    orders: [newOrder, ...store.orders],
    activityLogs: appendLog(
      store.activityLogs,
      newOrder.customerName,
      actor,
      `Membuat pesanan ${orderCode} (${paymentMethod})`
    ),
  };

  if (paidDirectly) {
    nextStore = deductStockForOrder(nextStore, newOrder.id, actor);
  }

  saveAveloraStore(nextStore);
  const persistedOrder = nextStore.orders.find((o) => o.id === newOrder.id) || newOrder;
  return { ok: true, order: persistedOrder, store: nextStore };
}

/**
 * Customer creates a complaint / return request ("Butuh Bantuan?").
 */
export function createSharedReturnRequest({
  orderId,
  orderCode,
  customerName,
  whatsapp,
  productName,
  reason,
  chronology,
  photoDataUrl = '',
}) {
  const store = loadAveloraStore();
  const nowLabel = formatNowDateTime();
  const newReturn = {
    id: `ret-${Date.now()}`,
    returnCode: `RET-${String(Date.now()).slice(-6)}`,
    orderId,
    orderCode,
    customerName: customerName?.trim() || 'Pelanggan AVELORA',
    whatsapp: whatsapp?.trim() || '-',
    productName: productName || 'Pesanan Buket AVELORA',
    reason,
    chronology: chronology?.trim() || '',
    photoDataUrl,
    status: 'Menunggu Review',
    resolutionType: 'Menunggu Pemeriksaan Admin',
    decisionNote: '',
    createdAt: nowLabel,
    updatedAt: nowLabel,
  };

  const nextStore = {
    ...store,
    returns: [newReturn, ...store.returns],
    activityLogs: appendLog(
      store.activityLogs,
      newReturn.customerName,
      'Pelanggan',
      `Mengajukan komplain/retur ${newReturn.returnCode} untuk ${orderCode}`
    ),
  };
  saveAveloraStore(nextStore);
  return newReturn;
}

/**
 * Customer submits verified review ONLY for completed order (`Pesanan Selesai`).
 */
export function submitSharedCustomerReview({
  orderId,
  orderCode,
  customerName,
  productName,
  rating = 5,
  comment,
  photoDataUrl = '',
}) {
  const store = loadAveloraStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (!order || order.status !== 'Pesanan Selesai') {
    return {
      ok: false,
      error: 'Ulasan hanya dapat dikirim jika pesanan sudah berstatus Pesanan Selesai.',
    };
  }

  const newReview = {
    id: `rev-${Date.now()}`,
    orderId,
    orderCode,
    customerName: customerName || order.customerName,
    productName: productName || order.bouquetType,
    rating: Math.max(1, Math.min(5, Number(rating) || 5)),
    comment: comment?.trim() || '',
    photoDataUrl,
    createdAt: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    status: 'Ditampilkan',
    reply: '',
  };

  const nextStore = {
    ...store,
    reviews: [newReview, ...store.reviews],
    orders: store.orders.map((o) => (o.id === orderId ? { ...o, reviewed: true } : o)),
    activityLogs: appendLog(
      store.activityLogs,
      newReview.customerName,
      'Pelanggan',
      `Memberikan ulasan ${newReview.rating}★ untuk ${orderCode}`
    ),
  };

  saveAveloraStore(nextStore);
  return { ok: true, review: newReview };
}
