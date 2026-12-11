(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/components/admin/context/AdminDataContext.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AdminDataProvider",
    ()=>AdminDataProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$context$2f$useAdminData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/admin/context/useAdminData.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/aveloraStore.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/bouquetImages.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
function AdminDataProvider({ adminUser, children }) {
    _s();
    const [store, setStore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadAveloraStore"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDataProvider.useEffect": ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAveloraStore"])(store);
        }
    }["AdminDataProvider.useEffect"], [
        store
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDataProvider.useEffect": ()=>{
            const syncExternal = {
                "AdminDataProvider.useEffect.syncExternal": (event)=>{
                    if (event.type === 'storage' && event.key !== __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_STORAGE_KEY"]) return;
                    setStore((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadAveloraStore"])());
                }
            }["AdminDataProvider.useEffect.syncExternal"];
            window.addEventListener('storage', syncExternal);
            window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_UPDATED_EVENT"], syncExternal);
            return ({
                "AdminDataProvider.useEffect": ()=>{
                    window.removeEventListener('storage', syncExternal);
                    window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_UPDATED_EVENT"], syncExternal);
                }
            })["AdminDataProvider.useEffect"];
        }
    }["AdminDataProvider.useEffect"], []);
    const actorName = adminUser?.name || 'Admin Studio';
    const actorRole = adminUser?.roleLabel || (adminUser?.role === 'admin' ? 'Super Admin' : adminUser?.role === 'kasir' ? 'Kasir & Florist' : 'Petugas / Florist');
    const appendActivityLog = (prevLogs, actionText)=>{
        const newEntry = {
            id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            actor: actorName,
            role: actorRole,
            action: actionText,
            time: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNowTime"])()
        };
        return [
            newEntry,
            ...prevLogs
        ].slice(0, 50);
    };
    // --- PRODUCTS CRUD ---
    const addProduct = (payload)=>{
        const today = new Date().toISOString().slice(0, 10);
        const newItem = {
            id: `prd-${Date.now()}`,
            soldThisMonth: 0,
            createdAt: today,
            type: payload.type || 'Buket Jadi',
            ...payload,
            price: Number(payload.price) || 0,
            stock: Number(payload.stock) || 0,
            minStock: Number(payload.minStock) || 10,
            image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                image: payload.image,
                category: payload.category,
                name: payload.name
            })
        };
        setStore((prev)=>({
                ...prev,
                products: [
                    newItem,
                    ...prev.products
                ],
                activityLogs: appendActivityLog(prev.activityLogs, `Menambah produk baru: ${newItem.name}`)
            }));
    };
    const updateProduct = (productId, payload)=>{
        setStore((prev)=>({
                ...prev,
                products: prev.products.map((p)=>p.id === productId ? {
                        ...p,
                        ...payload,
                        price: Number(payload.price ?? p.price),
                        stock: Number(payload.stock ?? p.stock),
                        minStock: Number(payload.minStock ?? p.minStock),
                        image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                            image: payload.image ?? p.image,
                            category: payload.category ?? p.category,
                            name: payload.name ?? p.name
                        })
                    } : p),
                activityLogs: appendActivityLog(prev.activityLogs, `Memperbarui data produk: ${payload.name || productId}`)
            }));
    };
    const deleteProduct = (productId)=>{
        setStore((prev)=>{
            const target = prev.products.find((p)=>p.id === productId);
            return {
                ...prev,
                products: prev.products.filter((p)=>p.id !== productId),
                activityLogs: appendActivityLog(prev.activityLogs, `Menghapus produk: ${target?.name || productId}`)
            };
        });
    };
    // --- CATEGORIES CRUD ---
    const addCategory = (payload)=>{
        const slug = (payload.slug || payload.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const newCat = {
            id: `cat-${Date.now()}`,
            ...payload,
            slug,
            image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                image: payload.image,
                categoryId: slug,
                name: payload.name
            })
        };
        setStore((prev)=>({
                ...prev,
                categories: [
                    ...prev.categories,
                    newCat
                ],
                activityLogs: appendActivityLog(prev.activityLogs, `Menambah kategori baru: ${newCat.name}`)
            }));
    };
    const updateCategory = (categoryId, payload)=>{
        setStore((prev)=>{
            const oldCategory = prev.categories.find((c)=>c.id === categoryId);
            const nextName = payload.name ?? oldCategory?.name;
            return {
                ...prev,
                categories: prev.categories.map((c)=>c.id === categoryId ? {
                        ...c,
                        ...payload,
                        image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                            image: payload.image ?? c.image,
                            categoryId: c.id,
                            name: nextName
                        })
                    } : c),
                products: oldCategory && nextName && oldCategory.name !== nextName ? prev.products.map((p)=>p.category === oldCategory.name ? {
                        ...p,
                        category: nextName
                    } : p) : prev.products,
                activityLogs: appendActivityLog(prev.activityLogs, `Mengubah kategori: ${nextName}`)
            };
        });
    };
    const deleteCategory = (categoryId)=>{
        setStore((prev)=>{
            const target = prev.categories.find((c)=>c.id === categoryId);
            return {
                ...prev,
                categories: prev.categories.filter((c)=>c.id !== categoryId),
                activityLogs: appendActivityLog(prev.activityLogs, `Menghapus kategori: ${target?.name || categoryId}`)
            };
        });
    };
    // --- INVENTORY & STOCK MOVEMENTS ---
    const recordStockMovement = ({ productId, type, qty, note })=>{
        const amount = Math.max(1, Number(qty) || 0);
        setStore((prev)=>{
            const product = prev.products.find((p)=>p.id === productId);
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
                timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNowDateTime"])()
            };
            return {
                ...prev,
                products: prev.products.map((p)=>p.id === productId ? {
                        ...p,
                        stock: nextStock
                    } : p),
                stockMovements: [
                    movement,
                    ...prev.stockMovements
                ],
                activityLogs: appendActivityLog(prev.activityLogs, `Mencatat stok ${type} (${isIncoming ? '+' : '-'}${amount}) ${product.name}`)
            };
        });
    };
    // --- ORDERS, POS KASIR, PAYMENTS & SHIPPING ---
    const createPosOrder = ({ customerName, whatsapp, cartItems, wrapProduct, greetingCard, courier, address, paymentMethod, paidDirectly, subtotal = 0, discountAmount = 0, shippingFee = 0, totalAmount, paidAmount = 0, changeAmount = 0 })=>{
        const currentStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadAveloraStore"])();
        for (const item of cartItems){
            const p = currentStore.products.find((pr)=>pr.id === item.id);
            if (p && p.stock < item.qty) {
                return {
                    error: `Stok "${p.name}" hanya tersisa ${p.stock} (diminta ${item.qty}).`
                };
            }
        }
        if (wrapProduct?.id) {
            const w = currentStore.products.find((pr)=>pr.id === wrapProduct.id);
            if (w && w.stock < 1) {
                return {
                    error: `Stok kertas wrap "${w.name}" sedang habis.`
                };
            }
        }
        const now = new Date();
        const stamp = String(now.getTime()).slice(-6);
        const orderCode = `AVL-${stamp}`;
        const receiptNo = `TRX-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${stamp}`;
        const nowLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNowDateTime"])();
        const compositionText = cartItems.map((c)=>`${c.qty}x ${c.name}`).join(', ');
        const wrapName = (wrapProduct?.name || 'Sky Blue Pastel').replace('Korean Wrap — ', '');
        const isPickup = courier === 'Ambil di Studio';
        const initialStatus = paidDirectly ? 'Pembayaran Berhasil' : 'Menunggu Pembayaran';
        const items = [
            ...cartItems.map((c)=>({
                    productId: c.id,
                    name: c.name,
                    qty: c.qty,
                    price: c.price,
                    image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                        image: c.image,
                        category: c.category,
                        name: c.name
                    })
                })),
            ...wrapProduct?.id ? [
                {
                    productId: wrapProduct.id,
                    name: wrapProduct.name,
                    qty: 1,
                    price: wrapProduct.price || 0,
                    image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$bouquetImages$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveBouquetImage"])({
                        image: wrapProduct.image,
                        name: wrapProduct.name
                    })
                }
            ] : []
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
            address: isPickup ? 'Ambil Langsung di Studio AVELORA Kemang' : address?.trim() || '-',
            courier,
            trackingCode: '',
            trackingUrl: '',
            courierLocation: isPickup ? 'Studio AVELORA Kemang (Diambil Langsung)' : 'Studio AVELORA Kemang (Siap Dirangkai)',
            shippingStatus: isPickup ? 'Siap Diambil di Studio' : 'Menunggu Kurir',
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
                    note: paidDirectly ? `Pembayaran POS (${paymentMethod}) diterima lunas oleh kasir.` : `Order POS dibuat, menunggu verifikasi pembayaran (${paymentMethod}).`,
                    actor: actorName
                }
            ]
        };
        setStore((prev)=>{
            let nextState = {
                ...prev,
                orders: [
                    newOrder,
                    ...prev.orders
                ],
                activityLogs: appendActivityLog(prev.activityLogs, `Kasir membuat order ${orderCode} (${newOrder.customerName} • ${paymentMethod})`)
            };
            if (paidDirectly) {
                nextState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deductStockForOrder"])(nextState, newOrder.id, actorName);
            }
            return nextState;
        });
        return newOrder;
    };
    const updateOrderStatus = (orderId, nextStatus, cancelReason = '')=>{
        setStore((prev)=>{
            const target = prev.orders.find((o)=>o.id === orderId);
            if (!target) return prev;
            const nowLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNowDateTime"])();
            let nextShippingStatus = target.shippingStatus;
            let nextCourierLocation = target.courierLocation;
            if (nextStatus === 'Sedang Dikemas') nextShippingStatus = 'Sedang Dikemas';
            if (nextStatus === 'Siap Dikirim') {
                nextShippingStatus = 'Siap Dikirim';
                nextCourierLocation = 'Area Packing Studio AVELORA (Siap Pick-up)';
            }
            if (nextStatus === 'Dalam Pengiriman') {
                nextShippingStatus = 'Dalam Perjalanan';
                nextCourierLocation = target.courierLocation || 'Kurir dalam perjalanan ke tujuan';
            }
            if (nextStatus === 'Telah Sampai') {
                nextShippingStatus = 'Sudah Tiba';
                nextCourierLocation = `Tiba di alamat tujuan (${target.address})`;
            }
            if (nextStatus === 'Pesanan Selesai') {
                nextShippingStatus = 'Terkirim';
            }
            if (nextStatus === 'Dibatalkan') {
                nextShippingStatus = 'Dibatalkan';
                nextCourierLocation = 'Pesanan Dibatalkan';
            }
            let updatedState = {
                ...prev,
                orders: prev.orders.map((o)=>{
                    if (o.id !== orderId) return o;
                    const prevHistory = Array.isArray(o.statusHistory) ? o.statusHistory : [];
                    return {
                        ...o,
                        status: nextStatus,
                        shippingStatus: nextShippingStatus,
                        courierLocation: nextCourierLocation,
                        cancelReason: cancelReason || o.cancelReason,
                        paymentStatus: nextStatus === 'Pembayaran Berhasil' || nextStatus === 'Pesanan Dikonfirmasi' ? 'Lunas' : o.paymentStatus,
                        statusHistory: [
                            ...prevHistory,
                            {
                                status: nextStatus,
                                timestamp: nowLabel,
                                note: nextStatus === 'Dibatalkan' && cancelReason ? `Dibatalkan: ${cancelReason}` : `Status diperbarui ke ${nextStatus}`,
                                actor: actorName
                            }
                        ]
                    };
                }),
                activityLogs: appendActivityLog(prev.activityLogs, `Memperbarui status ${target.orderCode || orderId} menjadi ${nextStatus}`)
            };
            // Deduct stock once if advancing to paid/confirmed state; restore once if cancelled
            if ([
                'Pembayaran Berhasil',
                'Pesanan Dikonfirmasi',
                'Sedang Diproses'
            ].includes(nextStatus) && !target.stockDeducted) {
                updatedState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deductStockForOrder"])(updatedState, orderId, actorName);
            }
            if (nextStatus === 'Dibatalkan' && target.stockDeducted && !target.stockRestored) {
                updatedState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["restoreStockForOrder"])(updatedState, orderId, actorName, cancelReason);
            }
            return updatedState;
        });
    };
    const verifyPayment = (orderId, decision, note = '')=>{
        setStore((prev)=>{
            const target = prev.orders.find((o)=>o.id === orderId);
            if (!target) return prev;
            const isApproved = decision === 'approve';
            const nowLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNowDateTime"])();
            const nextPaymentStatus = isApproved ? 'Lunas' : 'Ditolak';
            const nextOrderStatus = isApproved ? 'Pembayaran Berhasil' : 'Menunggu Pembayaran';
            let updatedState = {
                ...prev,
                orders: prev.orders.map((o)=>o.id === orderId ? {
                        ...o,
                        paymentStatus: nextPaymentStatus,
                        status: nextOrderStatus,
                        paidAmount: isApproved ? o.totalAmount : 0,
                        paymentNote: note || o.paymentNote,
                        courierLocation: isApproved ? 'Pembayaran lunas — Antrean Studio AVELORA' : 'Menunggu bukti bayar valid',
                        statusHistory: [
                            ...Array.isArray(o.statusHistory) ? o.statusHistory : [],
                            {
                                status: nextOrderStatus,
                                timestamp: nowLabel,
                                note: isApproved ? `Pembayaran ${o.paymentMethod} disetujui.` : `Pembayaran ditolak: ${note || 'Periksa ulang bukti transfer.'}`,
                                actor: actorName
                            }
                        ]
                    } : o),
                activityLogs: appendActivityLog(prev.activityLogs, `${isApproved ? 'Mengonfirmasi' : 'Menolak'} pembayaran ${target.paymentMethod || ''} pesanan ${target.orderCode || orderId}`)
            };
            if (isApproved && !target.stockDeducted) {
                updatedState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deductStockForOrder"])(updatedState, orderId, actorName);
            }
            return updatedState;
        });
    };
    const updateShipping = (orderId, { courier, trackingCode, trackingUrl, shippingStatus, address, courierLocation })=>{
        setStore((prev)=>{
            const target = prev.orders.find((o)=>o.id === orderId);
            if (!target) return prev;
            const nowLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNowDateTime"])();
            let nextOrderStatus = target.status;
            if (shippingStatus === 'Siap Dikirim') nextOrderStatus = 'Siap Dikirim';
            if (shippingStatus === 'Dalam Perjalanan') nextOrderStatus = 'Dalam Pengiriman';
            if (shippingStatus === 'Sudah Tiba') nextOrderStatus = 'Telah Sampai';
            if (shippingStatus === 'Terkirim') nextOrderStatus = 'Pesanan Selesai';
            const statusChanged = nextOrderStatus !== target.status;
            return {
                ...prev,
                orders: prev.orders.map((o)=>o.id === orderId ? {
                        ...o,
                        courier: courier ?? o.courier,
                        trackingCode: trackingCode ?? o.trackingCode,
                        trackingUrl: trackingUrl ?? o.trackingUrl,
                        shippingStatus: shippingStatus ?? o.shippingStatus,
                        courierLocation: courierLocation ?? o.courierLocation,
                        address: address ?? o.address,
                        status: nextOrderStatus,
                        statusHistory: statusChanged || courierLocation ? [
                            ...Array.isArray(o.statusHistory) ? o.statusHistory : [],
                            {
                                status: nextOrderStatus,
                                timestamp: nowLabel,
                                note: `Kurir: ${courier ?? o.courier} • Lokasi: ${courierLocation || o.courierLocation}`,
                                actor: actorName
                            }
                        ] : o.statusHistory
                    } : o),
                activityLogs: appendActivityLog(prev.activityLogs, `Memperbarui logistik ${target.orderCode || orderId} (${courier} • ${shippingStatus})`)
            };
        });
    };
    // --- RETURNS / COMPLAINTS ("BUTUH BANTUAN?") ---
    const updateReturnStatus = (returnId, { status, resolutionType, decisionNote })=>{
        setStore((prev)=>{
            const target = prev.returns.find((r)=>r.id === returnId);
            if (!target) return prev;
            const nowLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNowDateTime"])();
            return {
                ...prev,
                returns: prev.returns.map((r)=>r.id === returnId ? {
                        ...r,
                        status: status ?? r.status,
                        resolutionType: resolutionType ?? r.resolutionType,
                        decisionNote: decisionNote ?? r.decisionNote,
                        updatedAt: nowLabel
                    } : r),
                activityLogs: appendActivityLog(prev.activityLogs, `Memproses komplain ${target.returnCode} → ${status ?? target.status}`)
            };
        });
    };
    // --- CUSTOMERS ---
    const updateCustomer = (customerId, payload)=>{
        setStore((prev)=>({
                ...prev,
                customers: prev.customers.map((c)=>c.id === customerId ? {
                        ...c,
                        ...payload
                    } : c),
                activityLogs: appendActivityLog(prev.activityLogs, `Memperbarui data pelanggan: ${payload.name || customerId}`)
            }));
    };
    // --- VOUCHERS, REVIEWS, BANNERS ---
    const addVoucher = (payload)=>{
        const newVoucher = {
            id: `vch-${Date.now()}`,
            usedCount: 0,
            ...payload,
            code: payload.code.toUpperCase().trim(),
            discountValue: Number(payload.discountValue) || 0,
            minOrder: Number(payload.minOrder) || 0,
            quota: Number(payload.quota) || 50
        };
        setStore((prev)=>({
                ...prev,
                vouchers: [
                    newVoucher,
                    ...prev.vouchers
                ],
                activityLogs: appendActivityLog(prev.activityLogs, `Membuat voucher promo ${newVoucher.code}`)
            }));
    };
    const updateVoucher = (id, payload)=>{
        setStore((prev)=>({
                ...prev,
                vouchers: prev.vouchers.map((v)=>v.id === id ? {
                        ...v,
                        ...payload,
                        code: (payload.code || v.code).toUpperCase().trim(),
                        discountValue: Number(payload.discountValue ?? v.discountValue),
                        minOrder: Number(payload.minOrder ?? v.minOrder),
                        quota: Number(payload.quota ?? v.quota)
                    } : v),
                activityLogs: appendActivityLog(prev.activityLogs, `Memperbarui voucher ${payload.code || id}`)
            }));
    };
    const deleteVoucher = (id)=>{
        setStore((prev)=>({
                ...prev,
                vouchers: prev.vouchers.filter((v)=>v.id !== id),
                activityLogs: appendActivityLog(prev.activityLogs, 'Menghapus voucher promosi')
            }));
    };
    const moderateReview = (id, status, reply)=>{
        setStore((prev)=>({
                ...prev,
                reviews: prev.reviews.map((r)=>r.id === id ? {
                        ...r,
                        status: status ?? r.status,
                        reply: reply ?? r.reply
                    } : r),
                activityLogs: appendActivityLog(prev.activityLogs, `Memoderasi ulasan pelanggan (${status})`)
            }));
    };
    const addBanner = (payload)=>{
        const newBanner = {
            id: `bnr-${Date.now()}`,
            ...payload
        };
        setStore((prev)=>({
                ...prev,
                banners: [
                    newBanner,
                    ...prev.banners
                ],
                activityLogs: appendActivityLog(prev.activityLogs, `Menambah banner: ${newBanner.title}`)
            }));
    };
    const updateBanner = (id, payload)=>{
        setStore((prev)=>({
                ...prev,
                banners: prev.banners.map((b)=>b.id === id ? {
                        ...b,
                        ...payload
                    } : b),
                activityLogs: appendActivityLog(prev.activityLogs, 'Memperbarui banner studio')
            }));
    };
    const deleteBanner = (id)=>{
        setStore((prev)=>({
                ...prev,
                banners: prev.banners.filter((b)=>b.id !== id),
                activityLogs: appendActivityLog(prev.activityLogs, 'Menghapus banner promosi')
            }));
    };
    // --- STAFF ACCOUNTS & STORE SETTINGS ---
    const addStaffAccount = (payload)=>{
        const newStaff = {
            id: `adm-${Date.now()}`,
            status: 'Aktif',
            lastLogin: 'Belum login',
            ...payload
        };
        setStore((prev)=>({
                ...prev,
                staffAccounts: [
                    ...prev.staffAccounts,
                    newStaff
                ],
                activityLogs: appendActivityLog(prev.activityLogs, `Menambah akun ${newStaff.roleLabel}: ${newStaff.name}`)
            }));
    };
    const updateStaffAccount = (id, payload)=>{
        setStore((prev)=>({
                ...prev,
                staffAccounts: prev.staffAccounts.map((s)=>s.id === id ? {
                        ...s,
                        ...payload
                    } : s),
                activityLogs: appendActivityLog(prev.activityLogs, `Mengubah pengaturan akun staf (${id})`)
            }));
    };
    const deleteStaffAccount = (id)=>{
        setStore((prev)=>({
                ...prev,
                staffAccounts: prev.staffAccounts.filter((s)=>s.id !== id),
                activityLogs: appendActivityLog(prev.activityLogs, `Menghapus akun staf (${id})`)
            }));
    };
    const updateStoreSettings = (payload)=>{
        setStore((prev)=>({
                ...prev,
                storeSettings: {
                    ...prev.storeSettings,
                    ...payload
                },
                activityLogs: appendActivityLog(prev.activityLogs, 'Memperbarui profil & pengaturan toko')
            }));
    };
    const resetDemoData = ()=>{
        const fresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aveloraStore$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultAveloraStore"])();
        setStore(fresh);
    };
    const derived = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdminDataProvider.useMemo[derived]": ()=>{
            const lowStockProducts = store.products.filter({
                "AdminDataProvider.useMemo[derived].lowStockProducts": (p)=>p.stock <= p.minStock
            }["AdminDataProvider.useMemo[derived].lowStockProducts"]);
            const pendingOrders = store.orders.filter({
                "AdminDataProvider.useMemo[derived].pendingOrders": (o)=>![
                        'Pesanan Selesai',
                        'Dibatalkan'
                    ].includes(o.status)
            }["AdminDataProvider.useMemo[derived].pendingOrders"]);
            const pendingReturns = (store.returns || []).filter({
                "AdminDataProvider.useMemo[derived].pendingReturns": (r)=>![
                        'Refund Selesai',
                        'Ditolak'
                    ].includes(r.status)
            }["AdminDataProvider.useMemo[derived].pendingReturns"]);
            const totalRevenue = 23620000 + store.orders.filter({
                "AdminDataProvider.useMemo[derived]": (o)=>o.paymentStatus === 'Lunas' && o.status !== 'Dibatalkan'
            }["AdminDataProvider.useMemo[derived]"]).reduce({
                "AdminDataProvider.useMemo[derived]": (sum, o)=>sum + (o.totalAmount || 0)
            }["AdminDataProvider.useMemo[derived]"], 0);
            const notifications = [
                ...pendingReturns.slice(0, 2).map({
                    "AdminDataProvider.useMemo[derived]": (ret)=>({
                            id: `notif-ret-${ret.id}`,
                            type: 'return',
                            title: `Komplain ${ret.returnCode} • ${ret.status}`,
                            detail: `${ret.customerName} — ${ret.reason}`,
                            time: ret.createdAt,
                            targetPath: '/admin/returns'
                        })
                }["AdminDataProvider.useMemo[derived]"]),
                ...pendingOrders.slice(0, 4).map({
                    "AdminDataProvider.useMemo[derived]": (ord)=>({
                            id: `notif-ord-${ord.id}`,
                            type: 'order',
                            title: `${ord.orderCode} • ${ord.status}`,
                            detail: `${ord.customerName} — ${ord.bouquetType}`,
                            time: ord.createdAt,
                            targetPath: ord.paymentStatus === 'Menunggu Verifikasi' ? '/admin/payments' : '/admin/orders'
                        })
                }["AdminDataProvider.useMemo[derived]"]),
                ...lowStockProducts.slice(0, 4).map({
                    "AdminDataProvider.useMemo[derived]": (prd)=>({
                            id: `notif-stk-${prd.id}`,
                            type: 'stock',
                            title: `Stok ${prd.name} Menipis`,
                            detail: `Tersisa ${prd.stock} ${prd.unit} (batas min. ${prd.minStock})`,
                            time: 'Pantauan Real-Time',
                            targetPath: '/admin/inventory'
                        })
                }["AdminDataProvider.useMemo[derived]"])
            ];
            return {
                lowStockProducts,
                pendingOrders,
                pendingReturns,
                totalProducts: store.products.length,
                totalOrders: 142 + store.orders.length,
                registeredCustomers: 88 + store.customers.length,
                totalRevenue,
                newOrdersCount: pendingOrders.length,
                lowStockCount: lowStockProducts.length,
                pendingReturnsCount: pendingReturns.length,
                notifications
            };
        }
    }["AdminDataProvider.useMemo[derived]"], [
        store.products,
        store.orders,
        store.customers,
        store.returns
    ]);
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
        resetDemoData
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$admin$2f$context$2f$useAdminData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdminDataContext"].Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/admin/context/AdminDataContext.jsx",
        lineNumber: 797,
        columnNumber: 10
    }, this);
}
_s(AdminDataProvider, "ud5OFmxGlIsRX7oMgqsx9fGNjpA=");
_c = AdminDataProvider;
var _c;
__turbopack_context__.k.register(_c, "AdminDataProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/admin/context/useAdminData.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AdminDataContext",
    ()=>AdminDataContext,
    "useAdminData",
    ()=>useAdminData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const AdminDataContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useAdminData() {
    _s();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AdminDataContext);
    if (!ctx) {
        throw new Error('useAdminData must be used inside AdminDataProvider');
    }
    return ctx;
}
_s(useAdminData, "/dMy7t63NXD4eYACoT93CePwGrg=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/admin/data/adminMockData.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ACTIVE_ORDER_STEPS",
    ()=>ACTIVE_ORDER_STEPS,
    "ADMIN_ACTIVITY_LOGS",
    ()=>ADMIN_ACTIVITY_LOGS,
    "ADMIN_CATEGORIES",
    ()=>ADMIN_CATEGORIES,
    "ADMIN_DASHBOARD_METRICS",
    ()=>ADMIN_DASHBOARD_METRICS,
    "ADMIN_DEMO_ACCOUNTS",
    ()=>ADMIN_DEMO_ACCOUNTS,
    "ADMIN_KOREAN_WRAPS",
    ()=>ADMIN_KOREAN_WRAPS,
    "ADMIN_NOTIFICATIONS",
    ()=>ADMIN_NOTIFICATIONS,
    "ADMIN_PRODUCTS",
    ()=>ADMIN_PRODUCTS,
    "ADMIN_RECENT_ORDERS",
    ()=>ADMIN_RECENT_ORDERS,
    "COURIER_OPTIONS",
    ()=>COURIER_OPTIONS,
    "INITIAL_BANNERS",
    ()=>INITIAL_BANNERS,
    "INITIAL_CUSTOMERS",
    ()=>INITIAL_CUSTOMERS,
    "INITIAL_FAVORITES",
    ()=>INITIAL_FAVORITES,
    "INITIAL_RETURNS",
    ()=>INITIAL_RETURNS,
    "INITIAL_REVIEWS",
    ()=>INITIAL_REVIEWS,
    "INITIAL_STOCK_MOVEMENTS",
    ()=>INITIAL_STOCK_MOVEMENTS,
    "INITIAL_STORE_SETTINGS",
    ()=>INITIAL_STORE_SETTINGS,
    "INITIAL_VOUCHERS",
    ()=>INITIAL_VOUCHERS,
    "LEGACY_ORDER_STATUS_MAP",
    ()=>LEGACY_ORDER_STATUS_MAP,
    "ORDER_STATUS_FLOW",
    ()=>ORDER_STATUS_FLOW,
    "RETURN_REASONS",
    ()=>RETURN_REASONS,
    "RETURN_STATUS_FLOW",
    ()=>RETURN_STATUS_FLOW,
    "SALES_SERIES_BY_PERIOD",
    ()=>SALES_SERIES_BY_PERIOD
]);
const ORDER_STATUS_FLOW = [
    'Menunggu Pembayaran',
    'Pembayaran Berhasil',
    'Pesanan Dikonfirmasi',
    'Sedang Diproses',
    'Sedang Dikemas',
    'Siap Dikirim',
    'Dalam Pengiriman',
    'Telah Sampai',
    'Pesanan Selesai',
    'Dibatalkan'
];
const ACTIVE_ORDER_STEPS = ORDER_STATUS_FLOW.filter(_c = (s)=>s !== 'Dibatalkan');
_c1 = ACTIVE_ORDER_STEPS;
const LEGACY_ORDER_STATUS_MAP = {
    'Menunggu Konfirmasi Pembayaran': 'Menunggu Pembayaran',
    'Pembayaran Dikonfirmasi': 'Pesanan Dikonfirmasi',
    'Pesanan Diproses': 'Sedang Diproses',
    'Sedang Dikirim': 'Dalam Pengiriman'
};
const RETURN_STATUS_FLOW = [
    'Menunggu Review',
    'Disetujui',
    'Ditolak',
    'Barang Dikirim Balik',
    'Pengganti Dikirim',
    'Refund Selesai'
];
const RETURN_REASONS = [
    'Bunga layu atau rusak',
    'Item kurang atau tidak sesuai pesanan',
    'Kemasan rusak saat pengiriman',
    'Kesalahan pengiriman'
];
const COURIER_OPTIONS = [
    'GoSend Instant',
    'GoSend Same-Day',
    'GoCar / GoSend Car',
    'Ambil di Studio'
];
const ADMIN_DEMO_ACCOUNTS = [
    {
        id: 'adm-01',
        name: 'Rania Maharani',
        email: 'admin@avelora.id',
        password: 'aveloraAdmin2026',
        role: 'admin',
        roleLabel: 'Super Admin',
        phone: '0812-3456-7890',
        status: 'Aktif',
        lastLogin: 'Hari ini, 08:40 WIB'
    },
    {
        id: 'adm-02',
        name: 'Dimas Prakoso',
        email: 'florist@avelora.id',
        password: 'florist2026',
        role: 'petugas',
        roleLabel: 'Petugas / Florist',
        phone: '0813-9988-7766',
        status: 'Aktif',
        lastLogin: 'Hari ini, 08:15 WIB'
    },
    {
        id: 'adm-03',
        name: 'Dinda Putri',
        email: 'kasir@avelora.id',
        password: 'kasir2026',
        role: 'kasir',
        roleLabel: 'Kasir & Florist',
        phone: '0815-1122-3344',
        status: 'Aktif',
        lastLogin: 'Hari ini, 08:30 WIB'
    }
];
const INITIAL_STORE_SETTINGS = {
    storeName: 'AVELORA Florist & Gift Studio',
    tagline: 'Semua Bisa Dibuketkan • Bespoke Bouquet & Custom Gift Atelier',
    phone: '021-7194820',
    whatsapp: '6281234567890',
    instagram: '@avelora.florist',
    email: 'halo@avelora.id',
    address: 'Jl. Kemang Raya No. 48, Jakarta Selatan 12730',
    operatingHours: 'Setiap Hari • 08.00 – 20.00 WIB',
    qrisMerchant: 'AVELORA FLORIST & GIFT STUDIO',
    qrisNmid: 'ID1025489201442',
    sameDayCutoff: '15:00 WIB',
    minStockDefault: 12,
    autoNotifyLowStock: true
};
const ADMIN_CATEGORIES = [
    {
        id: 'flower-bouquet',
        name: 'Flower Bouquet',
        slug: 'flower-bouquet',
        image: '/images/bouquets/flower-bouquet.jpg',
        description: 'Rangkaian mawar semi Holland, tulip import, hydrangea, dan baby breath segar.'
    },
    {
        id: 'money-bouquet',
        name: 'Money Bouquet',
        slug: 'money-bouquet',
        image: '/images/bouquets/money-bouquet.jpg',
        description: 'Buket uang rapi dengan plastik pelindung premium & paduan bunga segar.'
    },
    {
        id: 'snack-bouquet',
        name: 'Snack Bouquet',
        slug: 'snack-bouquet',
        image: '/images/bouquets/snack-bouquet.jpg',
        description: 'Rangkaian camilan favorit, Pocky, biskuit, dan minuman ringan estetik.'
    },
    {
        id: 'chocolate-bouquet',
        name: 'Chocolate Bouquet',
        slug: 'chocolate-bouquet',
        image: '/images/bouquets/chocolate-bouquet.jpg',
        description: 'Buket cokelat premium Ferrero, SilverQueen, dan truffle berbalut Korean wrap.'
    },
    {
        id: 'doll-bouquet',
        name: 'Doll Bouquet',
        slug: 'doll-bouquet',
        image: '/images/bouquets/doll-bouquet.svg',
        description: 'Buket boneka plushie lucu lengkap dengan bunga kering & pita satin.'
    },
    {
        id: 'beauty-skincare-bouquet',
        name: 'Beauty & Skincare Bouquet',
        slug: 'beauty-skincare-bouquet',
        image: '/images/bouquets/beauty-bouquet.jpg',
        description: 'Buket gift kecantikan berisi skincare, lip serum, dan sheet mask pilihan.'
    },
    {
        id: 'graduation-bouquet',
        name: 'Graduation Bouquet',
        slug: 'graduation-bouquet',
        image: '/images/bouquets/graduation-bouquet.jpg',
        description: 'Buket wisuda spesial berisi boneka toga, bunga matahari & ucapan kelulusan.'
    },
    {
        id: 'birthday-bouquet',
        name: 'Birthday Bouquet',
        slug: 'birthday-bouquet',
        image: '/images/bouquets/birthday-bouquet.jpg',
        description: 'Buket ulang tahun warna cerah dengan balon mini & kartu ucapan personal.'
    },
    {
        id: 'anniversary-bouquet',
        name: 'Anniversary Bouquet',
        slug: 'anniversary-bouquet',
        image: '/images/bouquets/anniversary-bouquet.svg',
        description: 'Buket romantis mawar & peony lembut untuk momen hari jadi spesial.'
    },
    {
        id: 'custom-bouquet',
        name: 'Custom Bouquet',
        slug: 'custom-bouquet',
        image: '/images/bouquets/custom-bouquet.svg',
        description: 'Rangkai bebas sesuai keinginan: kopi artisan, sayuran segar, hingga Korean wrap.'
    }
];
const ADMIN_KOREAN_WRAPS = [
    {
        id: 'cream-linen',
        name: 'Cream Linen',
        colorHex: '#FFFFFF',
        fee: 15000,
        stock: 45,
        minStock: 15
    },
    {
        id: 'dusty-rose',
        name: 'Bubblegum Pink',
        colorHex: '#F43F5E',
        fee: 15000,
        stock: 38,
        minStock: 15
    },
    {
        id: 'sage-green',
        name: 'Sky Blue Pastel',
        colorHex: '#172554',
        fee: 18000,
        stock: 11,
        minStock: 15
    },
    {
        id: 'charcoal-noir',
        name: 'Midnight Navy',
        colorHex: '#0F172A',
        fee: 20000,
        stock: 26,
        minStock: 12
    },
    {
        id: 'blush-pearl',
        name: 'Coral Blush',
        colorHex: '#FB7185',
        fee: 18000,
        stock: 9,
        minStock: 12
    },
    {
        id: 'kraft-classic',
        name: 'Snow White Matte',
        colorHex: '#F8FAFC',
        fee: 12000,
        stock: 32,
        minStock: 15
    },
    {
        id: 'lilac-mist',
        name: 'Powder Blue Mist',
        colorHex: '#7DD3FC',
        fee: 18000,
        stock: 24,
        minStock: 12
    }
];
const ADMIN_PRODUCTS = [
    {
        id: 'prd-flower-signature',
        sku: 'AVL-FLW-01',
        name: 'Sky Pastel Pink Rose Bouquet',
        category: 'Flower Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 245000,
        stock: 18,
        minStock: 8,
        active: true,
        soldThisMonth: 64,
        createdAt: '2026-11-28',
        colorHex: '#F43F5E',
        image: '/images/bouquets/flower-bouquet.jpg',
        description: 'Buket siap kirim berisi 7 mawar pink pastel, baby breath, dan wrapping sky blue.'
    },
    {
        id: 'prd-money-signature',
        sku: 'AVL-MNY-01',
        name: 'Royal Sky Money Bouquet (10 Slot)',
        category: 'Money Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 185000,
        stock: 14,
        minStock: 6,
        active: true,
        soldThisMonth: 52,
        createdAt: '2026-11-26',
        colorHex: '#172554',
        image: '/images/bouquets/money-bouquet.jpg',
        description: 'Jasa rangkai money bouquet 10 slot plus mawar segar dan pita satin pink.'
    },
    {
        id: 'prd-snack-signature',
        sku: 'AVL-SNK-01',
        name: 'Sweet Joy Snack Party Bouquet',
        category: 'Snack Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 135000,
        stock: 22,
        minStock: 8,
        active: true,
        soldThisMonth: 88,
        createdAt: '2026-11-25',
        colorHex: '#FB7185',
        image: '/images/bouquets/snack-bouquet.jpg',
        description: 'Kombinasi snack favorit Pocky, Beng-Beng, KitKat & mini daisy artificial.'
    },
    {
        id: 'prd-choco-signature',
        sku: 'AVL-CHC-01',
        name: 'Ferrero & Pink Rose Luxury Bouquet',
        category: 'Chocolate Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 289000,
        stock: 9,
        minStock: 10,
        active: true,
        soldThisMonth: 41,
        createdAt: '2026-11-24',
        colorHex: '#F43F5E',
        image: '/images/bouquets/chocolate-bouquet.jpg',
        description: '10 pcs Ferrero Rocher berpadu mawar pink segar dalam balutan white-pink wrap.'
    },
    {
        id: 'prd-doll-signature',
        sku: 'AVL-DLL-01',
        name: 'Cuddle Bear & Baby Breath Bouquet',
        category: 'Doll Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 215000,
        stock: 16,
        minStock: 8,
        active: true,
        soldThisMonth: 59,
        createdAt: '2026-11-23',
        colorHex: '#7DD3FC',
        image: '/images/bouquets/doll-bouquet.svg',
        description: 'Boneka bear lembut tinggi 18cm dikelilingi baby breath pink dan kertas sky blue.'
    },
    {
        id: 'prd-beauty-signature',
        sku: 'AVL-BTY-01',
        name: 'Glow & Bloom Skincare Bouquet',
        category: 'Beauty & Skincare Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 310000,
        stock: 7,
        minStock: 8,
        active: true,
        soldThisMonth: 33,
        createdAt: '2026-11-22',
        colorHex: '#F43F5E',
        image: '/images/bouquets/beauty-bouquet.jpg',
        description: 'Set sheet mask, lip serum pastel & mawar putih untuk kado sahabat.'
    },
    {
        id: 'prd-grad-signature',
        sku: 'AVL-GRD-01',
        name: 'Scholar Sunflower & Bear Graduation',
        category: 'Graduation Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 198000,
        stock: 20,
        minStock: 10,
        active: true,
        soldThisMonth: 95,
        createdAt: '2026-11-21',
        colorHex: '#172554',
        image: '/images/bouquets/graduation-bouquet.jpg',
        description: 'Buket wisuda favorit dengan boneka toga, bunga matahari segar & kartu selamat.'
    },
    {
        id: 'prd-bday-signature',
        sku: 'AVL-BDY-01',
        name: 'Bubblegum Pop Birthday Bouquet',
        category: 'Birthday Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 235000,
        stock: 15,
        minStock: 8,
        active: true,
        soldThisMonth: 71,
        createdAt: '2026-11-20',
        colorHex: '#FB7185',
        image: '/images/bouquets/birthday-bouquet.jpg',
        description: 'Bunga hydrangea pastel, gerbera pink, topper Happy Birthday & mini balloon.'
    },
    {
        id: 'prd-anniv-signature',
        sku: 'AVL-ANV-01',
        name: 'Blush Peony Anniversary Atelier',
        category: 'Anniversary Bouquet',
        type: 'Buket Jadi',
        unit: 'per buket',
        price: 365000,
        stock: 6,
        minStock: 8,
        active: true,
        soldThisMonth: 29,
        createdAt: '2026-11-19',
        colorHex: '#F43F5E',
        image: '/images/bouquets/anniversary-bouquet.svg',
        description: 'Rangkaian peony pink blush dan mawar merah wangi untuk momen anniversary.'
    },
    {
        id: 'prd-rose-red',
        sku: 'AVL-BNG-01',
        name: 'Mawar Merah Semi Holland',
        category: 'Flower Bouquet',
        type: 'Komponen Custom',
        unit: 'per tangkai',
        price: 18000,
        stock: 42,
        minStock: 20,
        active: true,
        soldThisMonth: 184,
        createdAt: '2026-11-18',
        colorHex: '#FB7185',
        image: '/images/bouquets/flower-bouquet.jpg',
        description: 'Mawar segar semi Holland grade A untuk custom buket romantis.'
    },
    {
        id: 'prd-rose-pink',
        sku: 'AVL-BNG-05',
        name: 'Mawar Pink Pastel',
        category: 'Flower Bouquet',
        type: 'Komponen Custom',
        unit: 'per tangkai',
        price: 18000,
        stock: 36,
        minStock: 15,
        active: true,
        soldThisMonth: 145,
        createdAt: '2026-11-17',
        colorHex: '#F43F5E',
        image: '/images/bouquets/anniversary-bouquet.svg',
        description: 'Mawar pink lembut favorit untuk ulang tahun dan lamaran.'
    },
    {
        id: 'prd-tulip-peach',
        sku: 'AVL-BNG-02',
        name: 'Tulip Import Peach',
        category: 'Flower Bouquet',
        type: 'Komponen Custom',
        unit: 'per tangkai',
        price: 42000,
        stock: 7,
        minStock: 12,
        active: true,
        soldThisMonth: 96,
        createdAt: '2026-11-16',
        colorHex: '#FDA4AF',
        image: '/images/bouquets/flower-bouquet.jpg',
        description: 'Tulip import segar warna peach hangat.'
    },
    {
        id: 'prd-hydrangea-blue',
        sku: 'AVL-BNG-03',
        name: 'Hydrangea Pastel Blue',
        category: 'Birthday Bouquet',
        type: 'Komponen Custom',
        unit: 'per tangkai',
        price: 65000,
        stock: 5,
        minStock: 10,
        active: true,
        soldThisMonth: 58,
        createdAt: '2026-11-15',
        colorHex: '#172554',
        image: '/images/bouquets/birthday-bouquet.jpg',
        description: 'Hydrangea import bervolume penuh untuk buket lamaran & ulang tahun.'
    },
    {
        id: 'prd-sunflower',
        sku: 'AVL-BNG-04',
        name: 'Bunga Matahari Segar',
        category: 'Graduation Bouquet',
        type: 'Komponen Custom',
        unit: 'per tangkai',
        price: 25000,
        stock: 24,
        minStock: 15,
        active: true,
        soldThisMonth: 122,
        createdAt: '2026-11-14',
        colorHex: '#FACC15',
        image: '/images/bouquets/graduation-bouquet.jpg',
        description: 'Bunga matahari cerah pilihan utama momen wisuda.'
    },
    {
        id: 'prd-money-slot',
        sku: 'AVL-UNG-01',
        name: 'Slot Rangkai Uang Pelindung',
        category: 'Money Bouquet',
        type: 'Komponen Custom',
        unit: 'per slot',
        price: 5000,
        stock: 140,
        minStock: 50,
        active: true,
        soldThisMonth: 410,
        createdAt: '2026-11-13',
        colorHex: '#172554',
        image: '/images/bouquets/money-bouquet.jpg',
        description: 'Jasa rangkai & plastik pelindung uang asli (belum termasuk nominal).'
    },
    {
        id: 'prd-veggie-fresh',
        sku: 'AVL-CST-01',
        name: 'Paket Sayuran Segar (Brokoli, Wortel & Selada)',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per paket',
        price: 38000,
        stock: 6,
        minStock: 10,
        active: true,
        soldThisMonth: 44,
        createdAt: '2026-11-12',
        colorHex: '#34D399',
        image: '/images/bouquets/custom-bouquet.svg',
        description: 'Komposisi sayuran segar higienis siap dirangkai menjadi buket unik.'
    },
    {
        id: 'prd-kitchen-spice',
        sku: 'AVL-CST-02',
        name: 'Paket Mini Bumbu & Sayur Dapur',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per paket',
        price: 15000,
        stock: 28,
        minStock: 12,
        active: true,
        soldThisMonth: 75,
        createdAt: '2026-11-11',
        colorHex: '#FB7185',
        image: '/images/bouquets/custom-bouquet.svg',
        description: 'Isian cabai hias, bawang, dan sachet bumbu dapur praktis.'
    },
    {
        id: 'prd-coffee-drip',
        sku: 'AVL-CST-03',
        name: 'Paket Kopi Drip & Latte Sachet',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per slot',
        price: 18000,
        stock: 32,
        minStock: 15,
        active: true,
        soldThisMonth: 112,
        createdAt: '2026-11-10',
        colorHex: '#1E3A8A',
        image: '/images/bouquets/custom-bouquet.svg',
        description: 'Pilihan kopi drip single-origin & latte sachet aromatik.'
    },
    {
        id: 'prd-coffee-bean',
        sku: 'AVL-CST-04',
        name: 'Mini Pack Biji Kopi House Blend 100g',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per bungkus',
        price: 45000,
        stock: 8,
        minStock: 10,
        active: true,
        soldThisMonth: 39,
        createdAt: '2026-11-09',
        colorHex: '#1E3A8A',
        image: '/images/bouquets/custom-bouquet.svg',
        description: 'Kemasan mini biji kopi sangrai medium untuk kado pecinta kopi.'
    },
    {
        id: 'prd-wrap-cream',
        sku: 'AVL-WRP-01',
        name: 'Korean Wrap — Cream Linen',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per lembar set',
        price: 15000,
        stock: 45,
        minStock: 15,
        active: true,
        soldThisMonth: 162,
        createdAt: '2026-11-08',
        colorHex: '#FFFFFF',
        image: '/images/bouquets/custom-bouquet.svg',
        description: 'Korean cellophane matte warna putih bersih lembut.'
    },
    {
        id: 'prd-wrap-dusty',
        sku: 'AVL-WRP-02',
        name: 'Korean Wrap — Bubblegum Pink',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per lembar set',
        price: 15000,
        stock: 38,
        minStock: 15,
        active: true,
        soldThisMonth: 149,
        createdAt: '2026-11-07',
        colorHex: '#F43F5E',
        image: '/images/bouquets/flower-bouquet.jpg',
        description: 'Waterproof matte wrap pink cerah signature AVELORA.'
    },
    {
        id: 'prd-wrap-sage',
        sku: 'AVL-WRP-03',
        name: 'Korean Wrap — Sky Blue Pastel',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per lembar set',
        price: 18000,
        stock: 11,
        minStock: 15,
        active: true,
        soldThisMonth: 134,
        createdAt: '2026-11-06',
        colorHex: '#172554',
        image: '/images/bouquets/doll-bouquet.svg',
        description: 'Korean double-tone wrap nuansa sky blue cerah.'
    },
    {
        id: 'prd-wrap-charcoal',
        sku: 'AVL-WRP-04',
        name: 'Korean Wrap — Midnight Navy',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per lembar set',
        price: 20000,
        stock: 26,
        minStock: 12,
        active: true,
        soldThisMonth: 115,
        createdAt: '2026-11-05',
        colorHex: '#0F172A',
        image: '/images/bouquets/chocolate-bouquet.jpg',
        description: 'Velvet matte wrap navy gelap dengan list elegan.'
    },
    {
        id: 'prd-wrap-blush',
        sku: 'AVL-WRP-05',
        name: 'Korean Wrap — Coral Blush',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per lembar set',
        price: 18000,
        stock: 9,
        minStock: 12,
        active: true,
        soldThisMonth: 98,
        createdAt: '2026-11-04',
        colorHex: '#FB7185',
        image: '/images/bouquets/anniversary-bouquet.svg',
        description: 'Translucent frost wrap lembut warna coral blush.'
    },
    {
        id: 'prd-wrap-kraft',
        sku: 'AVL-WRP-06',
        name: 'Korean Wrap — Snow White Matte',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per lembar set',
        price: 12000,
        stock: 32,
        minStock: 15,
        active: true,
        soldThisMonth: 87,
        createdAt: '2026-11-03',
        colorHex: '#F8FAFC',
        image: '/images/bouquets/snack-bouquet.jpg',
        description: 'Textured paper bersih cocok untuk snack, kopi & bunga.'
    },
    {
        id: 'prd-wrap-lilac',
        sku: 'AVL-WRP-07',
        name: 'Korean Wrap — Powder Blue Mist',
        category: 'Custom Bouquet',
        type: 'Komponen Custom',
        unit: 'per lembar set',
        price: 18000,
        stock: 24,
        minStock: 12,
        active: true,
        soldThisMonth: 91,
        createdAt: '2026-11-02',
        colorHex: '#7DD3FC',
        image: '/images/bouquets/graduation-bouquet.jpg',
        description: 'Korean pastel matte warna powder blue favorit wisuda.'
    }
];
const INITIAL_STOCK_MOVEMENTS = [
    {
        id: 'stk-01',
        productId: 'prd-rose-red',
        productName: 'Mawar Merah Semi Holland',
        type: 'Masuk',
        qty: 20,
        stockIn: 20,
        stockOut: 0,
        previousStock: 22,
        nextStock: 42,
        note: 'Kulakan pagi supplier Lembang (Grade A)',
        actor: 'Dimas Prakoso',
        timestamp: '03 Des 2026 • 07:45 WIB'
    },
    {
        id: 'stk-02',
        productId: 'prd-hydrangea-blue',
        productName: 'Hydrangea Pastel Blue',
        type: 'Penjualan',
        qty: 3,
        stockIn: 0,
        stockOut: 3,
        previousStock: 8,
        nextStock: 5,
        note: 'Pengurangan otomatis order AVL-261204 (Pembayaran Berhasil)',
        actor: 'Sistem Kasir / Admin',
        timestamp: '02 Des 2026 • 17:40 WIB'
    },
    {
        id: 'stk-03',
        productId: 'prd-tulip-peach',
        productName: 'Tulip Import Peach',
        type: 'Rusak',
        qty: 2,
        stockIn: 0,
        stockOut: 2,
        previousStock: 9,
        nextStock: 7,
        note: 'Kelopak memar saat sortir chiller sore',
        actor: 'Rania Maharani',
        timestamp: '02 Des 2026 • 16:15 WIB'
    }
];
const ADMIN_DASHBOARD_METRICS = {
    totalProducts: ADMIN_PRODUCTS.length,
    totalOrders: 148,
    registeredCustomers: 94,
    totalRevenue: 24850000,
    newOrdersCount: 9,
    lowStockCount: 7
};
const SALES_SERIES_BY_PERIOD = {
    harian: [
        {
            label: '09:00',
            orders: 4,
            revenue: 720000
        },
        {
            label: '11:00',
            orders: 7,
            revenue: 1380000
        },
        {
            label: '13:00',
            orders: 6,
            revenue: 1120000
        },
        {
            label: '15:00',
            orders: 10,
            revenue: 2150000
        },
        {
            label: '17:00',
            orders: 8,
            revenue: 1640000
        },
        {
            label: '19:00',
            orders: 5,
            revenue: 940000
        }
    ],
    mingguan: [
        {
            label: 'Sen',
            orders: 16,
            revenue: 2890000
        },
        {
            label: 'Sel',
            orders: 21,
            revenue: 3920000
        },
        {
            label: 'Rab',
            orders: 18,
            revenue: 3410000
        },
        {
            label: 'Kam',
            orders: 25,
            revenue: 4680000
        },
        {
            label: 'Jum',
            orders: 31,
            revenue: 5840000
        },
        {
            label: 'Sab',
            orders: 39,
            revenue: 7420000
        },
        {
            label: 'Min',
            orders: 29,
            revenue: 5210000
        }
    ],
    bulanan: [
        {
            label: 'Mei',
            orders: 118,
            revenue: 19400000
        },
        {
            label: 'Jun',
            orders: 134,
            revenue: 22150000
        },
        {
            label: 'Jul',
            orders: 129,
            revenue: 21600000
        },
        {
            label: 'Agu',
            orders: 152,
            revenue: 26300000
        },
        {
            label: 'Sep',
            orders: 146,
            revenue: 24900000
        },
        {
            label: 'Okt',
            orders: 168,
            revenue: 28750000
        },
        {
            label: 'Nov',
            orders: 185,
            revenue: 31800000
        }
    ]
};
const ADMIN_RECENT_ORDERS = [
    {
        id: 'ord-01',
        orderCode: 'AVL-261201',
        receiptNo: 'TRX-20261203-001',
        createdAt: '03 Des 2026 • 08:45 WIB',
        customerId: 'cust-01',
        customerName: 'Nadia Salsabila',
        customerEmail: 'nadia@example.com',
        whatsapp: '0812-9876-5432',
        bouquetType: 'Flower & Money Bouquet',
        category: 'Money Bouquet',
        image: '/images/bouquets/money-bouquet.jpg',
        composition: '5x Mawar Merah, 10x Slot Uang, Korean Wrap Bubblegum Pink',
        items: [
            {
                productId: 'prd-rose-red',
                name: 'Mawar Merah Semi Holland',
                qty: 5,
                price: 18000,
                image: '/images/bouquets/flower-bouquet.jpg'
            },
            {
                productId: 'prd-money-slot',
                name: 'Slot Rangkai Uang Pelindung',
                qty: 10,
                price: 5000,
                image: '/images/bouquets/money-bouquet.jpg'
            },
            {
                productId: 'prd-wrap-dusty',
                name: 'Korean Wrap — Bubblegum Pink',
                qty: 1,
                price: 15000,
                image: '/images/bouquets/flower-bouquet.jpg'
            }
        ],
        koreanWrap: 'Bubblegum Pink',
        greetingCard: 'Happy Graduation! Bangga sekali dengan perjuanganmu.',
        address: 'Jl. Cipete Raya No. 19, Jakarta Selatan',
        courier: 'GoSend Instant',
        trackingCode: '',
        trackingUrl: '',
        courierLocation: 'Studio AVELORA Kemang (Menunggu Kurir)',
        shippingStatus: 'Menunggu Diproses',
        paymentMethod: 'QRIS',
        paymentStatus: 'Menunggu Verifikasi',
        paymentProofRef: 'QRIS-20261203-88412',
        paymentProofTime: '03 Des 2026 • 08:47 WIB',
        subtotal: 215000,
        discountAmount: 0,
        shippingFee: 30000,
        totalAmount: 245000,
        paidAmount: 245000,
        changeAmount: 0,
        stockDeducted: false,
        stockRestored: false,
        status: 'Menunggu Pembayaran',
        statusHistory: [
            {
                status: 'Menunggu Pembayaran',
                timestamp: '03 Des 2026 • 08:45 WIB',
                note: 'Pesanan dibuat via web & menunggu verifikasi QRIS.',
                actor: 'Sistem Order'
            }
        ]
    },
    {
        id: 'ord-02',
        orderCode: 'AVL-261202',
        receiptNo: 'TRX-20261203-002',
        createdAt: '03 Des 2026 • 08:12 WIB',
        customerId: 'cust-02',
        customerName: 'Raka Pratama',
        customerEmail: 'raka@example.com',
        whatsapp: '0813-4411-2209',
        bouquetType: 'Custom Buket Kopi Artisan',
        category: 'Custom Bouquet',
        image: '/images/bouquets/custom-bouquet.svg',
        composition: '4x Kopi Drip & Latte, 1x Biji Kopi 100g, 2x Tulip Peach',
        items: [
            {
                productId: 'prd-coffee-drip',
                name: 'Paket Kopi Drip & Latte Sachet',
                qty: 4,
                price: 18000,
                image: '/images/bouquets/custom-bouquet.svg'
            },
            {
                productId: 'prd-coffee-bean',
                name: 'Mini Pack Biji Kopi House Blend 100g',
                qty: 1,
                price: 45000,
                image: '/images/bouquets/custom-bouquet.svg'
            },
            {
                productId: 'prd-tulip-peach',
                name: 'Tulip Import Peach',
                qty: 2,
                price: 42000,
                image: '/images/bouquets/flower-bouquet.jpg'
            }
        ],
        koreanWrap: 'Midnight Navy',
        greetingCard: 'Semangat kerja & jangan lupa ngopi pagi ini!',
        address: 'SCBD Lot 14, Senopati, Jakarta Selatan',
        courier: 'GoSend Same-Day',
        trackingCode: 'GS-SD-992104',
        trackingUrl: 'https://gojek.com/tracking/GS-SD-992104',
        courierLocation: 'Meja Florist Studio AVELORA (Sedang Dirangkai)',
        shippingStatus: 'Sedang Diproses',
        paymentMethod: 'QRIS',
        paymentStatus: 'Lunas',
        paymentProofRef: 'QRIS-20261203-77219',
        paymentProofTime: '03 Des 2026 • 08:14 WIB',
        subtotal: 201000,
        discountAmount: 20000,
        shippingFee: 18000,
        totalAmount: 199000,
        paidAmount: 199000,
        changeAmount: 0,
        stockDeducted: true,
        stockRestored: false,
        status: 'Sedang Diproses',
        statusHistory: [
            {
                status: 'Menunggu Pembayaran',
                timestamp: '03 Des 2026 • 08:12 WIB',
                note: 'Pesanan masuk.',
                actor: 'Sistem Order'
            },
            {
                status: 'Pembayaran Berhasil',
                timestamp: '03 Des 2026 • 08:14 WIB',
                note: 'QRIS terverifikasi otomatis.',
                actor: 'Dinda Putri'
            },
            {
                status: 'Pesanan Dikonfirmasi',
                timestamp: '03 Des 2026 • 08:15 WIB',
                note: 'Masuk antrean studio.',
                actor: 'Rania Maharani'
            },
            {
                status: 'Sedang Diproses',
                timestamp: '03 Des 2026 • 08:20 WIB',
                note: 'Florist mulai menyusun tangkai kopi & tulip.',
                actor: 'Dimas Prakoso'
            }
        ]
    },
    {
        id: 'ord-03',
        orderCode: 'AVL-261203',
        receiptNo: 'TRX-20261203-003',
        createdAt: '03 Des 2026 • 07:50 WIB',
        customerId: 'cust-03',
        customerName: 'Clara Wijaya',
        customerEmail: 'clara@example.com',
        whatsapp: '0813-7766-5522',
        bouquetType: 'Custom Buket Sayuran Segar',
        category: 'Custom Bouquet',
        image: '/images/bouquets/custom-bouquet.svg',
        composition: '3x Paket Sayuran Segar, 2x Bunga Matahari, 2x Bumbu Dapur',
        items: [
            {
                productId: 'prd-veggie-fresh',
                name: 'Paket Sayuran Segar (Brokoli, Wortel & Selada)',
                qty: 3,
                price: 38000,
                image: '/images/bouquets/custom-bouquet.svg'
            },
            {
                productId: 'prd-sunflower',
                name: 'Bunga Matahari Segar',
                qty: 2,
                price: 25000,
                image: '/images/bouquets/graduation-bouquet.jpg'
            },
            {
                productId: 'prd-kitchen-spice',
                name: 'Paket Mini Bumbu & Sayur Dapur',
                qty: 2,
                price: 15000,
                image: '/images/bouquets/custom-bouquet.svg'
            }
        ],
        koreanWrap: 'Snow White Matte',
        greetingCard: 'Selamat pindah rumah baru! Sehat & bahagia selalu.',
        address: 'Jl. Dharmawangsa VIII No. 8, Jakarta Selatan',
        courier: 'GoSend Instant',
        trackingCode: 'GS-IN-448120',
        trackingUrl: 'https://gojek.com/tracking/GS-IN-448120',
        courierLocation: 'Area Packing Studio Kemang — Siap Pick-Up Driver',
        shippingStatus: 'Siap Dikirim',
        paymentMethod: 'Transfer BCA',
        paymentStatus: 'Lunas',
        paymentProofRef: 'BCA-TRF-991042',
        paymentProofTime: '03 Des 2026 • 07:54 WIB',
        subtotal: 194000,
        discountAmount: 0,
        shippingFee: 24000,
        totalAmount: 218000,
        paidAmount: 218000,
        changeAmount: 0,
        stockDeducted: true,
        stockRestored: false,
        status: 'Siap Dikirim',
        statusHistory: [
            {
                status: 'Menunggu Pembayaran',
                timestamp: '03 Des 2026 • 07:50 WIB',
                note: 'Pesanan masuk.',
                actor: 'Sistem'
            },
            {
                status: 'Pembayaran Berhasil',
                timestamp: '03 Des 2026 • 07:54 WIB',
                note: 'Bukti transfer BCA diverifikasi.',
                actor: 'Rania Maharani'
            },
            {
                status: 'Pesanan Dikonfirmasi',
                timestamp: '03 Des 2026 • 07:56 WIB',
                note: 'Dikonfirmasi untuk pengiriman pagi.',
                actor: 'Rania Maharani'
            },
            {
                status: 'Sedang Diproses',
                timestamp: '03 Des 2026 • 08:05 WIB',
                note: 'Perangkaian selesai oleh tim florist.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Sedang Dikemas',
                timestamp: '03 Des 2026 • 08:22 WIB',
                note: 'Diberi box pelindung dan kartu ucapan.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Siap Dikirim',
                timestamp: '03 Des 2026 • 08:30 WIB',
                note: 'Menunggu driver GoSend Instant.',
                actor: 'Dimas Prakoso'
            }
        ]
    },
    {
        id: 'ord-04',
        orderCode: 'AVL-261204',
        receiptNo: 'TRX-20261202-004',
        createdAt: '02 Des 2026 • 17:30 WIB',
        customerId: 'cust-04',
        customerName: 'Alya Kusuma',
        customerEmail: 'alya@example.com',
        whatsapp: '0811-2233-8899',
        bouquetType: 'Birthday & Import Floral Bouquet',
        category: 'Birthday Bouquet',
        image: '/images/bouquets/birthday-bouquet.jpg',
        composition: '3x Hydrangea Pastel Blue, 4x Tulip Peach, Korean Wrap Sky Blue',
        items: [
            {
                productId: 'prd-hydrangea-blue',
                name: 'Hydrangea Pastel Blue',
                qty: 3,
                price: 65000,
                image: '/images/bouquets/birthday-bouquet.jpg'
            },
            {
                productId: 'prd-tulip-peach',
                name: 'Tulip Import Peach',
                qty: 4,
                price: 42000,
                image: '/images/bouquets/flower-bouquet.jpg'
            }
        ],
        koreanWrap: 'Sky Blue Pastel',
        greetingCard: 'Bismillah lancar menuju hari lamaran kita.',
        address: 'Jl. Pondok Indah Metro No. 22, Jakarta Selatan',
        courier: 'GoCar / GoSend Car',
        trackingCode: 'GC-261202-1182',
        trackingUrl: 'https://gojek.com/tracking/GC-261202-1182',
        courierLocation: 'Simpang Antasari — Menuju Pondok Indah',
        shippingStatus: 'Dalam Pengiriman',
        paymentMethod: 'QRIS',
        paymentStatus: 'Lunas',
        paymentProofRef: 'QRIS-20261202-55310',
        paymentProofTime: '02 Des 2026 • 17:33 WIB',
        subtotal: 393000,
        discountAmount: 0,
        shippingFee: 35000,
        totalAmount: 428000,
        paidAmount: 428000,
        changeAmount: 0,
        stockDeducted: true,
        stockRestored: false,
        status: 'Dalam Pengiriman',
        statusHistory: [
            {
                status: 'Menunggu Pembayaran',
                timestamp: '02 Des 2026 • 17:30 WIB',
                note: 'Pesanan masuk.',
                actor: 'Sistem'
            },
            {
                status: 'Pembayaran Berhasil',
                timestamp: '02 Des 2026 • 17:33 WIB',
                note: 'QRIS lunas.',
                actor: 'Dinda Putri'
            },
            {
                status: 'Pesanan Dikonfirmasi',
                timestamp: '02 Des 2026 • 17:34 WIB',
                note: 'Prioritas GoCar.',
                actor: 'Rania Maharani'
            },
            {
                status: 'Sedang Diproses',
                timestamp: '02 Des 2026 • 17:40 WIB',
                note: 'Dirangkai florist.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Sedang Dikemas',
                timestamp: '02 Des 2026 • 18:00 WIB',
                note: 'Dikemas rapi.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Siap Dikirim',
                timestamp: '02 Des 2026 • 18:08 WIB',
                note: 'Serah terima kurir GoCar.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Dalam Pengiriman',
                timestamp: '02 Des 2026 • 18:15 WIB',
                note: 'Driver dalam perjalanan ke Pondok Indah.',
                actor: 'Rania Maharani'
            }
        ]
    },
    {
        id: 'ord-05',
        orderCode: 'AVL-261205',
        receiptNo: 'TRX-20261202-005',
        createdAt: '02 Des 2026 • 15:10 WIB',
        customerId: 'cust-05',
        customerName: 'Bimo Santoso',
        customerEmail: 'bimo@example.com',
        whatsapp: '0856-7788-1122',
        bouquetType: 'Royal Money & Rose Bouquet',
        category: 'Money Bouquet',
        image: '/images/bouquets/money-bouquet.jpg',
        composition: '15x Slot Rangkai Uang, 3x Mawar Pink Pastel',
        items: [
            {
                productId: 'prd-money-slot',
                name: 'Slot Rangkai Uang Pelindung',
                qty: 15,
                price: 5000,
                image: '/images/bouquets/money-bouquet.jpg'
            },
            {
                productId: 'prd-rose-pink',
                name: 'Mawar Pink Pastel',
                qty: 3,
                price: 18000,
                image: '/images/bouquets/anniversary-bouquet.svg'
            }
        ],
        koreanWrap: 'Sky Blue Pastel',
        greetingCard: 'Selamat ulang tahun Mama tercinta!',
        address: 'Jl. Kemang Timur No. 54, Jakarta Selatan',
        courier: 'GoSend Instant',
        trackingCode: '',
        trackingUrl: '',
        courierLocation: 'Menunggu Verifikasi Pembayaran',
        shippingStatus: 'Belum Dijadwalkan',
        paymentMethod: 'Transfer Mandiri',
        paymentStatus: 'Menunggu Verifikasi',
        paymentProofRef: 'MDR-TRF-20261202-019',
        paymentProofTime: '02 Des 2026 • 15:25 WIB',
        subtotal: 147000,
        discountAmount: 0,
        shippingFee: 15000,
        totalAmount: 162000,
        paidAmount: 0,
        changeAmount: 0,
        stockDeducted: false,
        stockRestored: false,
        status: 'Pembayaran Berhasil',
        statusHistory: [
            {
                status: 'Menunggu Pembayaran',
                timestamp: '02 Des 2026 • 15:10 WIB',
                note: 'Pesanan masuk.',
                actor: 'Sistem'
            },
            {
                status: 'Pembayaran Berhasil',
                timestamp: '02 Des 2026 • 15:26 WIB',
                note: 'Pembayaran diterima, siap dikonfirmasi studio.',
                actor: 'Dinda Putri'
            }
        ]
    },
    {
        id: 'ord-06',
        orderCode: 'AVL-261206',
        receiptNo: 'TRX-20261202-006',
        createdAt: '02 Des 2026 • 11:20 WIB',
        customerId: 'cust-06',
        customerName: 'Tania Larasati',
        customerEmail: 'pelanggan@avelora.id',
        whatsapp: '0812-6655-4433',
        bouquetType: 'Scholar Sunflower & Bear Graduation',
        category: 'Graduation Bouquet',
        image: '/images/bouquets/graduation-bouquet.jpg',
        composition: '1x Scholar Sunflower & Bear Graduation, 2x Mawar Pink Pastel',
        items: [
            {
                productId: 'prd-grad-signature',
                name: 'Scholar Sunflower & Bear Graduation',
                qty: 1,
                price: 198000,
                image: '/images/bouquets/graduation-bouquet.jpg'
            }
        ],
        koreanWrap: 'Powder Blue Mist',
        greetingCard: 'Happy Graduation S.Kom! Sukses terus ke depannya.',
        address: 'Jl. Margonda Raya No. 102, Depok',
        courier: 'GoSend Same-Day',
        trackingCode: 'GS-SD-884012',
        trackingUrl: 'https://gojek.com/tracking/GS-SD-884012',
        courierLocation: 'Diterima langsung oleh Tania di Jl. Margonda Raya No. 102',
        shippingStatus: 'Terkirim',
        paymentMethod: 'QRIS',
        paymentStatus: 'Lunas',
        paymentProofRef: 'QRIS-20261202-33109',
        paymentProofTime: '02 Des 2026 • 11:22 WIB',
        subtotal: 198000,
        discountAmount: 25000,
        shippingFee: 14000,
        totalAmount: 187000,
        paidAmount: 187000,
        changeAmount: 0,
        stockDeducted: true,
        stockRestored: false,
        reviewed: false,
        status: 'Pesanan Selesai',
        statusHistory: [
            {
                status: 'Menunggu Pembayaran',
                timestamp: '02 Des 2026 • 11:20 WIB',
                note: 'Pesanan dibuat.',
                actor: 'Sistem'
            },
            {
                status: 'Pembayaran Berhasil',
                timestamp: '02 Des 2026 • 11:22 WIB',
                note: 'QRIS terverifikasi.',
                actor: 'Dinda Putri'
            },
            {
                status: 'Pesanan Dikonfirmasi',
                timestamp: '02 Des 2026 • 11:24 WIB',
                note: 'Diterima studio.',
                actor: 'Rania Maharani'
            },
            {
                status: 'Sedang Diproses',
                timestamp: '02 Des 2026 • 11:30 WIB',
                note: 'Proses perangkaian buket wisuda.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Sedang Dikemas',
                timestamp: '02 Des 2026 • 12:05 WIB',
                note: 'Packing tas mika bening.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Siap Dikirim',
                timestamp: '02 Des 2026 • 12:15 WIB',
                note: 'Pick-up GoSend Same-Day.',
                actor: 'Dimas Prakoso'
            },
            {
                status: 'Dalam Pengiriman',
                timestamp: '02 Des 2026 • 12:25 WIB',
                note: 'Kurir menuju Margonda Depok.',
                actor: 'Rania Maharani'
            },
            {
                status: 'Telah Sampai',
                timestamp: '02 Des 2026 • 14:10 WIB',
                note: 'Paket tiba di alamat tujuan.',
                actor: 'Rania Maharani'
            },
            {
                status: 'Pesanan Selesai',
                timestamp: '02 Des 2026 • 14:15 WIB',
                note: 'Dikonfirmasi diterima dalam kondisi baik.',
                actor: 'Tania Larasati'
            }
        ]
    }
];
const INITIAL_RETURNS = [
    {
        id: 'ret-01',
        returnCode: 'RET-261201',
        orderId: 'ord-04',
        orderCode: 'AVL-261204',
        customerName: 'Alya Kusuma',
        whatsapp: '0811-2233-8899',
        productName: 'Birthday & Import Floral Bouquet',
        reason: 'Kemasan rusak saat pengiriman',
        chronology: 'Kertas wrap bagian sudut kanan tertekuk cukup dalam ketika diterima dari driver mobil.',
        photoDataUrl: '/images/bouquets/birthday-bouquet.jpg',
        status: 'Menunggu Review',
        resolutionType: 'Kirim Ulang Wrap / Pengganti',
        decisionNote: '',
        createdAt: '03 Des 2026 • 09:05 WIB',
        updatedAt: '03 Des 2026 • 09:05 WIB'
    }
];
const INITIAL_CUSTOMERS = [
    {
        id: 'cust-01',
        name: 'Nadia Salsabila',
        whatsapp: '0812-9876-5432',
        email: 'nadia@example.com',
        address: 'Jl. Cipete Raya No. 19, Jakarta Selatan',
        totalOrders: 5,
        totalSpent: 1240000,
        lastOrder: '03 Des 2026',
        favoriteBouquet: 'Money & Rose Bouquet'
    },
    {
        id: 'cust-02',
        name: 'Raka Pratama',
        whatsapp: '0813-4411-2209',
        email: 'raka@example.com',
        address: 'SCBD Lot 14, Senopati, Jakarta Selatan',
        totalOrders: 3,
        totalSpent: 645000,
        lastOrder: '03 Des 2026',
        favoriteBouquet: 'Buket Kopi Artisan'
    },
    {
        id: 'cust-03',
        name: 'Clara Wijaya',
        whatsapp: '0813-7766-5522',
        email: 'clara@example.com',
        address: 'Jl. Dharmawangsa VIII No. 8, Jakarta Selatan',
        totalOrders: 4,
        totalSpent: 890000,
        lastOrder: '03 Des 2026',
        favoriteBouquet: 'Buket Sayuran Segar'
    },
    {
        id: 'cust-04',
        name: 'Alya Kusuma',
        whatsapp: '0811-2233-8899',
        email: 'alya@example.com',
        address: 'Jl. Pondok Indah Metro No. 22, Jakarta Selatan',
        totalOrders: 7,
        totalSpent: 2560000,
        lastOrder: '02 Des 2026',
        favoriteBouquet: 'Hydrangea & Tulip Import'
    },
    {
        id: 'cust-05',
        name: 'Bimo Santoso',
        whatsapp: '0856-7788-1122',
        email: 'bimo@example.com',
        address: 'Jl. Kemang Timur No. 54, Jakarta Selatan',
        totalOrders: 2,
        totalSpent: 342000,
        lastOrder: '02 Des 2026',
        favoriteBouquet: 'Custom Buket Uang'
    },
    {
        id: 'cust-06',
        name: 'Tania Larasati',
        whatsapp: '0812-6655-4433',
        email: 'pelanggan@avelora.id',
        address: 'Jl. Margonda Raya No. 102, Depok',
        totalOrders: 6,
        totalSpent: 1415000,
        lastOrder: '02 Des 2026',
        favoriteBouquet: 'Scholar Graduation Bouquet'
    }
];
const INITIAL_VOUCHERS = [
    {
        id: 'vch-01',
        code: 'AVELORA15',
        title: 'Diskon Soft Opening Studio 15%',
        discountType: 'Persentase',
        discountValue: 15,
        minOrder: 150000,
        quota: 100,
        usedCount: 37,
        validUntil: '31 Des 2026',
        active: true
    },
    {
        id: 'vch-02',
        code: 'KIRIMHEMAT20',
        title: 'Potongan Ongkir GoSend Rp 20.000',
        discountType: 'Nominal',
        discountValue: 20000,
        minOrder: 200000,
        quota: 50,
        usedCount: 28,
        validUntil: '20 Des 2026',
        active: true
    },
    {
        id: 'vch-03',
        code: 'WISUDA25',
        title: 'Promo Musim Wisuda',
        discountType: 'Nominal',
        discountValue: 25000,
        minOrder: 180000,
        quota: 40,
        usedCount: 14,
        validUntil: '15 Des 2026',
        active: false
    }
];
const INITIAL_REVIEWS = [
    {
        id: 'rev-01',
        orderId: 'ord-06',
        orderCode: 'AVL-261206',
        customerName: 'Tania Larasati',
        productName: 'Scholar Sunflower & Bear Graduation',
        rating: 5,
        comment: 'Rangkaiannya rapi banget, pita pink & sky blue wrap-nya manis, GoSend tepat waktu!',
        photoDataUrl: '/images/bouquets/graduation-bouquet.jpg',
        createdAt: '02 Des 2026',
        status: 'Ditampilkan',
        reply: 'Terima kasih Kak Tania! Selamat atas kelulusannya ya.'
    },
    {
        id: 'rev-02',
        orderId: 'ord-03',
        orderCode: 'AVL-261203',
        customerName: 'Clara Wijaya',
        productName: 'Custom Buket Sayuran Segar',
        rating: 5,
        comment: 'Lucu banget dibikinin buket sayuran & bumbu dapur pakai wrap bersih, penerima happy!',
        photoDataUrl: '/images/bouquets/custom-bouquet.svg',
        createdAt: '01 Des 2026',
        status: 'Ditampilkan',
        reply: ''
    }
];
const INITIAL_BANNERS = [
    {
        id: 'bnr-01',
        title: 'Semua Bisa Dibuketkan — Custom Studio',
        subtitle: 'Rangkai bunga segar, uang, snack, boneka, skincare hingga kopi favoritmu.',
        badge: 'Hero Utama',
        accentColor: '#172554',
        active: true
    },
    {
        id: 'bnr-02',
        title: 'Koleksi Wisuda & Anniversary Sky-Pink',
        subtitle: 'Same-Day Delivery area Jakarta Selatan & Kemang sebelum 15:00 WIB.',
        badge: 'Promo Musim',
        accentColor: '#F43F5E',
        active: true
    },
    {
        id: 'bnr-03',
        title: 'Gratis Kartu Ucapan Personal & Pita Satin',
        subtitle: 'Setiap pembelian custom maupun buket jadi sudah termasuk kartu ucapan.',
        badge: 'Info Studio',
        accentColor: '#F43F5E',
        active: false
    }
];
const INITIAL_FAVORITES = [
    'prd-flower-signature',
    'prd-grad-signature',
    'prd-money-signature',
    'prd-doll-signature'
];
const ADMIN_NOTIFICATIONS = [
    {
        id: 'notif-01',
        type: 'order',
        title: 'Pesanan Baru AVL-261201',
        detail: 'Nadia Salsabila menunggu verifikasi QRIS (Rp 245.000)',
        time: '5 menit lalu',
        targetPath: '/admin/payments'
    },
    {
        id: 'notif-02',
        type: 'stock',
        title: 'Stok Hydrangea Menipis (5 tangkai)',
        detail: 'Di bawah batas minimum 10 tangkai — segera jadwalkan restok.',
        time: '24 menit lalu',
        targetPath: '/admin/inventory'
    },
    {
        id: 'notif-03',
        type: 'return',
        title: 'Komplain Baru RET-261201',
        detail: 'Alya Kusuma mengirim bukti foto kerusakan wrap pengiriman.',
        time: '40 menit lalu',
        targetPath: '/admin/returns'
    }
];
const ADMIN_ACTIVITY_LOGS = [
    {
        id: 'log-01',
        actor: 'Rania Maharani',
        role: 'Super Admin',
        action: 'Memverifikasi pembayaran QRIS pesanan AVL-261202 (Raka Pratama)',
        time: '08:14 WIB'
    },
    {
        id: 'log-02',
        actor: 'Dimas Prakoso',
        role: 'Petugas / Florist',
        action: 'Memperbarui status AVL-261203 menjadi Siap Dikirim (GoSend Instant)',
        time: '08:02 WIB'
    },
    {
        id: 'log-03',
        actor: 'Dimas Prakoso',
        role: 'Petugas / Florist',
        action: 'Mencatat stok masuk +20 tangkai Mawar Merah Semi Holland',
        time: '07:45 WIB'
    }
];
var _c, _c1;
__turbopack_context__.k.register(_c, "ACTIVE_ORDER_STEPS$ORDER_STATUS_FLOW.filter");
__turbopack_context__.k.register(_c1, "ACTIVE_ORDER_STEPS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/admin/routes/adminRoutes.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ADMIN_MENU_GROUPS",
    ()=>ADMIN_MENU_GROUPS,
    "ADMIN_ROLES",
    ()=>ADMIN_ROLES,
    "ADMIN_SESSION_KEY",
    ()=>ADMIN_SESSION_KEY,
    "ALL_ADMIN_MENU_ITEMS",
    ()=>ALL_ADMIN_MENU_ITEMS,
    "CUSTOMER_SESSION_KEY",
    ()=>CUSTOMER_SESSION_KEY,
    "getAdminRouteMeta",
    ()=>getAdminRouteMeta,
    "isAdminPanelRole",
    ()=>isAdminPanelRole,
    "isKasirPanelRole",
    ()=>isKasirPanelRole,
    "isStaffRole",
    ()=>isStaffRole,
    "navigateAdmin",
    ()=>navigateAdmin,
    "navigateKasir",
    ()=>navigateKasir,
    "navigateToCustomerStudio",
    ()=>navigateToCustomerStudio,
    "parseAdminLocation",
    ()=>parseAdminLocation
]);
const ADMIN_SESSION_KEY = 'avelora_admin_session_v1';
const CUSTOMER_SESSION_KEY = 'avelora_session_v1';
const ADMIN_ROLES = {
    ADMIN: 'admin',
    PETUGAS: 'petugas',
    KASIR: 'kasir'
};
const ADMIN_MENU_GROUPS = [
    {
        groupLabel: 'Utama',
        items: [
            {
                id: 'dashboard',
                path: '/admin/dashboard',
                label: 'Dashboard',
                subtitle: 'Ringkasan aktivitas & statistik studio',
                icon: 'LayoutDashboard',
                allowedRoles: [
                    'admin',
                    'petugas'
                ]
            }
        ]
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
                allowedRoles: [
                    'admin',
                    'petugas'
                ]
            },
            {
                id: 'categories',
                path: '/admin/categories',
                label: 'Kategori Buket',
                subtitle: 'Kelompok produk & komponen custom',
                icon: 'Tags',
                allowedRoles: [
                    'admin',
                    'petugas'
                ]
            },
            {
                id: 'inventory',
                path: '/admin/inventory',
                label: 'Stok & Inventaris',
                subtitle: 'Pantau stok masuk, keluar & peringatan',
                icon: 'Boxes',
                allowedRoles: [
                    'admin',
                    'petugas'
                ],
                badgeKey: 'lowStock'
            }
        ]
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
                allowedRoles: [
                    'admin',
                    'petugas'
                ],
                badgeKey: 'newOrders'
            },
            {
                id: 'payments',
                path: '/admin/payments',
                label: 'Pembayaran (QRIS / TF)',
                subtitle: 'Verifikasi bukti bayar pelanggan',
                icon: 'CreditCard',
                allowedRoles: [
                    'admin'
                ]
            },
            {
                id: 'shipping',
                path: '/admin/shipping',
                label: 'Pengiriman (GoSend)',
                subtitle: 'Kurir GoSend, resi & tracking tujuan',
                icon: 'Truck',
                allowedRoles: [
                    'admin',
                    'petugas'
                ]
            },
            {
                id: 'returns',
                path: '/admin/returns',
                label: 'Komplain & Retur',
                subtitle: 'Bukti foto kerusakan, pengembalian & refund',
                icon: 'RotateCcw',
                allowedRoles: [
                    'admin'
                ],
                badgeKey: 'pendingReturns'
            }
        ]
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
                allowedRoles: [
                    'admin'
                ]
            },
            {
                id: 'promotions',
                path: '/admin/promotions',
                label: 'Promosi, Ulasan & Banner',
                subtitle: 'Voucher diskon, rating, favorit & galeri',
                icon: 'Sparkles',
                allowedRoles: [
                    'admin'
                ]
            }
        ]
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
                allowedRoles: [
                    'admin'
                ]
            },
            {
                id: 'settings',
                path: '/admin/settings',
                label: 'Admin & Pengaturan Toko',
                subtitle: 'Akun admin, hak akses, log & profil toko',
                icon: 'Settings',
                allowedRoles: [
                    'admin'
                ]
            }
        ]
    }
];
const ALL_ADMIN_MENU_ITEMS = ADMIN_MENU_GROUPS.flatMap(_c = (group)=>group.items);
_c1 = ALL_ADMIN_MENU_ITEMS;
function getAdminRouteMeta(path) {
    return ALL_ADMIN_MENU_ITEMS.find((item)=>item.path === path) || null;
}
const STAFF_KASIR_SUBROUTES = [
    '/kasir/login',
    '/kasir/pos',
    '/kasir/dashboard',
    '/kasir/payments',
    '/kasir/history',
    '/kasir/orders'
];
function parseAdminLocation() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const hash = window.location.hash || '';
    const pathname = window.location.pathname || '/';
    let rawPath = '';
    if (hash.startsWith('#/admin') || hash.startsWith('#/kasir/')) {
        rawPath = hash.slice(1);
    } else if (pathname.startsWith('/admin') || pathname.startsWith('/kasir/')) {
        rawPath = pathname;
    }
    if (!rawPath) {
        return {
            isAdminRoute: false,
            isKasirRoute: false,
            adminPath: ''
        };
    }
    const normalized = rawPath.replace(/\/+$/, '') || '/admin';
    if (normalized === '/admin') {
        return {
            isAdminRoute: true,
            isKasirRoute: false,
            adminPath: '/admin/dashboard'
        };
    }
    const isStaffKasir = STAFF_KASIR_SUBROUTES.some((route)=>normalized === route || normalized.startsWith(`${route}/`));
    if (isStaffKasir) {
        const mapped = normalized === '/kasir/dashboard' ? '/kasir/pos' : normalized;
        return {
            isAdminRoute: false,
            isKasirRoute: true,
            adminPath: mapped
        };
    }
    if (normalized.startsWith('/admin')) {
        return {
            isAdminRoute: true,
            isKasirRoute: false,
            adminPath: normalized
        };
    }
    return {
        isAdminRoute: false,
        isKasirRoute: false,
        adminPath: ''
    };
}
function navigateAdmin(path) {
    const target = path.startsWith('/admin') || path.startsWith('/kasir') ? path : `/admin/${path.replace(/^\/+/, '')}`;
    const targetHash = `#${target}`;
    if (window.location.pathname.startsWith('/admin') || window.location.pathname.startsWith('/kasir')) {
        window.history.replaceState(null, '', `/${targetHash}`);
    }
    if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
    }
    window.dispatchEvent(new Event('avelora-route-change'));
    window.scrollTo({
        top: 0,
        behavior: 'auto'
    });
}
function navigateKasir(path) {
    const target = path.startsWith('/kasir') ? path : `/kasir/${path.replace(/^\/+/, '')}`;
    navigateAdmin(target);
}
function navigateToCustomerStudio(targetHash = '#/studio') {
    const cleanHash = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
    if (window.location.pathname.startsWith('/admin') || window.location.pathname.startsWith('/kasir')) {
        window.history.replaceState(null, '', `/${cleanHash}`);
    }
    if (window.location.hash !== cleanHash) {
        window.location.hash = cleanHash;
    }
    window.dispatchEvent(new Event('avelora-route-change'));
    window.scrollTo({
        top: 0,
        behavior: 'auto'
    });
}
function isStaffRole(role) {
    return role === ADMIN_ROLES.ADMIN || role === ADMIN_ROLES.PETUGAS || role === ADMIN_ROLES.KASIR;
}
function isAdminPanelRole(role) {
    return role === ADMIN_ROLES.ADMIN || role === ADMIN_ROLES.PETUGAS;
}
function isKasirPanelRole(role) {
    return role === ADMIN_ROLES.KASIR || role === ADMIN_ROLES.ADMIN;
}
var _c, _c1;
__turbopack_context__.k.register(_c, "ALL_ADMIN_MENU_ITEMS$ADMIN_MENU_GROUPS.flatMap");
__turbopack_context__.k.register(_c1, "ALL_ADMIN_MENU_ITEMS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=components_admin_1xxlovd5u4752._.js.map