(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/lib/aveloraStore.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "STORE_STORAGE_KEY",
    ()=>STORE_STORAGE_KEY,
    "STORE_UPDATED_EVENT",
    ()=>STORE_UPDATED_EVENT,
    "collectItemQuantities",
    ()=>collectItemQuantities,
    "createSharedCustomerOrder",
    ()=>createSharedCustomerOrder,
    "createSharedReturnRequest",
    ()=>createSharedReturnRequest,
    "deductStockForOrder",
    ()=>deductStockForOrder,
    "formatNowDateTime",
    ()=>formatNowDateTime,
    "formatNowTime",
    ()=>formatNowTime,
    "getDefaultAveloraStore",
    ()=>getDefaultAveloraStore,
    "loadAveloraStore",
    ()=>loadAveloraStore,
    "markOrderPaidAndProcessing",
    ()=>markOrderPaidAndProcessing,
    "normalizeOrderStatus",
    ()=>normalizeOrderStatus,
    "restoreStockForOrder",
    ()=>restoreStockForOrder,
    "saveAveloraStore",
    ()=>saveAveloraStore,
    "submitSharedCustomerReview",
    ()=>submitSharedCustomerReview,
    "validateStockForItems",
    ()=>validateStockForItems
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/data/adminMockData.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bouquetImages.js [app-client] (ecmascript)");
;
;
const STORE_STORAGE_KEY = 'avelora_admin_store_v2';
const STORE_UPDATED_EVENT = 'avelora-store-updated';
function formatNowTime() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm} WIB`;
}
function formatNowDateTime() {
    const now = new Date();
    return `${now.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    })} • ${formatNowTime()}`;
}
function normalizeOrderStatus(status) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LEGACY_ORDER_STATUS_MAP"][status] || status || 'Menunggu Pembayaran';
}
function getDefaultAveloraStore() {
    return {
        products: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ADMIN_PRODUCTS"],
        categories: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ADMIN_CATEGORIES"],
        stockMovements: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_STOCK_MOVEMENTS"],
        orders: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ADMIN_RECENT_ORDERS"],
        returns: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_RETURNS"],
        customers: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_CUSTOMERS"],
        vouchers: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_VOUCHERS"],
        reviews: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_REVIEWS"],
        banners: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_BANNERS"],
        favorites: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_FAVORITES"],
        staffAccounts: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ADMIN_DEMO_ACCOUNTS"],
        storeSettings: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_STORE_SETTINGS"],
        activityLogs: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$data$2f$adminMockData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ADMIN_ACTIVITY_LOGS"]
    };
}
function loadAveloraStore() {
    const defaults = getDefaultAveloraStore();
    try {
        const raw = localStorage.getItem(STORE_STORAGE_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        // Ensure all 10 required categories & images exist even on cached localStorage
        const storedCategories = Array.isArray(parsed.categories) ? parsed.categories : [];
        const categoryIds = new Set(storedCategories.map((c)=>c.id));
        const mergedCategories = [
            ...storedCategories.map((c)=>({
                    ...c,
                    image: c.image || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                        categoryId: c.id,
                        name: c.name
                    })
                })),
            ...defaults.categories.filter((c)=>!categoryIds.has(c.id))
        ];
        const storedProducts = Array.isArray(parsed.products) ? parsed.products : defaults.products;
        const normalizedProducts = storedProducts.map((p)=>({
                ...p,
                type: p.type || (p.unit === 'per buket' ? 'Buket Jadi' : 'Komponen Custom'),
                createdAt: p.createdAt || '2026-11-20',
                image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                    image: p.image,
                    category: p.category,
                    name: p.name
                })
            }));
        const storedOrders = Array.isArray(parsed.orders) ? parsed.orders : defaults.orders;
        const normalizedOrders = storedOrders.map((ord)=>{
            const normalizedStatus = normalizeOrderStatus(ord.status);
            return {
                ...ord,
                status: normalizedStatus,
                receiptNo: ord.receiptNo || `TRX-${ord.orderCode?.replace(/[^0-9]/g, '') || ord.id}`,
                courierLocation: ord.courierLocation || 'Studio AVELORA Kemang',
                image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                    image: ord.image,
                    category: ord.category,
                    name: ord.bouquetType
                }),
                subtotal: Number(ord.subtotal ?? ord.totalAmount ?? 0),
                discountAmount: Number(ord.discountAmount ?? 0),
                shippingFee: Number(ord.shippingFee ?? 0),
                paidAmount: Number(ord.paidAmount ?? (ord.paymentStatus === 'Lunas' ? ord.totalAmount : 0)),
                changeAmount: Number(ord.changeAmount ?? 0),
                stockDeducted: Boolean(ord.stockDeducted ?? ord.paymentStatus === 'Lunas'),
                stockRestored: Boolean(ord.stockRestored),
                statusHistory: Array.isArray(ord.statusHistory) && ord.statusHistory.length > 0 ? ord.statusHistory.map((h)=>({
                        ...h,
                        status: normalizeOrderStatus(h.status)
                    })) : [
                    {
                        status: normalizedStatus,
                        timestamp: ord.createdAt || formatNowDateTime(),
                        note: 'Status awal pesanan',
                        actor: 'Sistem'
                    }
                ]
            };
        });
        const storedMovements = Array.isArray(parsed.stockMovements) ? parsed.stockMovements.map((m)=>({
                ...m,
                stockIn: m.stockIn ?? (m.type === 'Masuk' || m.type === 'Retur' ? m.qty : 0),
                stockOut: m.stockOut ?? (m.type !== 'Masuk' && m.type !== 'Retur' ? m.qty : 0)
            })) : defaults.stockMovements;
        return {
            ...defaults,
            ...parsed,
            categories: mergedCategories,
            products: normalizedProducts,
            orders: normalizedOrders,
            stockMovements: storedMovements,
            returns: Array.isArray(parsed.returns) ? parsed.returns : defaults.returns
        };
    } catch  {
        return defaults;
    }
}
function saveAveloraStore(nextStore) {
    try {
        localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(nextStore));
        window.dispatchEvent(new CustomEvent(STORE_UPDATED_EVENT, {
            detail: nextStore
        }));
    } catch  {
    // Ignore storage quota errors
    }
}
function appendLog(logs = [], actor = 'Sistem Studio', role = 'Sistem', action = '') {
    const entry = {
        id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        actor,
        role,
        action,
        time: formatNowTime()
    };
    return [
        entry,
        ...logs
    ].slice(0, 50);
}
function collectItemQuantities(order) {
    const qtyByProductId = new Map();
    if (Array.isArray(order?.items)) {
        order.items.forEach((item)=>{
            const pid = item.productId || item.id;
            const qty = Math.max(1, Number(item.qty || 1));
            if (pid) {
                qtyByProductId.set(pid, (qtyByProductId.get(pid) || 0) + qty);
            }
        });
    }
    return qtyByProductId;
}
function validateStockForItems(requestedItems = [], store = loadAveloraStore()) {
    const errors = [];
    const requestedMap = new Map();
    requestedItems.forEach((entry)=>{
        const pid = entry.productId || entry.id;
        if (!pid) return;
        requestedMap.set(pid, (requestedMap.get(pid) || 0) + Math.max(1, Number(entry.qty || 1)));
    });
    requestedMap.forEach((qty, pid)=>{
        const product = store.products.find((p)=>p.id === pid);
        if (!product) return;
        if (product.stock < qty) {
            errors.push(`Stok "${product.name}" tidak mencukupi (diminta ${qty}, tersisa ${product.stock}).`);
        }
    });
    return {
        valid: errors.length === 0,
        errors
    };
}
function deductStockForOrder(store, orderId, actor = 'Sistem Pembayaran') {
    const targetOrder = store.orders.find((o)=>o.id === orderId);
    if (!targetOrder || targetOrder.stockDeducted) {
        return store;
    }
    const qtyByProductId = collectItemQuantities(targetOrder);
    const newMovements = [];
    const nowLabel = formatNowDateTime();
    const nextProducts = store.products.map((product)=>{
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
            timestamp: nowLabel
        });
        return {
            ...product,
            stock: nextStock,
            soldThisMonth: (product.soldThisMonth || 0) + usedQty
        };
    });
    return {
        ...store,
        products: nextProducts,
        stockMovements: [
            ...newMovements,
            ...store.stockMovements
        ],
        orders: store.orders.map((o)=>o.id === orderId ? {
                ...o,
                stockDeducted: true
            } : o)
    };
}
function restoreStockForOrder(store, orderId, actor = 'Admin Studio', reason = '') {
    const targetOrder = store.orders.find((o)=>o.id === orderId);
    if (!targetOrder || !targetOrder.stockDeducted || targetOrder.stockRestored) {
        return store;
    }
    const qtyByProductId = collectItemQuantities(targetOrder);
    const restoreMovements = [];
    const nowLabel = formatNowDateTime();
    const nextProducts = store.products.map((product)=>{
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
            timestamp: nowLabel
        });
        return {
            ...product,
            stock: nextStock
        };
    });
    return {
        ...store,
        products: nextProducts,
        stockMovements: [
            ...restoreMovements,
            ...store.stockMovements
        ],
        orders: store.orders.map((o)=>o.id === orderId ? {
                ...o,
                stockRestored: true
            } : o)
    };
}
function markOrderPaidAndProcessing(orderCodeOrId) {
    if (!orderCodeOrId || ("TURBOPACK compile-time value", "object") === 'undefined') return null;
    const store = loadAveloraStore();
    const target = (store.orders || []).find((o)=>o.orderCode === orderCodeOrId || o.id === orderCodeOrId);
    if (!target) return null;
    if (target.status !== 'Menunggu Pembayaran') return target;
    const now = formatNowTime();
    const nextOrders = (store.orders || []).map((ord)=>{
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
                    note: 'Verifikasi QRIS instan diterima'
                },
                {
                    status: 'Sedang Diproses',
                    time: now,
                    note: 'Pesanan diteruskan ke artisan florist studio'
                }
            ]
        };
    });
    const nextStore = {
        ...store,
        orders: nextOrders
    };
    saveAveloraStore(nextStore);
    return nextOrders.find((o)=>o.id === target.id) || null;
}
function createSharedCustomerOrder({ customerName, customerEmail = '', whatsapp, cartItems = [], courier, address, deliverySlot = '', deliveryDate = '', paymentMethod = 'QRIS', paidDirectly = false, subtotal = 0, discountAmount = 0, shippingFee = 0, totalAmount = 0, paidAmount = 0, changeAmount = 0, voucherCode = '', actor = 'Pelanggan Web' }) {
    const store = loadAveloraStore();
    // Map cart items to product stock IDs when applicable
    const mappedItems = [];
    cartItems.forEach((ci)=>{
        if (Array.isArray(ci.itemsBreakdown) && ci.itemsBreakdown.length > 0) {
            ci.itemsBreakdown.forEach((b)=>{
                mappedItems.push({
                    productId: b.productId || b.id,
                    name: b.name,
                    qty: (b.qty || 1) * (ci.qty || 1),
                    price: b.price || 0,
                    image: b.image || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                        name: b.name
                    })
                });
            });
        } else {
            mappedItems.push({
                productId: ci.productId || ci.id,
                name: ci.name,
                qty: ci.qty || 1,
                price: ci.price || 0,
                image: ci.image || (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                    name: ci.name,
                    category: ci.category
                })
            });
        }
    });
    const stockCheck = validateStockForItems(mappedItems, store);
    if (!stockCheck.valid) {
        return {
            ok: false,
            error: stockCheck.errors[0],
            errors: stockCheck.errors
        };
    }
    const now = new Date();
    const stamp = String(now.getTime()).slice(-6);
    const orderCode = `AVL-${stamp}`;
    const receiptNo = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${stamp}`;
    const nowLabel = formatNowDateTime();
    const initialStatus = paidDirectly ? 'Pembayaran Berhasil' : 'Menunggu Pembayaran';
    const compositionText = cartItems.map((c)=>`${c.qty || 1}x ${c.name}${c.summary ? ` (${c.summary})` : ''}`).join('; ');
    const firstWrap = cartItems.find((c)=>c.wrapName)?.wrapName || 'Sky Blue & Pink Signature';
    const firstCard = cartItems.find((c)=>c.greetingCard)?.greetingCard || '-';
    const firstImage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
        image: cartItems[0]?.image,
        category: cartItems[0]?.category,
        name: cartItems[0]?.name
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
        bouquetType: cartItems.length === 1 ? cartItems[0].name : `${cartItems.length} Item Buket Custom & Pilihan`,
        category: cartItems[0]?.category || 'Custom Bouquet',
        image: firstImage,
        composition: compositionText || 'Custom Buket Studio',
        items: mappedItems,
        koreanWrap: firstWrap,
        greetingCard: firstCard,
        address: courier === 'Ambil di Studio' ? 'Ambil Langsung di Studio AVELORA Kemang' : address?.trim() || '-',
        courier,
        deliveryDate,
        deliverySlot,
        trackingCode: '',
        trackingUrl: '',
        courierLocation: paidDirectly ? 'Pembayaran diterima — Antrean Studio AVELORA' : 'Menunggu konfirmasi pembayaran',
        shippingStatus: courier === 'Ambil di Studio' ? 'Siap Diambil di Studio' : 'Menunggu Diproses',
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
                note: paidDirectly ? `Pembayaran ${paymentMethod} berhasil tercatat.` : `Pesanan masuk (${paymentMethod}), menunggu konfirmasi studio.`,
                actor
            }
        ]
    };
    let nextStore = {
        ...store,
        orders: [
            newOrder,
            ...store.orders
        ],
        activityLogs: appendLog(store.activityLogs, newOrder.customerName, actor, `Membuat pesanan ${orderCode} (${paymentMethod})`)
    };
    if (paidDirectly) {
        nextStore = deductStockForOrder(nextStore, newOrder.id, actor);
    }
    saveAveloraStore(nextStore);
    const persistedOrder = nextStore.orders.find((o)=>o.id === newOrder.id) || newOrder;
    return {
        ok: true,
        order: persistedOrder,
        store: nextStore
    };
}
function createSharedReturnRequest({ orderId, orderCode, customerName, whatsapp, productName, reason, chronology, photoDataUrl = '' }) {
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
        updatedAt: nowLabel
    };
    const nextStore = {
        ...store,
        returns: [
            newReturn,
            ...store.returns
        ],
        activityLogs: appendLog(store.activityLogs, newReturn.customerName, 'Pelanggan', `Mengajukan komplain/retur ${newReturn.returnCode} untuk ${orderCode}`)
    };
    saveAveloraStore(nextStore);
    return newReturn;
}
function submitSharedCustomerReview({ orderId, orderCode, customerName, productName, rating = 5, comment, photoDataUrl = '' }) {
    const store = loadAveloraStore();
    const order = store.orders.find((o)=>o.id === orderId);
    if (!order || order.status !== 'Pesanan Selesai') {
        return {
            ok: false,
            error: 'Ulasan hanya dapat dikirim jika pesanan sudah berstatus Pesanan Selesai.'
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
            year: 'numeric'
        }),
        status: 'Ditampilkan',
        reply: ''
    };
    const nextStore = {
        ...store,
        reviews: [
            newReview,
            ...store.reviews
        ],
        orders: store.orders.map((o)=>o.id === orderId ? {
                ...o,
                reviewed: true
            } : o),
        activityLogs: appendLog(store.activityLogs, newReview.customerName, 'Pelanggan', `Memberikan ulasan ${newReview.rating}★ untuk ${orderCode}`)
    };
    saveAveloraStore(nextStore);
    return {
        ok: true,
        review: newReview
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/lib/bouquetImages.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BOUQUET_PLACEHOLDER_IMAGE",
    ()=>BOUQUET_PLACEHOLDER_IMAGE,
    "CATEGORY_IMAGE_MAP",
    ()=>CATEGORY_IMAGE_MAP,
    "onBouquetImageError",
    ()=>onBouquetImageError,
    "resolveBouquetImage",
    ()=>resolveBouquetImage
]);
const BOUQUET_PLACEHOLDER_IMAGE = '/images/bouquets/placeholder.svg';
const CATEGORY_IMAGE_MAP = {
    'flower-bouquet': '/images/bouquets/flower-bouquet.jpg',
    'money-bouquet': '/images/bouquets/money-bouquet.jpg',
    'snack-bouquet': '/images/bouquets/snack-bouquet.jpg',
    'chocolate-bouquet': '/images/bouquets/chocolate-bouquet.jpg',
    'doll-bouquet': '/images/bouquets/doll-bouquet.svg',
    'beauty-skincare-bouquet': '/images/bouquets/beauty-bouquet.jpg',
    'graduation-bouquet': '/images/bouquets/graduation-bouquet.jpg',
    'birthday-bouquet': '/images/bouquets/birthday-bouquet.jpg',
    'anniversary-bouquet': '/images/bouquets/anniversary-bouquet.svg',
    'custom-bouquet': '/images/bouquets/custom-bouquet.svg',
    // Legacy category keys compatibility
    bunga: '/images/bouquets/flower-bouquet.jpg',
    uang: '/images/bouquets/money-bouquet.jpg',
    kustom: '/images/bouquets/custom-bouquet.svg',
    boneka: '/images/bouquets/doll-bouquet.svg',
    wrap: '/images/bouquets/custom-bouquet.svg'
};
const NAME_TO_CATEGORY_MAP = [
    {
        match: /flower|mawar|tulip|lily|anggrek|hydrangea|bunga|pastel/i,
        img: '/images/bouquets/flower-bouquet.jpg'
    },
    {
        match: /money|uang|rupiah|pecahan/i,
        img: '/images/bouquets/money-bouquet.jpg'
    },
    {
        match: /snack|chitato|pocky|biskuit/i,
        img: '/images/bouquets/snack-bouquet.jpg'
    },
    {
        match: /choc|cokelat|ferrero|silverqueen|truffle/i,
        img: '/images/bouquets/chocolate-bouquet.jpg'
    },
    {
        match: /doll|boneka|teddy|bear/i,
        img: '/images/bouquets/doll-bouquet.svg'
    },
    {
        match: /beauty|skincare|serum|lip|makeup|cosmetic/i,
        img: '/images/bouquets/beauty-bouquet.jpg'
    },
    {
        match: /grad|wisuda|sunflower|matahari/i,
        img: '/images/bouquets/graduation-bouquet.jpg'
    },
    {
        match: /birth|ulang tahun|hbd|balon/i,
        img: '/images/bouquets/birthday-bouquet.jpg'
    },
    {
        match: /anniv|peony|romantis|valentine/i,
        img: '/images/bouquets/anniversary-bouquet.svg'
    }
];
function resolveBouquetImage({ image, categoryId, category, name } = {}) {
    if (image && typeof image === 'string' && image.trim()) {
        return image;
    }
    const catKey = (categoryId || category || '').toLowerCase();
    if (catKey && CATEGORY_IMAGE_MAP[catKey]) {
        return CATEGORY_IMAGE_MAP[catKey];
    }
    const text = `${catKey} ${name || ''}`;
    const found = NAME_TO_CATEGORY_MAP.find((entry)=>entry.match.test(text));
    if (found) {
        return found.img;
    }
    return '/images/bouquets/custom-bouquet.svg';
}
function onBouquetImageError(event) {
    const img = event.currentTarget;
    if (!img || img.dataset.fallbackApplied === 'true') return;
    img.dataset.fallbackApplied = 'true';
    img.src = BOUQUET_PLACEHOLDER_IMAGE;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/lib/data/floristData.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CATALOG_CATEGORIES",
    ()=>CATALOG_CATEGORIES,
    "DELIVERY_ZONES",
    ()=>DELIVERY_ZONES,
    "FLOWERS",
    ()=>FLOWERS,
    "FLOWER_CATEGORIES",
    ()=>FLOWER_CATEGORIES,
    "GOJEK_DELIVERY_OPTIONS",
    ()=>GOJEK_DELIVERY_OPTIONS,
    "GREETING_CARD_STYLES",
    ()=>GREETING_CARD_STYLES,
    "GREETING_PRESETS",
    ()=>GREETING_PRESETS,
    "OPEN_ORDER_SLOTS",
    ()=>OPEN_ORDER_SLOTS,
    "SIGNATURE_BOUQUETS",
    ()=>SIGNATURE_BOUQUETS,
    "SPECIAL_OCCASIONS",
    ()=>SPECIAL_OCCASIONS,
    "STUDIO_INFO",
    ()=>STUDIO_INFO,
    "WRAPPING_PAPERS",
    ()=>WRAPPING_PAPERS
]);
const STUDIO_INFO = {
    name: 'AVELORA Florist & Gift Studio',
    tagline: 'Semua Bisa Dibuketkan • Bespoke Bouquet & Custom Gift Atelier',
    whatsappNumber: '6281234567890',
    instagram: '@avelora.florist',
    address: 'Jl. Kemang Raya No. 48, Jakarta Selatan 12730',
    operatingHours: 'Setiap Hari • 08.00 – 20.00 WIB',
    coordinates: {
        lat: -6.260718,
        lng: 106.814145
    },
    openOrderBatch: {
        batchName: 'Open Order Batch #14',
        status: 'Buka Sekarang',
        cutoffNote: 'Same-day GoSend maksimal order pukul 15.00 WIB',
        remainingQuota: 14
    },
    qris: {
        merchantName: 'AVELORA FLORIST & GIFT STUDIO',
        nmid: 'ID1025489201442',
        city: 'JAKARTA SELATAN',
        terminalId: 'A01'
    }
};
const OPEN_ORDER_SLOTS = [
    {
        id: 'same-day-siang',
        label: 'Same-Day Siang',
        timeWindow: '11.00 – 14.00 WIB',
        badge: 'Terbatas',
        note: 'Order sebelum 10.30 WIB'
    },
    {
        id: 'same-day-sore',
        label: 'Same-Day Sore',
        timeWindow: '15.00 – 18.00 WIB',
        badge: 'Populer',
        note: 'Order sebelum 14.30 WIB'
    },
    {
        id: 'besok-pagi',
        label: 'Besok Pagi (PO)',
        timeWindow: '09.00 – 12.00 WIB',
        badge: 'Tersedia',
        note: 'Bunga & isian custom disiapkan pagi'
    },
    {
        id: 'jadwal-khusus',
        label: 'Tanggal Khusus (PO)',
        timeWindow: 'Sesuai Request',
        badge: 'Pre-Order',
        note: 'Graduation, lamaran, atau acara spesial'
    }
];
const FLOWER_CATEGORIES = [
    {
        id: 'all',
        label: 'Semua Item'
    },
    {
        id: 'focal',
        label: 'Fresh Utama'
    },
    {
        id: 'premium',
        label: 'Import Segar'
    },
    {
        id: 'artificial',
        label: 'Artificial & Awet'
    },
    {
        id: 'filler',
        label: 'Filler & Daun'
    },
    {
        id: 'gift-addon',
        label: 'Isian Custom'
    }
];
const FLOWERS = [
    {
        id: 'rose-red',
        name: 'Mawar Merah Semi Holland',
        category: 'focal',
        pricePerStem: 18000,
        colorHex: '#B83344',
        accentHex: '#F3D4D8',
        meaning: 'Fresh flower • Cinta mendalam & apresiasi klasik',
        stock: 42,
        tag: 'Terlaris'
    },
    {
        id: 'rose-pink',
        name: 'Mawar Pink Pastel',
        category: 'focal',
        pricePerStem: 18000,
        colorHex: '#E39AA8',
        accentHex: '#FBECEF',
        meaning: 'Fresh flower • Kelembutan & kasih sayang',
        stock: 36,
        tag: 'Favorit'
    },
    {
        id: 'rose-white',
        name: 'Mawar Putih Avalanche',
        category: 'focal',
        pricePerStem: 19000,
        colorHex: '#F4F1EA',
        accentHex: '#E5E0D5',
        meaning: 'Fresh flower • Ketulusan untuk momen lamaran',
        stock: 28,
        tag: null
    },
    {
        id: 'tulip-peach',
        name: 'Tulip Import Peach',
        category: 'premium',
        pricePerStem: 42000,
        colorHex: '#F2A382',
        accentHex: '#FCE8DF',
        meaning: 'Fresh import • Kehangatan & elegan',
        stock: 18,
        tag: 'Premium'
    },
    {
        id: 'hydrangea-blue',
        name: 'Hydrangea Pastel Blue',
        category: 'premium',
        pricePerStem: 65000,
        colorHex: '#8FB3D9',
        accentHex: '#E4EEF8',
        meaning: 'Fresh import • Ketulusan hati & keanggunan',
        stock: 10,
        tag: 'Limited'
    },
    {
        id: 'sunflower',
        name: 'Bunga Matahari Segar',
        category: 'focal',
        pricePerStem: 25000,
        colorHex: '#E8A825',
        accentHex: '#FCF0D2',
        meaning: 'Fresh flower • Keceriaan & semangat wisuda',
        stock: 24,
        tag: 'Graduation'
    },
    {
        id: 'art-silk-rose',
        name: 'Artificial Silk Rose Dusty',
        category: 'artificial',
        pricePerStem: 16000,
        colorHex: '#C98A82',
        accentHex: '#F6E6E3',
        meaning: 'Artificial • Tahan selamanya & tidak layu',
        stock: 50,
        tag: 'Awet Abadi'
    },
    {
        id: 'art-tulip-cream',
        name: 'Artificial Real-Touch Tulip',
        category: 'artificial',
        pricePerStem: 22000,
        colorHex: '#F2E5D5',
        accentHex: '#FAF5EE',
        meaning: 'Artificial premium • Tekstur lembut mirip asli',
        stock: 40,
        tag: 'Anti Layu'
    },
    {
        id: 'babys-breath',
        name: "Baby's Breath Import",
        category: 'filler',
        pricePerStem: 22000,
        colorHex: '#F7F5F0',
        accentHex: '#ECEAE3',
        meaning: 'Filler • Sentuhan awan lembut & romantis',
        stock: 30,
        tag: 'Filler Wajib'
    },
    {
        id: 'eucalyptus',
        name: 'Daun Silver Eucalyptus',
        category: 'filler',
        pricePerStem: 15000,
        colorHex: '#6F8A75',
        accentHex: '#E2EBE4',
        meaning: 'Foliage • Aroma segar & nuansa editorial',
        stock: 35,
        tag: 'Foliage'
    },
    {
        id: 'addon-plushie',
        name: 'Boneka Mini Bear (Toga / Polos)',
        category: 'gift-addon',
        pricePerStem: 35000,
        colorHex: '#C69F79',
        accentHex: '#F5ECE2',
        meaning: 'Isian Boneka • Cocok untuk Graduation & Kado',
        stock: 22,
        tag: 'Boneka'
    },
    {
        id: 'addon-money-slot',
        name: 'Slot Rangkai Uang (Per Lembar)',
        category: 'gift-addon',
        pricePerStem: 5000,
        colorHex: '#4A7C59',
        accentHex: '#E4F0E7',
        meaning: 'Jasa rangkai + plastik pelindung (belum termasuk nominal)',
        stock: 100,
        tag: 'Buket Uang'
    },
    {
        id: 'addon-coffee',
        name: 'Paket Kopi Drip & Latte Sachet',
        category: 'gift-addon',
        pricePerStem: 18000,
        colorHex: '#6F4E37',
        accentHex: '#EFE6DE',
        meaning: 'Isian Kopi • Pilihan sachet/drip kopi aromatik',
        stock: 32,
        tag: 'Buket Kopi'
    },
    {
        id: 'addon-kitchen',
        name: 'Paket Mini Bumbu & Bahan Dapur',
        category: 'gift-addon',
        pricePerStem: 15000,
        colorHex: '#D97736',
        accentHex: '#FCECE0',
        meaning: 'Isian Dapur • Bumbu/sachet masak praktis & unik',
        stock: 28,
        tag: 'Bahan Dapur'
    }
];
const WRAPPING_PAPERS = [
    {
        id: 'cream-linen',
        name: 'Cream Linen',
        material: 'Korean Cellophane Matte',
        colorHex: '#F3ECE1',
        innerHex: '#FAF7F2',
        borderHex: '#D8CCBA',
        textTone: 'dark',
        fee: 15000,
        description: 'Lembut, hangat, cocok untuk semua jenis buket & kado'
    },
    {
        id: 'dusty-rose',
        name: 'Dusty Rose',
        material: 'Waterproof Matte Wrap',
        colorHex: '#D4A39B',
        innerHex: '#EED6D2',
        borderHex: '#BC847B',
        textTone: 'dark',
        fee: 15000,
        description: 'Signature Avelora untuk kesan romantis & elegan'
    },
    {
        id: 'sage-green',
        name: 'Sage Olive',
        material: 'Korean Double-Tone Wrap',
        colorHex: '#6E8271',
        innerHex: '#C5D1C7',
        borderHex: '#4A5D4E',
        textTone: 'light',
        fee: 18000,
        description: 'Botanical chic, pas untuk bunga putih, buket uang & kopi'
    },
    {
        id: 'charcoal-noir',
        name: 'Charcoal Noir',
        material: 'Velvet Matte + Gold Trim',
        colorHex: '#2C2C2C',
        innerHex: '#4A4A4A',
        borderHex: '#1A1A1A',
        textTone: 'light',
        fee: 20000,
        description: 'Tegas, mewah & modern, menonjolkan mawar atau buket kopi'
    },
    {
        id: 'blush-pearl',
        name: 'Blush Pearl',
        material: 'Translucent Frost Wrap',
        colorHex: '#F5D5D8',
        innerHex: '#FDF2F3',
        borderHex: '#E2B4B9',
        textTone: 'dark',
        fee: 18000,
        description: 'Efek sheer korea yang lembut & dreamy untuk boneka/tulip'
    },
    {
        id: 'kraft-classic',
        name: 'Kraft Vintage',
        material: 'Textured Artisan Paper',
        colorHex: '#C69F79',
        innerHex: '#E6D2BC',
        borderHex: '#A17A54',
        textTone: 'dark',
        fee: 12000,
        description: 'Natural rustik, serasi untuk bunga matahari, kopi & bahan dapur'
    },
    {
        id: 'lilac-mist',
        name: 'Lilac Mist',
        material: 'Korean Pastel Matte',
        colorHex: '#C5B4D9',
        innerHex: '#EAE2F3',
        borderHex: '#9E89B8',
        textTone: 'dark',
        fee: 18000,
        description: 'Unik, estetik & populer untuk kado wisuda/ulang tahun'
    }
];
const GREETING_CARD_STYLES = [
    {
        id: 'botanical-cream',
        name: 'Botanical Cream',
        bgHex: '#FAF7F0',
        borderHex: '#D8CEBE',
        accentHex: '#4A5D4E',
        textHex: '#2C2C2C',
        fee: 0,
        badge: 'Gratis'
    },
    {
        id: 'rose-romantic',
        name: 'Dusty Rose Foil',
        bgHex: '#FCF2F0',
        borderHex: '#D4A39B',
        accentHex: '#9E5A50',
        textHex: '#3A2826',
        fee: 5000,
        badge: '+Rp 5.000'
    },
    {
        id: 'sage-minimal',
        name: 'Sage Minimalist',
        bgHex: '#EFF3EF',
        borderHex: '#9FB3A3',
        accentHex: '#3B4E3F',
        textHex: '#222D24',
        fee: 5000,
        badge: '+Rp 5.000'
    },
    {
        id: 'noir-gold',
        name: 'Noir Wax Seal',
        bgHex: '#272727',
        borderHex: '#B69564',
        accentHex: '#DEC293',
        textHex: '#F5EFE6',
        fee: 10000,
        badge: '+Rp 10.000'
    }
];
const GREETING_PRESETS = [
    {
        label: 'Graduation',
        message: 'Happy Graduation! Bangga sekali dengan semua perjuanganmu hingga titik ini. Sukses selalu untuk langkah berikutnya!'
    },
    {
        label: 'Lamaran',
        message: 'Bismillah, semoga setiap langkah menuju hari bahagia dilancarkan, dipenuhi berkah, dan cinta yang bertumbuh setiap hari.'
    },
    {
        label: 'Ulang Tahun',
        message: 'Selamat ulang tahun! Semoga setiap hari barumu dipenuhi kebahagiaan, kesehatan, dan rezeki yang melimpah.'
    },
    {
        label: 'Kado Unik',
        message: 'Hadiah kecil yang dirangkai khusus biar harimu makin semangat! Jangan lupa seduh kopi & senyum hari ini ya.'
    }
];
const CATALOG_CATEGORIES = [
    {
        id: 'all',
        label: 'Semua Kategori'
    },
    {
        id: 'fresh-artificial',
        label: 'Fresh & Artificial'
    },
    {
        id: 'money',
        label: 'Buket Uang'
    },
    {
        id: 'plushie',
        label: 'Buket Boneka'
    },
    {
        id: 'coffee',
        label: 'Buket Kopi'
    },
    {
        id: 'kitchen',
        label: 'Buket Bahan Dapur'
    }
];
const SIGNATURE_BOUQUETS = [
    {
        id: 'sig-velvet-amore',
        category: 'fresh-artificial',
        categoryLabel: 'Fresh Flower',
        name: 'Velvet Amore (7 Tangkai)',
        subtitle: '5 Mawar Merah Segar + 2 Baby’s Breath + Pita Satin',
        price: 149000,
        defaultPaperId: 'charcoal-noir',
        badge: 'Best Seller',
        palette: [
            '#B83344',
            '#F7F5F0',
            '#2C2C2C'
        ],
        items: [
            {
                flowerId: 'rose-red',
                qty: 5
            },
            {
                flowerId: 'babys-breath',
                qty: 2
            }
        ]
    },
    {
        id: 'sig-everlasting-silk',
        category: 'fresh-artificial',
        categoryLabel: 'Artificial Flower',
        name: 'Everlasting Silk Tulip',
        subtitle: '5 Artificial Real-Touch Tulip + 3 Silk Rose + Eucalyptus',
        price: 173000,
        defaultPaperId: 'cream-linen',
        badge: 'Awet Selamanya',
        palette: [
            '#F2E5D5',
            '#C98A82',
            '#6F8A75'
        ],
        items: [
            {
                flowerId: 'art-tulip-cream',
                qty: 5
            },
            {
                flowerId: 'art-silk-rose',
                qty: 3
            },
            {
                flowerId: 'eucalyptus',
                qty: 1
            }
        ]
    },
    {
        id: 'sig-money-bloom',
        category: 'money',
        categoryLabel: 'Buket Uang',
        name: 'Prosperity Money Bouquet',
        subtitle: '10 Slot Rangkai Uang Rapi + 2 Artificial Rose + Baby’s Breath (Nominal menyusul/transfer)',
        price: 125000,
        defaultPaperId: 'sage-green',
        badge: 'Favorit Lamaran/Ultah',
        palette: [
            '#4A7C59',
            '#F7F5F0',
            '#C8A878'
        ],
        items: [
            {
                flowerId: 'addon-money-slot',
                qty: 10
            },
            {
                flowerId: 'art-silk-rose',
                qty: 2
            },
            {
                flowerId: 'babys-breath',
                qty: 1
            }
        ]
    },
    {
        id: 'sig-grad-bear',
        category: 'plushie',
        categoryLabel: 'Buket Boneka',
        name: 'Scholar Bear Bouquet',
        subtitle: '1 Boneka Mini Bear Toga + 2 Bunga Matahari + 1 Eucalyptus',
        price: 115000,
        defaultPaperId: 'lilac-mist',
        badge: 'Graduation',
        palette: [
            '#C69F79',
            '#E8A825',
            '#C5B4D9'
        ],
        items: [
            {
                flowerId: 'addon-plushie',
                qty: 1
            },
            {
                flowerId: 'sunflower',
                qty: 2
            },
            {
                flowerId: 'eucalyptus',
                qty: 1
            }
        ]
    },
    {
        id: 'sig-coffee-mood',
        category: 'coffee',
        categoryLabel: 'Buket Kopi',
        name: 'Morning Brew Coffee Bouquet',
        subtitle: '4 Paket Kopi Drip & Latte + 2 Artificial Tulip + Kraft Wrap',
        price: 128000,
        defaultPaperId: 'charcoal-noir',
        badge: 'Kado Cowok/Kerja',
        palette: [
            '#6F4E37',
            '#F2E5D5',
            '#2C2C2C'
        ],
        items: [
            {
                flowerId: 'addon-coffee',
                qty: 4
            },
            {
                flowerId: 'art-tulip-cream',
                qty: 2
            }
        ]
    },
    {
        id: 'sig-kitchen-cheer',
        category: 'kitchen',
        categoryLabel: 'Bahan Dapur',
        name: 'Dapur Bahagia Gift Bouquet',
        subtitle: '5 Paket Bumbu & Bahan Dapur Favorit + 2 Bunga Matahari + Kraft Artisan',
        price: 137000,
        defaultPaperId: 'kraft-classic',
        badge: 'Unik & Berkesan',
        palette: [
            '#D97736',
            '#E8A825',
            '#C69F79'
        ],
        items: [
            {
                flowerId: 'addon-kitchen',
                qty: 5
            },
            {
                flowerId: 'sunflower',
                qty: 2
            }
        ]
    }
];
const SPECIAL_OCCASIONS = [
    {
        id: 'graduation',
        title: 'Graduation & Sidang',
        subtitle: 'Wisuda kampus, kelulusan sekolah, atau sidang skripsi',
        recommendedContents: [
            'Boneka Toga + Bunga Matahari',
            'Buket Uang + Artificial Tulip',
            'Buket Kopi Semangat'
        ],
        defaultPaperId: 'lilac-mist',
        baseEstimate: 145000
    },
    {
        id: 'lamaran',
        title: 'Lamaran & Seserahan',
        subtitle: 'Momen lamaran, tunangan, dan hantaran keluarga',
        recommendedContents: [
            'Mawar Putih & Peach Segar',
            'Hydrangea + Baby’s Breath',
            'Buket Uang Mahar Elegan'
        ],
        defaultPaperId: 'cream-linen',
        baseEstimate: 225000
    },
    {
        id: 'anniversary',
        title: 'Ulang Tahun & Anniversary',
        subtitle: 'Kejutan romantis atau perayaan tahunan penuh makna',
        recommendedContents: [
            'Mawar Semi Holland + Kartu Wax Seal',
            'Everlasting Artificial Rose',
            'Kombinasi Boneka & Uang'
        ],
        defaultPaperId: 'dusty-rose',
        baseEstimate: 175000
    },
    {
        id: 'custom-bebas',
        title: 'Request Unik (Semua Bisa Dibuketkan)',
        subtitle: 'Bahan dapur, kopi favorit, snack, skincare, hingga barang bawaan sendiri',
        recommendedContents: [
            'Buket Bahan Dapur / Rempah',
            'Buket Kopi & Snack Kantor',
            'Custom Isi Sesuai Request'
        ],
        defaultPaperId: 'kraft-classic',
        baseEstimate: 135000
    }
];
const GOJEK_DELIVERY_OPTIONS = [
    {
        id: 'gosend-instant',
        name: 'GoSend Instant (Motor)',
        eta: '45 – 90 menit setelah dirangkai',
        description: 'Langsung diantar kurir Gojek khusus buketmu agar rangkaian tetap segar & aman.',
        baseFee: 14000,
        perKmFee: 3000,
        badge: 'Direkomendasikan'
    },
    {
        id: 'gosend-sameday',
        name: 'GoSend Same-Day',
        eta: '3 – 6 jam (rute gabungan)',
        description: 'Hemat untuk buket ukuran kecil–sedang dengan kertas tahan air.',
        baseFee: 10000,
        perKmFee: 1500,
        badge: 'Hemat'
    },
    {
        id: 'gosend-car',
        name: 'GoCar / GoSend Car',
        eta: '45 – 90 menit (AC & stabil)',
        description: 'Ideal untuk buket jumbo, buket uang besar, atau rangkaian lamaran/graduation.',
        baseFee: 28000,
        perKmFee: 5500,
        badge: 'Aman Buket Besar'
    }
];
const DELIVERY_ZONES = [
    {
        id: 'zone-3km',
        label: 'Kemang / Bangka / Cipete (≤ 3 km)',
        distanceKm: 3
    },
    {
        id: 'zone-6km',
        label: 'Senopati / SCBD / Pondok Indah (4 – 6 km)',
        distanceKm: 6
    },
    {
        id: 'zone-10km',
        label: 'Menteng / Kuningan / Bintaro (7 – 10 km)',
        distanceKm: 10
    },
    {
        id: 'zone-15km',
        label: 'Jakarta Pusat / Barat / Timur / Depok (11 – 15 km)',
        distanceKm: 15
    },
    {
        id: 'zone-22km',
        label: 'Tangerang / Bekasi / Jabodetabek (16 – 22 km)',
        distanceKm: 22
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/lib/formatters.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildWhatsAppOrderUrl",
    ()=>buildWhatsAppOrderUrl,
    "calculateGojekFee",
    ()=>calculateGojekFee,
    "createOrderCode",
    ()=>createOrderCode,
    "formatIDR",
    ()=>formatIDR,
    "getGoogleMapsRouteUrl",
    ()=>getGoogleMapsRouteUrl,
    "getGoogleMapsStudioUrl",
    ()=>getGoogleMapsStudioUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$floristData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data/floristData.js [app-client] (ecmascript)");
;
function createOrderCode() {
    return `AVL-${String(Date.now()).slice(-6)}`;
}
function formatIDR(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount || 0);
}
function calculateGojekFee(service, distanceKm) {
    if (!service) return 0;
    const km = Math.max(1, Number(distanceKm) || 1);
    if (km <= 3) return service.baseFee;
    return service.baseFee + (km - 3) * service.perKmFee;
}
function getGoogleMapsStudioUrl() {
    const { lat, lng } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$floristData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STUDIO_INFO"].coordinates;
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
function getGoogleMapsRouteUrl(destinationAddress) {
    const { lat, lng } = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$floristData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STUDIO_INFO"].coordinates;
    const origin = `${lat},${lng}`;
    const destination = encodeURIComponent(destinationAddress || 'Jakarta Selatan');
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
}
function buildWhatsAppOrderUrl(order) {
    const lines = [
        `*OPEN ORDER — ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$floristData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STUDIO_INFO"].name}*`,
        `Kode Order: *${order.orderCode}*`,
        `Nama Pemesan: ${order.customerName}`,
        `No. WhatsApp: ${order.customerPhone}`,
        `Jadwal / Slot: ${order.slotLabel}${order.customDate ? ` (${order.customDate})` : ''}`,
        '',
        '*Detail Pesanan:*'
    ];
    order.items.forEach((item, index)=>{
        lines.push(`${index + 1}. *${item.title}* (${item.quantity}x) — ${formatIDR(item.unitPrice * item.quantity)}`);
        if (item.stems && item.stems.length > 0) {
            const stemText = item.stems.map((s)=>`${s.qty}x ${s.name}`).join(', ');
            lines.push(`   • Bunga: ${stemText}`);
        }
        if (item.paper) {
            lines.push(`   • Kertas Bouket: ${item.paper.name} (${item.paper.material})`);
        }
        if (item.greetingCard && (item.greetingCard.message || item.greetingCard.to || item.greetingCard.from)) {
            lines.push(`   • Kartu Ucapan (${item.greetingCard.styleName}): Untuk "${item.greetingCard.to || '-'}" | Dari "${item.greetingCard.from || '-'}" — "${item.greetingCard.message || '-'}"`);
        }
    });
    lines.push('');
    lines.push(`*Pengiriman:* ${order.deliveryLabel}`);
    if (order.deliveryType === 'gojek') {
        lines.push(`Area/Jarak: ${order.zoneLabel}`);
        lines.push(`Alamat Tujuan: ${order.address}`);
        if (order.pinNote) {
            lines.push(`Patokan / Link Maps: ${order.pinNote}`);
        }
        lines.push(`Estimasi Ongkir Gojek: ${formatIDR(order.shippingFee)}`);
    }
    lines.push('');
    lines.push(`*Metode Pembayaran:* ${order.paymentMethodLabel}`);
    lines.push(`*Total Pembayaran:* *${formatIDR(order.grandTotal)}*`);
    lines.push('');
    lines.push('Mohon konfirmasi ketersediaan bunga & proses pesanannya ya kak. Terima kasih!');
    const text = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$floristData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STUDIO_INFO"].whatsappNumber}?text=${text}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/lib/supabase.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-client] (ecmascript) <locals>");
;
const supabaseUrl = ("TURBOPACK compile-time value", "https://lnqguehpjacskuivusyk.supabase.co");
const supabaseAnonKey = ("TURBOPACK compile-time value", "sb_publishable_v_HXt7RgYA5mnME3QUAhQQ_uB1A8yhG");
const supabase = ("TURBOPACK compile-time truthy", 1) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseAnonKey) : "TURBOPACK unreachable";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=lib_1wdgq4af-5ldc._.js.map