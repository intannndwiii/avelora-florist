import { useEffect, useMemo, useRef, useState } from 'react';
import { AdminDataContext } from './useAdminData';
import {
  STORE_STORAGE_KEY,
  STORE_UPDATED_EVENT,
  deductStockForOrder,
  formatNowDateTime,
  formatNowTime,
  getDefaultAveloraStore,
  loadAveloraStore,
  restoreStockForOrder,
  saveAveloraStore,
} from '../../../lib/aveloraStore';
import { resolveBouquetImage } from '../../../lib/bouquetImages';

export function AdminDataProvider({ adminUser, children }) {
  const [store, setStore] = useState(loadAveloraStore);
  const isInternalSaveRef = useRef(false);

  useEffect(() => {
    isInternalSaveRef.current = true;
    saveAveloraStore(store);
    const timer = window.setTimeout(() => {
      isInternalSaveRef.current = false;
    }, 0);
    return () => window.clearTimeout(timer);
  }, [store]);

  useEffect(() => {
    const syncExternal = (event) => {
      if (isInternalSaveRef.current) return;
      if (event.type === 'storage' && event.key !== STORE_STORAGE_KEY) return;
      setStore(loadAveloraStore());
    };
    window.addEventListener('storage', syncExternal);
    window.addEventListener(STORE_UPDATED_EVENT, syncExternal);
    return () => {
      window.removeEventListener('storage', syncExternal);
      window.removeEventListener(STORE_UPDATED_EVENT, syncExternal);
    };
  }, []);

  const actorName = adminUser?.name || 'Admin Studio';
  const actorRole =
    adminUser?.roleLabel ||
    (adminUser?.role === 'admin'
      ? 'Super Admin'
      : adminUser?.role === 'kasir'
        ? 'Kasir & Florist'
        : 'Petugas / Florist');

  const appendActivityLog = (prevLogs, actionText) => {
    const newEntry = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      actor: actorName,
      role: actorRole,
      action: actionText,
      time: formatNowTime(),
    };
    return [newEntry, ...prevLogs].slice(0, 50);
  };

  // --- PRODUCTS CRUD ---
  const addProduct = (payload) => {
    const today = new Date().toISOString().slice(0, 10);
    const newItem = {
      id: `prd-${Date.now()}`,
      soldThisMonth: 0,
      createdAt: today,
      updatedAt: today,
      type: payload.type || 'Buket Jadi',
      ...payload,
      price: Number(payload.price) || 0,
      stock: Number(payload.stock) || 0,
      minStock: Number(payload.minStock) || 10,
      image: resolveBouquetImage({
        image: payload.image,
        category: payload.category,
        name: payload.name,
      }),
    };
    setStore((prev) => ({
      ...prev,
      products: [newItem, ...prev.products],
      activityLogs: appendActivityLog(prev.activityLogs, `Menambah produk baru: ${newItem.name}`),
    }));
  };

  const updateProduct = (productId, payload) => {
    const today = new Date().toISOString().slice(0, 10);
    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? {
              ...p,
              ...payload,
              updatedAt: today,
              price: Number(payload.price ?? p.price),
              stock: Number(payload.stock ?? p.stock),
              minStock: Number(payload.minStock ?? p.minStock),
              image: resolveBouquetImage({
                image: payload.image ?? p.image,
                category: payload.category ?? p.category,
                name: payload.name ?? p.name,
              }),
            }
          : p
      ),
      activityLogs: appendActivityLog(
        prev.activityLogs,
        `Memperbarui data produk: ${payload.name || productId}`
      ),
    }));
  };

  const deleteProduct = (productId) => {
    setStore((prev) => {
      const target = prev.products.find((p) => p.id === productId);
      return {
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `Menghapus produk: ${target?.name || productId}`
        ),
      };
    });
  };

  // --- CATEGORIES CRUD ---
  const addCategory = (payload) => {
    const slug = (payload.slug || payload.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const newCat = {
      id: `cat-${Date.now()}`,
      ...payload,
      slug,
      image: resolveBouquetImage({ image: payload.image, categoryId: slug, name: payload.name }),
    };
    setStore((prev) => ({
      ...prev,
      categories: [...prev.categories, newCat],
      activityLogs: appendActivityLog(prev.activityLogs, `Menambah kategori baru: ${newCat.name}`),
    }));
  };

  const updateCategory = (categoryId, payload) => {
    setStore((prev) => {
      const oldCategory = prev.categories.find((c) => c.id === categoryId);
      const nextName = payload.name ?? oldCategory?.name;
      return {
        ...prev,
        categories: prev.categories.map((c) =>
          c.id === categoryId
            ? {
                ...c,
                ...payload,
                image: resolveBouquetImage({
                  image: payload.image ?? c.image,
                  categoryId: c.id,
                  name: nextName,
                }),
              }
            : c
        ),
        products:
          oldCategory && nextName && oldCategory.name !== nextName
            ? prev.products.map((p) =>
                p.category === oldCategory.name ? { ...p, category: nextName } : p
              )
            : prev.products,
        activityLogs: appendActivityLog(prev.activityLogs, `Mengubah kategori: ${nextName}`),
      };
    });
  };

  const deleteCategory = (categoryId) => {
    setStore((prev) => {
      const target = prev.categories.find((c) => c.id === categoryId);
      return {
        ...prev,
        categories: prev.categories.filter((c) => c.id !== categoryId),
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `Menghapus kategori: ${target?.name || categoryId}`
        ),
      };
    });
  };

  // --- INVENTORY & STOCK MOVEMENTS ---
  const recordStockMovement = ({ productId, type, qty, note }) => {
    const amount = Math.max(1, Number(qty) || 0);
    setStore((prev) => {
      const product = prev.products.find((p) => p.id === productId);
      if (!product) return prev;

      const previousStock = product.stock;
      const isIncoming = type === 'Masuk' || type === 'Retur';
      const nextStock = isIncoming ? previousStock + amount : Math.max(0, previousStock - amount);

      const movement = {
        id: `stk-${Date.now()}`,
        productId,
        productName: product.name,
        type,
        qty: amount,
        stockIn: isIncoming ? amount : 0,
        stockOut: isIncoming ? 0 : amount,
        previousStock,
        nextStock,
        note: note?.trim() || (isIncoming ? 'Restok studio AVELORA' : `Stok ${type.toLowerCase()}`),
        actor: actorName,
        timestamp: formatNowDateTime(),
      };

      const today = new Date().toISOString().slice(0, 10);
      return {
        ...prev,
        products: prev.products.map((p) =>
          p.id === productId ? { ...p, stock: nextStock, updatedAt: today } : p
        ),
        stockMovements: [movement, ...prev.stockMovements],
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `Mencatat stok ${type} (${isIncoming ? '+' : '-'}${amount}) ${product.name}`
        ),
      };
    });
  };

  // --- ORDERS, POS KASIR, PAYMENTS & SHIPPING ---
  const createPosOrder = ({
    customerName,
    whatsapp,
    cartItems,
    wrapProduct,
    greetingCard,
    courier,
    address,
    paymentMethod,
    paidDirectly,
    subtotal = 0,
    discountAmount = 0,
    shippingFee = 0,
    totalAmount,
    paidAmount = 0,
    changeAmount = 0,
  }) => {
    const currentStore = loadAveloraStore();
    for (const item of cartItems) {
      const p = currentStore.products.find((pr) => pr.id === item.id);
      if (p && p.stock < item.qty) {
        return { error: `Stok "${p.name}" hanya tersisa ${p.stock} (diminta ${item.qty}).` };
      }
    }
    if (wrapProduct?.id) {
      const w = currentStore.products.find((pr) => pr.id === wrapProduct.id);
      if (w && w.stock < 1) {
        return { error: `Stok kertas wrap "${w.name}" sedang habis.` };
      }
    }

    const now = new Date();
    const stamp = String(now.getTime()).slice(-6);
    const orderCode = `AVL-${stamp}`;
    const receiptNo = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${stamp}`;
    const nowLabel = formatNowDateTime();
    const compositionText = cartItems.map((c) => `${c.qty}x ${c.name}`).join(', ');
    const wrapName = (wrapProduct?.name || 'Sky Blue Pastel').replace('Korean Wrap — ', '');
    const isPickup = courier === 'Ambil di Studio';
    const initialStatus = paidDirectly ? 'Pembayaran Berhasil' : 'Menunggu Pembayaran';

    const items = [
      ...cartItems.map((c) => ({
        productId: c.id,
        name: c.name,
        qty: c.qty,
        price: c.price,
        image: resolveBouquetImage({ image: c.image, category: c.category, name: c.name }),
      })),
      ...(wrapProduct?.id
        ? [
            {
              productId: wrapProduct.id,
              name: wrapProduct.name,
              qty: 1,
              price: wrapProduct.price || 0,
              image: resolveBouquetImage({ image: wrapProduct.image, name: wrapProduct.name }),
            },
          ]
        : []),
    ];

    const newOrder = {
      id: `ord-${Date.now()}`,
      orderCode,
      receiptNo,
      createdAt: nowLabel,
      customerId: '',
      customerName: customerName?.trim() || 'Pelanggan Walk-in',
      whatsapp: whatsapp?.trim() || '-',
      bouquetType: 'POS Custom Buket Kasir',
      category: cartItems[0]?.category || 'Custom Bouquet',
      image: items[0]?.image || '/images/bouquets/custom-bouquet.svg',
      composition: compositionText,
      items,
      koreanWrap: wrapName,
      greetingCard: greetingCard?.trim() || '-',
      address: isPickup ? 'Ambil Langsung di Studio AVELORA Semarang' : address?.trim() || '-',
      courier,
      trackingCode: '',
      trackingUrl: '',
      courierLocation: isPickup
        ? 'Studio AVELORA Semarang (Diambil Langsung)'
        : 'Studio AVELORA Semarang (Siap Dirangkai)',
      shippingStatus: isPickup ? 'Siap Diambil di Studio' : 'Mencari Driver',
      paymentMethod,
      paymentStatus: paidDirectly ? 'Lunas' : 'Menunggu Verifikasi',
      paymentProofRef: `${paymentMethod.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${stamp}`,
      paymentProofTime: nowLabel,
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
            ? `Pembayaran POS (${paymentMethod}) diterima lunas oleh kasir.`
            : `Order POS dibuat, menunggu verifikasi pembayaran (${paymentMethod}).`,
          actor: actorName,
        },
      ],
    };

    setStore((prev) => {
      let nextState = {
        ...prev,
        orders: [newOrder, ...prev.orders],
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `Kasir membuat order ${orderCode} (${newOrder.customerName} • ${paymentMethod})`
        ),
      };
      if (paidDirectly) {
        nextState = deductStockForOrder(nextState, newOrder.id, actorName);
      }
      return nextState;
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId, nextStatus, cancelReason = '') => {
    setStore((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      if (!target) return prev;

      const nowLabel = formatNowDateTime();
      let nextShippingStatus = target.shippingStatus;
      let nextCourierLocation = target.courierLocation;

      if (nextStatus === 'Sedang Dikemas') nextShippingStatus = 'Sedang Dikemas';
      if (nextStatus === 'Siap Dikirim') {
        nextShippingStatus = 'Driver Menuju Studio';
        nextCourierLocation = 'Area Packing Studio AVELORA Semarang (Siap Pick-up)';
      }
      if (nextStatus === 'Dalam Pengiriman') {
        nextShippingStatus = 'Dalam Perjalanan';
        nextCourierLocation = target.courierLocation || 'Kurir dalam perjalanan ke tujuan';
      }
      if (nextStatus === 'Telah Sampai') {
        nextShippingStatus = 'Tiba di Tujuan';
        nextCourierLocation = `Tiba di alamat tujuan (${target.address})`;
      }
      if (nextStatus === 'Pesanan Selesai') {
        nextShippingStatus = 'Tiba di Tujuan';
      }
      if (nextStatus === 'Dibatalkan') {
        nextShippingStatus = 'Dibatalkan';
        nextCourierLocation = 'Pesanan Dibatalkan';
      }

      let updatedState = {
        ...prev,
        orders: prev.orders.map((o) => {
          if (o.id !== orderId) return o;
          const prevHistory = Array.isArray(o.statusHistory) ? o.statusHistory : [];
          return {
            ...o,
            status: nextStatus,
            shippingStatus: nextShippingStatus,
            courierLocation: nextCourierLocation,
            cancelReason: cancelReason || o.cancelReason,
            paymentStatus:
              nextStatus === 'Pembayaran Berhasil' || nextStatus === 'Pesanan Dikonfirmasi'
                ? 'Lunas'
                : o.paymentStatus,
            statusHistory: [
              ...prevHistory,
              {
                status: nextStatus,
                timestamp: nowLabel,
                note:
                  nextStatus === 'Dibatalkan' && cancelReason
                    ? `Dibatalkan: ${cancelReason}`
                    : `Status diperbarui ke ${nextStatus}`,
                actor: actorName,
              },
            ],
          };
        }),
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `Memperbarui status ${target.orderCode || orderId} menjadi ${nextStatus}`
        ),
      };

      if (
        ['Pembayaran Berhasil', 'Pesanan Dikonfirmasi', 'Sedang Diproses'].includes(nextStatus) &&
        !target.stockDeducted
      ) {
        updatedState = deductStockForOrder(updatedState, orderId, actorName);
      }

      if (nextStatus === 'Dibatalkan' && target.stockDeducted && !target.stockRestored) {
        updatedState = restoreStockForOrder(updatedState, orderId, actorName, cancelReason);
      }

      return updatedState;
    });
  };

  const verifyPayment = (orderId, decision, note = '') => {
    setStore((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      if (!target) return prev;

      const isApproved = decision === 'approve';
      const nowLabel = formatNowDateTime();
      const nextPaymentStatus = isApproved ? 'Lunas' : 'Ditolak';
      const nextOrderStatus = isApproved ? 'Pembayaran Berhasil' : 'Menunggu Pembayaran';

      let updatedState = {
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                paymentStatus: nextPaymentStatus,
                status: nextOrderStatus,
                paidAmount: isApproved ? o.totalAmount : 0,
                paymentNote: note || o.paymentNote,
                courierLocation: isApproved
                  ? 'Pembayaran lunas — Antrean Studio AVELORA Semarang'
                  : 'Menunggu bukti bayar valid',
                statusHistory: [
                  ...(Array.isArray(o.statusHistory) ? o.statusHistory : []),
                  {
                    status: nextOrderStatus,
                    timestamp: nowLabel,
                    note: isApproved
                      ? `Pembayaran ${o.paymentMethod} disetujui.`
                      : `Pembayaran ditolak: ${note || 'Periksa ulang bukti transfer.'}`,
                    actor: actorName,
                  },
                ],
              }
            : o
        ),
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `${isApproved ? 'Mengonfirmasi' : 'Menolak'} pembayaran ${target.paymentMethod || ''} pesanan ${target.orderCode || orderId}`
        ),
      };

      if (isApproved && !target.stockDeducted) {
        updatedState = deductStockForOrder(updatedState, orderId, actorName);
      }

      return updatedState;
    });
  };

  const updateShipping = (
    orderId,
    { courier, trackingCode, trackingUrl, shippingStatus, address, courierLocation }
  ) => {
    setStore((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      if (!target) return prev;
      const nowLabel = formatNowDateTime();

      let nextOrderStatus = target.status;
      if (shippingStatus === 'Driver Menuju Studio' || shippingStatus === 'Siap Dikirim') {
        nextOrderStatus = 'Siap Dikirim';
      }
      if (shippingStatus === 'Buket Diambil' || shippingStatus === 'Dalam Perjalanan') {
        nextOrderStatus = 'Dalam Pengiriman';
      }
      if (shippingStatus === 'Tiba di Tujuan' || shippingStatus === 'Sudah Tiba') {
        nextOrderStatus = 'Telah Sampai';
      }
      if (shippingStatus === 'Terkirim') {
        nextOrderStatus = 'Pesanan Selesai';
      }

      const statusChanged = nextOrderStatus !== target.status;

      return {
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                courier: courier ?? o.courier,
                trackingCode: trackingCode ?? o.trackingCode,
                trackingUrl: trackingUrl ?? o.trackingUrl,
                shippingStatus: shippingStatus ?? o.shippingStatus,
                courierLocation: courierLocation ?? o.courierLocation,
                address: address ?? o.address,
                status: nextOrderStatus,
                statusHistory:
                  statusChanged || courierLocation
                    ? [
                        ...(Array.isArray(o.statusHistory) ? o.statusHistory : []),
                        {
                          status: nextOrderStatus,
                          timestamp: nowLabel,
                          note: `Kurir: ${courier ?? o.courier} • ${courierLocation || shippingStatus}`,
                          actor: actorName,
                        },
                      ]
                    : o.statusHistory,
              }
            : o
        ),
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `Memperbarui logistik ${target.orderCode || orderId} (${courier} • ${shippingStatus})`
        ),
      };
    });
  };

  // --- RETURNS / COMPLAINTS ("BUTUH BANTUAN?") ---
  const updateReturnStatus = (returnId, { status, resolutionType, decisionNote }) => {
    setStore((prev) => {
      const target = prev.returns.find((r) => r.id === returnId);
      if (!target) return prev;
      const nowLabel = formatNowDateTime();

      return {
        ...prev,
        returns: prev.returns.map((r) =>
          r.id === returnId
            ? {
                ...r,
                status: status ?? r.status,
                resolutionType: resolutionType ?? r.resolutionType,
                decisionNote: decisionNote ?? r.decisionNote,
                updatedAt: nowLabel,
              }
            : r
        ),
        activityLogs: appendActivityLog(
          prev.activityLogs,
          `Memproses komplain ${target.returnCode} → ${status ?? target.status}`
        ),
      };
    });
  };

  // --- CUSTOMERS ---
  const updateCustomer = (customerId, payload) => {
    setStore((prev) => ({
      ...prev,
      customers: prev.customers.map((c) => (c.id === customerId ? { ...c, ...payload } : c)),
      activityLogs: appendActivityLog(
        prev.activityLogs,
        `Memperbarui data pelanggan: ${payload.name || customerId}`
      ),
    }));
  };

  // --- VOUCHERS, REVIEWS, BANNERS ---
  const addVoucher = (payload) => {
    const newVoucher = {
      id: `vch-${Date.now()}`,
      usedCount: 0,
      ...payload,
      code: payload.code.toUpperCase().trim(),
      discountValue: Number(payload.discountValue) || 0,
      minOrder: Number(payload.minOrder) || 0,
      quota: Number(payload.quota) || 50,
    };
    setStore((prev) => ({
      ...prev,
      vouchers: [newVoucher, ...prev.vouchers],
      activityLogs: appendActivityLog(prev.activityLogs, `Membuat voucher promo ${newVoucher.code}`),
    }));
  };

  const updateVoucher = (id, payload) => {
    setStore((prev) => ({
      ...prev,
      vouchers: prev.vouchers.map((v) =>
        v.id === id
          ? {
              ...v,
              ...payload,
              code: (payload.code || v.code).toUpperCase().trim(),
              discountValue: Number(payload.discountValue ?? v.discountValue),
              minOrder: Number(payload.minOrder ?? v.minOrder),
              quota: Number(payload.quota ?? v.quota),
            }
          : v
      ),
      activityLogs: appendActivityLog(
        prev.activityLogs,
        `Memperbarui voucher ${payload.code || id}`
      ),
    }));
  };

  const deleteVoucher = (id) => {
    setStore((prev) => ({
      ...prev,
      vouchers: prev.vouchers.filter((v) => v.id !== id),
      activityLogs: appendActivityLog(prev.activityLogs, 'Menghapus voucher promosi'),
    }));
  };

  const moderateReview = (id, status, reply) => {
    setStore((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) =>
        r.id === id ? { ...r, status: status ?? r.status, reply: reply ?? r.reply } : r
      ),
      activityLogs: appendActivityLog(prev.activityLogs, `Memoderasi ulasan pelanggan (${status})`),
    }));
  };

  const addBanner = (payload) => {
    const newBanner = {
      id: `bnr-${Date.now()}`,
      ...payload,
    };
    setStore((prev) => ({
      ...prev,
      banners: [newBanner, ...prev.banners],
      activityLogs: appendActivityLog(prev.activityLogs, `Menambah banner: ${newBanner.title}`),
    }));
  };

  const updateBanner = (id, payload) => {
    setStore((prev) => ({
      ...prev,
      banners: prev.banners.map((b) => (b.id === id ? { ...b, ...payload } : b)),
      activityLogs: appendActivityLog(prev.activityLogs, 'Memperbarui banner studio'),
    }));
  };

  const deleteBanner = (id) => {
    setStore((prev) => ({
      ...prev,
      banners: prev.banners.filter((b) => b.id !== id),
      activityLogs: appendActivityLog(prev.activityLogs, 'Menghapus banner promosi'),
    }));
  };

  // --- STAFF ACCOUNTS & STORE SETTINGS ---
  const addStaffAccount = (payload) => {
    const newStaff = {
      id: `adm-${Date.now()}`,
      status: 'Aktif',
      lastLogin: 'Belum login',
      ...payload,
    };
    setStore((prev) => ({
      ...prev,
      staffAccounts: [...prev.staffAccounts, newStaff],
      activityLogs: appendActivityLog(
        prev.activityLogs,
        `Menambah akun ${newStaff.roleLabel}: ${newStaff.name}`
      ),
    }));
  };

  const updateStaffAccount = (id, payload) => {
    setStore((prev) => ({
      ...prev,
      staffAccounts: prev.staffAccounts.map((s) => (s.id === id ? { ...s, ...payload } : s)),
      activityLogs: appendActivityLog(prev.activityLogs, `Mengubah pengaturan akun staf (${id})`),
    }));
  };

  const deleteStaffAccount = (id) => {
    setStore((prev) => ({
      ...prev,
      staffAccounts: prev.staffAccounts.filter((s) => s.id !== id),
      activityLogs: appendActivityLog(prev.activityLogs, `Menghapus akun staf (${id})`),
    }));
  };

  const updateStoreSettings = (payload) => {
    setStore((prev) => ({
      ...prev,
      storeSettings: { ...prev.storeSettings, ...payload },
      activityLogs: appendActivityLog(prev.activityLogs, 'Memperbarui profil & pengaturan toko'),
    }));
  };

  const resetDemoData = () => {
    const fresh = getDefaultAveloraStore();
    setStore(fresh);
  };

  const derived = useMemo(() => {
    const lowStockProducts = store.products.filter((p) => p.stock <= p.minStock);
    const pendingOrders = store.orders.filter(
      (o) => !['Selesai', 'Pesanan Selesai', 'Dibatalkan'].includes(o.status)
    );
    const pendingReturns = (store.returns || []).filter((r) => r.status === 'Menunggu Review');
    const totalRevenue = store.orders
      .filter((o) => o.paymentStatus === 'Lunas' && o.status !== 'Dibatalkan')
      .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    const notifications = [
      ...pendingReturns.map((ret) => ({
        id: `notif-ret-${ret.id}`,
        type: 'return',
        title: `Komplain ${ret.returnCode} • ${ret.status}`,
        detail: `${ret.customerName} — ${ret.reason}`,
        time: ret.createdAt,
        targetPath: '/admin/returns',
      })),
      ...pendingOrders.map((ord) => {
        const displayStatus =
          ord.paymentStatus === 'Menunggu Verifikasi'
            ? 'Menunggu Verifikasi'
            : ord.status === 'Telah Sampai'
              ? 'Diproses/Dirangkai'
              : ord.status;
        return {
          id: `notif-ord-${ord.id}`,
          type: 'order',
          title: `${ord.orderCode} • ${displayStatus}`,
          detail: `${ord.customerName} — ${ord.bouquetType}`,
          time: ord.createdAt,
          targetPath:
            ord.paymentStatus === 'Menunggu Verifikasi' ? '/admin/payments' : '/admin/orders',
        };
      }),
      ...lowStockProducts.map((prd) => ({
        id: `notif-stk-${prd.id}`,
        type: 'stock',
        title: `Stok ${prd.name} Menipis`,
        detail: `Tersisa ${prd.stock} ${prd.unit} (batas min. ${prd.minStock})`,
        time: 'Pantauan Real-Time',
        targetPath: '/admin/inventory',
      })),
    ];

    return {
      lowStockProducts,
      pendingOrders,
      pendingReturns,
      totalProducts: store.products.length,
      totalOrders: store.orders.length,
      registeredCustomers: store.customers.length,
      totalRevenue,
      newOrdersCount: pendingOrders.length,
      lowStockCount: lowStockProducts.length,
      pendingReturnsCount: pendingReturns.length,
      notifications,
    };
  }, [store.products, store.orders, store.customers, store.returns]);

  const value = {
    ...store,
    derived,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    recordStockMovement,
    createPosOrder,
    updateOrderStatus,
    verifyPayment,
    updateShipping,
    updateReturnStatus,
    updateCustomer,
    addVoucher,
    updateVoucher,
    deleteVoucher,
    moderateReview,
    addBanner,
    updateBanner,
    deleteBanner,
    addStaffAccount,
    updateStaffAccount,
    deleteStaffAccount,
    updateStoreSettings,
    resetDemoData,
  };

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>;
}