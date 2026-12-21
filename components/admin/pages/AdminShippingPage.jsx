'use client';

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  Zap,
  Package,
  Car,
  Store,
  Hourglass,
  CheckCircle2,
  MapPin,
  Bike,
  Radio,
  X,
  Check,
  SearchX,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react";

const STEPS = ["Cari Driver", "Ke Studio", "Diambil", "Di Jalan", "Tiba"];
const FILTERS = [
  "Semua",
  "GoSend Instant",
  "GoSend Same-Day",
  "GoCar / GoSend Car",
  "Ambil di Studio",
];

const DRIVER_POOL = [
  { name: "Andi Setiawan", plate: "H 2941 AB", rating: "4.9 ★" },
  { name: "Rizal Mahendra", plate: "H 5510 ZK", rating: "4.8 ★" },
  { name: "Fajar Nugroho", plate: "H 8821 LP", rating: "4.9 ★" },
  { name: "Budi Santoso", plate: "H 4512 KL", rating: "4.9 ★" },
  { name: "Agus Pratama", plate: "H 1892 XY", rating: "4.7 ★" },
];

const INITIAL_ORDERS = [
  {
    id: "AVL-261201",
    courier: "GoSend Instant",
    product: "Flower & Money Bouquet",
    createdAt: "08:30",
    type: "Reguler",
    pickup: "Studio AVELORA — Jl. Pandanaran, Semarang",
    receiver: "NADIA SALSABILA",
    address: "Jl. Cipete Raya No. 19, Jakarta Selatan",
    step: 1,
    driver: null,
    estimate: "Siap Panggil Driver",
    resi: "GSD-901244",
    autoRun: false,
  },
  {
    id: "AVL-261202",
    courier: "GoSend Same-Day",
    product: "Custom Buket Kopi Artisan",
    createdAt: "08:45",
    type: "Reguler",
    pickup: "Studio AVELORA — Jl. Pandanaran, Semarang",
    receiver: "RAKA PRATAMA",
    address: "SCBD Lot 14, Senopati, Jakarta Selatan",
    step: 2,
    driver: { name: "Rizal Mahendra", plate: "H 5510 ZK", rating: "4.8 ★" },
    estimate: "Driver menuju studio • 6 mnt",
    resi: "GSD-901245",
    autoRun: true,
  },
  {
    id: "AVL-261203",
    courier: "GoSend Instant",
    product: "Money Bouquet Deluxe",
    createdAt: "09:05",
    type: "Express",
    pickup: "Studio AVELORA — Jl. Pandanaran, Semarang",
    receiver: "CLARA WIJAYA",
    address: "Jl. Simpang Lima No. 8, Semarang",
    step: 3,
    driver: { name: "Budi Santoso", plate: "H 4512 KL", rating: "4.9 ★" },
    estimate: "Paket diambil driver",
    resi: "GSD-901246",
    autoRun: true,
  },
  {
    id: "AVL-261204",
    courier: "GoCar / GoSend Car",
    product: "Buket Bunga Meja & Kopi",
    createdAt: "09:12",
    type: "Custom",
    pickup: "Studio AVELORA — Jl. Pandanaran, Semarang",
    receiver: "DIMAS SAPUTRA",
    address: "Jl. Pemuda No. 112, Semarang Tengah",
    step: 4,
    driver: { name: "Agus Pratama", plate: "H 1892 XY", rating: "4.7 ★" },
    estimate: "Dalam perjalanan ke tujuan",
    resi: "GCR-773190",
    autoRun: true,
  },
];

function CourierIcon({ courier, className = "w-3.5 h-3.5" }) {
  if (courier.includes("Instant")) return <Zap className={className} />;
  if (courier.includes("Same-Day")) return <Package className={className} />;
  if (courier.includes("Car")) return <Car className={className} />;
  return <Store className={className} />;
}

