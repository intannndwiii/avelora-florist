import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Bike,
  Box,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Eye,
  Inbox,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  Search,
  Store,
  Truck,
  Wallet,
} from "lucide-react";

const STAGES = [
  { key: "cari_driver", label: "Cari Driver", eta: "Mencari driver GoSend..." },
  { key: "ke_studio", label: "Ke Studio", eta: "Driver menuju Studio AVELORA" },
  { key: "diambil", label: "Diambil", eta: "Buket sudah di-pickup" },
  { key: "di_jalan", label: "Di Jalan", eta: "Kurir meluncur ke tujuan" },
  { key: "tiba", label: "Tiba", eta: "Pesanan tiba di tujuan" },
];

const COURIER_FILTERS = [
  "Semua",
  "GoSend Instant",
  "GoSend Same-Day",
  "GoCar / GoSend Car",
  "Ambil di Studio",
];

// progress: 0..100 (0 = Cari Driver, 25 = Ke Studio, 50 = Diambil, 75 = Di Jalan, 100 = Tiba)
const INITIAL_ORDERS = [
  {
    id: "AVL-475018",
    courier: "JNE Trucking / Kargo (Buket Besar)",
    title: "2 Item Buket Custom & Pilihan",
    recipient: "rere",
    pickup: "Studio AVELORA — Jl. Pandanaran, Semarang",
    destination: "[Kamboja] Jepang Sakura 271028",
    progress: 72,
    speedPerSec: 1.6, // otomatis jalan terus sampai 100
    driver: { initials: "AS", name: "Agus Setiawan", rating: "4.8", plate: "H 3712 KA • GS-SMG-56310" },
  },
  {
    id: "AVL-261201",
    courier: "GoSend Instant",
    title: "Flower & Money Bouquet",
    recipient: "Nadia Salsabila",
    pickup: "Studio AVELORA — Jl. Pandanaran, Semarang",
    destination: "Jl. Cipete Raya No. 19, Jakarta Selatan",
    progress: 55,
    speedPerSec: 2.1,
    driver: { initials: "RP", name: "Rizky Pratama", rating: "5.0", plate: "H 6180 AB • GS-SMG-56311" },
  },
];

function StageIcon({ index, active }) {
  const cls = `h-4 w-4 ${active ? "text-white" : "text-sky-700"}`;
  if (index === 0) return <Search className={cls} />;
  if (index === 1) return <Store className={cls} />;
  if (index === 2) return <Box className={cls} />;
  if (index === 3) return <Bike className={cls} />;
  return <CheckCircle2 className={cls} />;
}

export default function AdminShippingPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [activeNav, setActiveNav] = useState("Pengiriman");

  // Full otomatis (tanpa tombol pause/manual)
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.25, (now - lastTime) / 1000);
      lastTime = now;

      setOrders((prev) =>
        prev.map((order) => {
          if (order.progress >= 100) return order;
          return {
            ...order,
            progress: Math.min(100, order.progress + order.speedPerSec * dt),
          };
        })
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchFilter =
        activeFilter === "Semua" || o.courier.toLowerCase().includes(activeFilter.toLowerCase());
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.recipient.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.destination.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [orders, activeFilter, query]);

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, section: "UTAMA" },
    { label: "Katalog Produk", icon: Package, section: "KATALOG & INVENTARIS" },
    { label: "Stok & Inventaris", icon: ClipboardList, badge: 9, section: "KATALOG & INVENTARIS" },
    { label: "Pesanan & Detail", icon: Truck, badge: 6, section: "PESANAN & LOGISTIK" },
    { label: "Inbox Pelanggan", icon: Inbox, section: "PESANAN & LOGISTIK" },
    { label: "Pembayaran", icon: Wallet, section: "PESANAN & LOGISTIK" },
    { label: "Pengiriman", icon: Truck, section: "PESANAN & LOGISTIK" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f2f7fd] text-slate-900">
      {/* Sidebar Biru Navy - Putih */}
      <aside className="flex w-64 shrink-0 flex-col justify-between bg-[#0b234a] px-4 py-6 text-white">
        <div>
          <div className="mb-8 flex items-center gap-3 px-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/15 text-sky-300">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-bold tracking-wider">AVELORA</div>
              <div className="text-[10px] tracking-[0.18em] text-sky-200/80">SUPER ADMIN STUDIO</div>
            </div>
          </div>

          {["UTAMA", "KATALOG & INVENTARIS", "PESANAN & LOGISTIK"].map((section) => (
            <div key={section} className="mb-6">
              <div className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-sky-200/60">
                {section}
              </div>
              <div className="space-y-1">
                {navItems
                  .filter((item) => item.section === section)
                  .map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.label;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveNav(item.label)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition ${
                          active
                            ? "bg-white font-semibold text-[#0b234a] shadow-sm"
                            : "text-sky-100/85 hover:bg-white/10"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className={`h-4 w-4 ${active ? "text-blue-600" : "text-sky-300"}`} />
                          {item.label}
                        </span>
                        {item.badge ? (
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                              active ? "bg-blue-600 text-white" : "bg-sky-500/25 text-sky-100"
                            }`}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>

        <a
          href="#/studio"
          className="flex items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/15 px-3 py-2.5 text-sm font-medium text-sky-100 hover:bg-sky-500/25"
        >
          <Eye className="h-4 w-4" />
          Lihat Studio 3D Pelanggan
        </a>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-7 py-6">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>AVELORA Studio</span>
              <span>&gt;</span>
              <span className="font-semibold text-blue-600">Pengiriman</span>
            </div>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0b234a]">Pengiriman</h1>
            <p className="text-sm text-slate-500">Kurir GoSend, resi &amp; tracking otomatis</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-200 bg-white text-[#0b234a] shadow-sm"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-bold text-white">
                15
              </span>
            </button>

            <div className="flex items-center gap-3 rounded-2xl border border-sky-200 bg-white px-3.5 py-2 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b234a] text-xs font-bold text-white">
                SA
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold text-[#0b234a]">Super Admin Avelora</div>
                <div className="text-[11px] text-sky-600">Super Admin</div>
              </div>
            </div>

            <button
              type="button"
              className="flex items-center gap-2 rounded-2xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-sky-50"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </header>

        {/* Search & Filter */}
        <section className="mb-6 flex flex-wrap items-center gap-3 rounded-3xl border border-sky-200/80 bg-white p-4 shadow-sm">
          <div className="relative min-w-[260px] flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-600" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kode order, pelanggan, atau nomor..."
              className="w-full rounded-2xl border border-sky-200 bg-sky-50/50 py-2.5 pl-11 pr-4 text-sm text-slate-800 outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {COURIER_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0b234a] text-white shadow-sm"
                      : "border border-sky-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </section>

        {/* Order Cards */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {filteredOrders.map((order) => {
            const stageIndex = Math.min(
              STAGES.length - 1,
              Math.floor((order.progress / 100) * STAGES.length)
            );
            const isArrived = order.progress >= 100;

            return (
              <article key={order.id} className="rounded-3xl border border-sky-200 bg-white p-6 shadow-sm">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-xl bg-sky-100 px-3 py-1 text-xs font-bold text-[#0b234a]">
                      {order.id}
                    </span>
                    <span className="text-xs font-medium text-slate-500">• {order.courier}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isArrived ? "Telah Sampai" : `Otomatis ${Math.round(order.progress)}%`}
                  </span>
                </div>

                <h2 className="mb-4 text-lg font-bold text-[#0b234a]">{order.title}</h2>

                {/* Tracking Otomatis + Motor Gojek */}
                <div className="rounded-2xl border border-sky-100 bg-[#f6faff] p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-bold text-blue-700">
                        <Bike className="h-4 w-4" />
                        <span>{STAGES[stageIndex].label}</span>
                        <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
                          AUTO
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {STAGES[stageIndex].eta} • {order.recipient}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                      Tahap {stageIndex + 1} dari {STAGES.length}
                    </span>
                  </div>

                  <div className="relative my-5 pt-3">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-sky-200">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0b234a] via-blue-600 to-sky-400"
                        style={{ width: `${order.progress}%` }}
                      />
                    </div>

                    <div
                      className="pointer-events-none absolute top-0 -translate-x-1/2"
                      style={{ left: `${order.progress}%` }}
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-white shadow-md">
                        <Bike className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {STAGES.map((stage, idx) => {
                      const reached = idx <= stageIndex;
                      const current = idx === stageIndex;
                      return (
                        <div key={stage.key} className="flex flex-col items-center gap-1.5 text-center">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                              current
                                ? "scale-105 border-blue-600 bg-blue-600 text-white ring-4 ring-blue-200"
                                : reached
                                  ? "border-sky-500 bg-[#0b234a] text-white"
                                  : "border-sky-200 bg-white text-sky-700"
                            }`}
                          >
                            <StageIcon index={idx} active={reached} />
                          </span>
                          <span
                            className={`text-[11px] leading-tight ${
                              current ? "font-bold text-blue-700" : "font-medium text-slate-600"
                            }`}
                          >
                            {stage.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Titik Jemput & Penerima */}
                <div className="mt-4 space-y-3 rounded-2xl border border-sky-100 bg-[#f9fcff] p-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Store className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <div>
                      <div className="text-[10px] font-bold tracking-wider text-slate-400">
                        TITIK JEMPUT STUDIO
                      </div>
                      <div className="font-semibold text-[#0b234a]">{order.pickup}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <div>
                      <div className="text-[10px] font-bold tracking-wider text-slate-400">
                        PENERIMA • {order.recipient.toUpperCase()}
                      </div>
                      <div className="font-semibold text-slate-800">{order.destination}</div>
                    </div>
                  </div>
                </div>

                {/* Driver Footer */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-[#0b234a]">
                      {order.driver.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0b234a]">
                        {order.driver.name}{" "}
                        <span className="text-xs font-semibold text-blue-600">★ {order.driver.rating}</span>
                      </div>
                      <div className="text-xs text-slate-500">{order.driver.plate}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href="#/studio"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <span className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-bold text-[#0b234a]">
                      Live Auto
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}