export default function AdminShippingPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingOrder, setEditingOrder] = useState(null);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimerRef = useRef(null);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg("");
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prev) =>
        prev.map((order) => {
          if (!order.autoRun || order.step >= 5) return order;

          const nextStep = order.step + 1;
          let driver = order.driver;
          let estimate = order.estimate;

          if (nextStep === 2) {
            if (!driver) {
              driver =
                DRIVER_POOL[Math.floor(Math.random() * DRIVER_POOL.length)];
            }
            estimate = "Driver menuju studio • 6 mnt";
            triggerToast(
              `${order.id}: Driver ${driver.name} ditemukan & menuju studio`
            );
          } else if (nextStep === 3) {
            estimate = "Paket diambil oleh driver";
            triggerToast(`${order.id}: Paket sudah diambil driver`);
          } else if (nextStep === 4) {
            estimate = "Dalam perjalanan ke tujuan";
            triggerToast(`${order.id}: Driver sedang di jalan ke penerima`);
          } else if (nextStep === 5) {
            estimate = "Tiba di tujuan";
            triggerToast(`${order.id}: Pesanan telah tiba di tujuan!`);
          }

          return {
            ...order,
            step: nextStep,
            driver,
            estimate,
            autoRun: nextStep < 5 ? order.autoRun : false,
          };
        })
      );
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const activeCount = useMemo(
    () => orders.filter((o) => o.step < 5).length,
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return orders.filter((o) => {
      const matchFilter = activeFilter === "Semua" || o.courier === activeFilter;
      const matchSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.receiver.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q) ||
        o.resi.toLowerCase().includes(q) ||
        o.address.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });
  }, [orders, activeFilter, searchQuery]);

  const handleStartAuto = (id) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id || order.step >= 5) return order;
        triggerToast(`${id}: Mulai cari driver otomatis...`);
        return {
          ...order,
          autoRun: true,
          estimate:
            order.step === 1 ? "Mencari driver terdekat..." : order.estimate,
        };
      })
    );
  };

  const handleTogglePause = (id) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id || order.step >= 5) return order;
        const nextAuto = !order.autoRun;
        triggerToast(
          nextAuto
            ? `${id}: Pelacakan otomatis dilanjutkan`
            : `${id}: Pelacakan otomatis dijeda`
        );
        return { ...order, autoRun: nextAuto };
      })
    );
  };

  const handleResetOrder = (id) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id) return order;
        triggerToast(`${id}: Direset ke tahap awal`);
        return {
          ...order,
          step: 1,
          driver: null,
          estimate: "Siap Panggil Driver",
          autoRun: false,
        };
      })
    );
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    setOrders((prev) =>
      prev.map((item) =>
        item.id === editingOrder.id
          ? {
              ...editingOrder,
              product: editingOrder.product.trim(),
              receiver: editingOrder.receiver.trim().toUpperCase(),
              address: editingOrder.address.trim(),
            }
          : item
      )
    );
    triggerToast(`Detail ${editingOrder.id} berhasil diperbarui`);
    setEditingOrder(null);
  };

  const getStatusStyle = (order) => {
    if (order.step === 5)
      return "bg-gradient-to-r from-[#0284c7] via-[#7c3aed] to-[#ec4899] text-white border-transparent";
    if (order.autoRun)
      return "bg-gradient-to-r from-[#e0f2fe] to-[#fce7f3] text-[#1e3a8a] border-[#f9a8d4]";
    return "bg-[#f5f8ff] text-[#334155] border-[#dbeafe]";
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-[#e8f4ff] via-[#f7f5ff] to-[#ffeef8] text-[#0f172a] p-5 lg:p-7">
      <style>{`
        @keyframes aveloraCanvaRide {
          0%, 100% { transform: translate(-50%, -100%) translateY(0px); }
          50% { transform: translate(-50%, -100%) translateY(-3px); }
        }
        .avelora-canva-ride {
          animation: aveloraCanvaRide 0.65s ease-in-out infinite;
        }
      `}</style>

      {/* Header */}
      <header className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#0284c7] via-[#6366f1] to-[#ec4899] bg-clip-text text-transparent">
            Pengiriman
          </h1>
          <p className="text-sm text-[#475569] mt-0.5">
            Pelacakan Kurir Otomatis •{" "}
            <span className="font-semibold text-[#db2777]">{activeCount}</span>{" "}
            Order Aktif
          </p>
        </div>
        <span className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-white/90 border border-[#e9d5ff] text-xs font-semibold text-[#4f46e5] shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#0ea5e9] to-[#ec4899] animate-pulse" />
          Gradasi Biru &amp; Pink
        </span>
      </header>

      {/* Search & Filter Bar */}
      <section className="bg-white/95 border border-[#e2e8f0] rounded-2xl p-3.5 mb-5 shadow-[0_8px_24px_rgba(99,102,241,0.08)] flex flex-col gap-3">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-[#6366f1] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kode order, pelanggan, atau nomor resi..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gradient-to-r from-[#f0f9ff] to-[#fdf2f8] border border-[#ddd6fe] text-sm text-[#0f172a] placeholder-[#64748b] focus:outline-none focus:border-[#ec4899] focus:ring-2 focus:ring-[#ec4899]/20 transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const count =
              filter === "Semua"
                ? orders.length
                : orders.filter((o) => o.courier === filter).length;
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
                  isActive
                    ? "bg-gradient-to-r from-[#0284c7] via-[#7c3aed] to-[#ec4899] text-white border-transparent shadow-xs"
                    : "bg-[#f8faff] text-[#334155] border-[#e2e8f0] hover:border-[#ec4899] hover:text-[#db2777]"
                }`}
              >
                <span>{filter}</span>
                <span className={isActive ? "text-pink-100" : "text-[#64748b]"}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white/95 border border-[#e2e8f0] rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#e0f2fe] to-[#fce7f3] text-[#db2777] flex items-center justify-center mx-auto mb-3">
            <SearchX className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-[#0f172a]">
            Pesanan tidak ditemukan
          </h3>
          <p className="text-sm text-[#64748b] mt-1">
            Coba ubah kata kunci pencarian atau pilih filter kurir lain.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredOrders.map((order) => {
            const progressPercent = ((order.step - 1) / (STEPS.length - 1)) * 100;
            const statusLabel =
              order.step === 5 ? "Tiba di Tujuan" : order.estimate;
            const isCar = order.courier.includes("Car");
            const isMoving = order.autoRun && order.step > 1 && order.step < 5;

            return (
              <article
                key={order.id}
                className="bg-white/95 border border-[#e2e8f0] rounded-2xl p-5 shadow-[0_8px_24px_rgba(99,102,241,0.08)] hover:border-[#f472b6] transition flex flex-col gap-4"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#0284c7] to-[#ec4899] text-white text-xs font-bold tracking-wide">
                      {order.id}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#e0f2fe] to-[#fce7f3] text-[#1e3a8a] text-xs font-semibold flex items-center gap-1.5 border border-[#fbcfe8]">
                      <CourierIcon courier={order.courier} />
                      {order.courier}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full border text-xs font-semibold flex items-center gap-1.5 ${getStatusStyle(
                      order
                    )}`}
                  >
                    {order.step === 5 ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Hourglass className="w-3.5 h-3.5" />
                    )}
                    {statusLabel}
                  </span>
                </div>

                {/* Product Info */}
                <div>
                  <h2 className="text-base font-bold text-[#0f172a]">
                    {order.product}
                  </h2>
                  <p className="text-xs text-[#64748b] mt-0.5">
                    Dibuat {order.createdAt} • {order.type} • Resi {order.resi}
                  </p>
                </div>

                {/* Progress Stepper + Logo Motor Gradasi */}
                <div className="bg-gradient-to-r from-[#eff8ff] via-[#f8f5ff] to-[#fff1f8] border border-[#e9d5ff] rounded-xl px-4 pt-10 pb-4">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-semibold text-[#0f172a]">
                      Status Pengiriman:{" "}
                      <span className="bg-gradient-to-r from-[#0284c7] to-[#db2777] bg-clip-text text-transparent font-bold">
                        {STEPS[order.step - 1]}
                      </span>
                    </span>
                    <span className="text-xs text-[#64748b] font-medium">
                      Tahap {order.step} dari 5
                    </span>
                  </div>

                  <div className="relative flex items-start justify-between">
                    {/* Jalur */}
                    <div className="absolute left-8 right-8 top-2.5 h-[3px] rounded-full bg-[#e2e8f0]" />
                    <div
                      className="absolute left-8 top-2.5 h-[3px] rounded-full bg-gradient-to-r from-[#0ea5e9] via-[#8b5cf6] to-[#ec4899] transition-all duration-700 ease-out"
                      style={{
                        width: `calc((100% - 4rem) * ${progressPercent / 100})`,
                      }}
                    />

                    {/* Logo Motor / Mobil Meluncur */}
                    {order.step >= 2 && (
                      <div
                        className="absolute top-1 z-20 transition-all duration-700 ease-out pointer-events-none"
                        style={{
                          left: `calc(2rem + (100% - 4rem) * ${progressPercent / 100})`,
                        }}
                      >
                        <div
                          className={`relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-[#0284c7] via-[#7c3aed] to-[#ec4899] text-white shadow-md ring-2 ring-white ${
                            isMoving
                              ? "avelora-canva-ride"
                              : "-translate-x-1/2 -translate-y-full"
                          }`}
                        >
                          {isCar ? (
                            <Car className="w-4 h-4" />
                          ) : (
                            <Bike className="w-4 h-4" />
                          )}
                        </div>
                      </div>
                    )}

                    {STEPS.map((label, idx) => {
                      const num = idx + 1;
                      const done = num < order.step;
                      const active = num === order.step;
                      return (
                        <div
                          key={label}
                          className="relative z-10 flex flex-col items-center w-16 text-center"
                        >
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition ${
                              active
                                ? "bg-white border-[#ec4899] ring-4 ring-pink-200/80"
                                : done
                                ? "bg-gradient-to-r from-[#0284c7] to-[#ec4899] border-transparent"
                                : "bg-white border-[#cbd5e1]"
                            }`}
                          >
                            {active && (
                              <div className="w-2 h-2 rounded-full bg-[#ec4899]" />
                            )}
                            {done && (
                              <div className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </div>
                          <span
                            className={`mt-2 text-[11px] leading-tight ${
                              active
                                ? "font-bold text-[#db2777]"
                                : done
                                ? "font-semibold text-[#0284c7]"
                                : "text-[#64748b]"
                            }`}
                          >
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Pickup & Destination */}
                <div className="border border-[#e2e8f0] rounded-xl p-4 space-y-3 bg-[#fcfcff]">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#e0f2fe] text-[#0284c7] flex items-center justify-center shrink-0 mt-0.5">
                      <Store className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                        Titik Jemput Studio
                      </div>
                      <div className="text-xs font-semibold text-[#0f172a] mt-0.5">
                        {order.pickup}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-[#e2e8f0]" />

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#fce7f3] text-[#db2777] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                        Penerima •{" "}
                        <span className="text-[#334155]">
                          {order.receiver}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#0f172a] mt-0.5">
                        {order.address}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Driver Info & Auto Controls */}
                <div className="pt-1 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#e0f2fe] to-[#fce7f3] text-[#7c3aed] flex items-center justify-center shrink-0">
                      {order.driver ? (
                        <Bike
                          className={`w-4 h-4 ${isMoving ? "animate-bounce" : ""}`}
                        />
                      ) : (
                        <Radio className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0f172a] truncate">
                        {order.driver
                          ? `${order.driver.name} • ${order.driver.rating}`
                          : order.autoRun
                          ? "Mencari Driver Otomatis..."
                          : "Belum Ada Driver"}
                      </div>
                      <div className="text-[11px] text-[#64748b] truncate">
                        {order.driver
                          ? `Plat ${order.driver.plate}`
                          : "Klik Cari Driver untuk jalan otomatis"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingOrder({ ...order })}
                      className="px-3 py-2 rounded-xl border border-[#e2e8f0] bg-white text-xs font-semibold text-[#334155] hover:border-[#ec4899] hover:text-[#db2777] transition"
                    >
                      Ubah Detail
                    </button>

                    {order.step === 5 ? (
                      <button
                        type="button"
                        onClick={() => handleResetOrder(order.id)}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#e0f2fe] to-[#fce7f3] hover:opacity-90 text-[#1e3a8a] text-xs font-semibold flex items-center gap-1.5 transition"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Ulangi
                      </button>
                    ) : order.autoRun ? (
                      <button
                        type="button"
                        onClick={() => handleTogglePause(order.id)}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#0284c7] via-[#7c3aed] to-[#ec4899] hover:opacity-95 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-xs"
                      >
                        <Pause className="w-3.5 h-3.5" />
                        Otomatis
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleStartAuto(order.id)}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#ec4899] hover:opacity-95 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-xs"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Cari Driver
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* EDIT MODAL */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 backdrop-blur-[2px] p-4">
          <div className="bg-white rounded-2xl border border-[#e9d5ff] w-full max-w-md shadow-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#f1f5f9] flex items-center justify-between bg-gradient-to-r from-[#eff8ff] to-[#fdf2f8]">
              <div>
                <h3 className="text-base font-bold text-[#0f172a]">
                  Ubah Detail Pengiriman
                </h3>
                <p className="text-xs font-semibold text-[#db2777]">
                  {editingOrder.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="p-1.5 rounded-lg text-[#64748b] hover:bg-white/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  Nama Produk / Buket
                </label>
                <input
                  type="text"
                  required
                  value={editingOrder.product}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, product: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-sm focus:outline-none focus:border-[#ec4899]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  Kurir
                </label>
                <select
                  value={editingOrder.courier}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, courier: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-sm bg-white focus:outline-none focus:border-[#ec4899]"
                >
                  <option value="GoSend Instant">GoSend Instant</option>
                  <option value="GoSend Same-Day">GoSend Same-Day</option>
                  <option value="GoCar / GoSend Car">GoCar / GoSend Car</option>
                  <option value="Ambil di Studio">Ambil di Studio</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  Nama Penerima
                </label>
                <input
                  type="text"
                  required
                  value={editingOrder.receiver}
                  onChange={(e) =>
                    setEditingOrder({
                      ...editingOrder,
                      receiver: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-sm focus:outline-none focus:border-[#ec4899]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1">
                  Alamat Tujuan
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingOrder.address}
                  onChange={(e) =>
                    setEditingOrder({ ...editingOrder, address: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#cbd5e1] text-sm focus:outline-none focus:border-[#ec4899]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="px-4 py-2 rounded-xl border border-[#cbd5e1] text-sm font-medium text-[#334155] hover:bg-[#f8fafc]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#ec4899] text-white text-sm font-semibold hover:opacity-95 transition"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-gradient-to-r from-[#0284c7] via-[#7c3aed] to-[#ec4899] text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5">
          <Check className="w-4 h-4 text-pink-100 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}