import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Eye,
  Flower2,
  HeartHandshake,
  MessageSquareQuote,
  PackageCheck,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import SalesChart from '../components/SalesChart';
import { OrderStatusBadge, PaymentStatusBadge, ReturnStatusBadge } from '../components/StatusBadge';
import { SALES_SERIES_BY_PERIOD } from '../data/adminMockData';
import { ADMIN_ROLES, navigateAdmin } from '../routes/adminRoutes';
import { formatIDR } from '../../../lib/formatters';
import { onBouquetImageError, resolveBouquetImage } from '../../../lib/bouquetImages';

function AnimatedCount({ value, isCurrency = false }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const duration = 550;
    const start = performance.now();
    let frameId = 0;

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };
    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return <>{isCurrency ? formatIDR(displayValue) : displayValue.toLocaleString('id-ID')}</>;
}

function FloristProductionWorkspace({ adminUser }) {
  const { orders, products, updateOrderStatus } = useAdminData();
  const [celebratingId, setCelebratingId] = useState(null);
  const [activeLane, setActiveLane] = useState('all');

  const toArrange = orders.filter((o) =>
    ['Pembayaran Berhasil', 'Pesanan Dikonfirmasi'].includes(o.status)
  );
  const inProgress = orders.filter((o) =>
    ['Sedang Diproses', 'Sedang Dikemas'].includes(o.status)
  );
  const readyToShip = orders.filter((o) => o.status === 'Siap Dikirim');
  const lowStockItems = products.filter((p) => p.stock <= p.minStock).slice(0, 6);

  const handleQuickAdvance = (order) => {
    let next = 'Sedang Diproses';
    if (order.status === 'Pembayaran Berhasil' || order.status === 'Pesanan Dikonfirmasi') {
      next = 'Sedang Diproses';
    } else if (order.status === 'Sedang Diproses') {
      next = 'Sedang Dikemas';
    } else if (order.status === 'Sedang Dikemas') {
      next = 'Siap Dikirim';
    }

    setCelebratingId(order.id);
    updateOrderStatus(order.id, next);
    window.setTimeout(() => {
      setCelebratingId((prev) => (prev === order.id ? null : prev));
    }, 950);
  };

  const lanes = [
    {
      id: 'arrange',
      title: 'Perlu Dirangkai',
      subtitle: 'Pembayaran lunas, siap mulai dirangkai',
      badgeClass: 'bg-[#EFF6FF] text-[#1E3A8A]',
      headerClass: 'border-[#BAE6FD] bg-gradient-to-r from-[#F0F9FF] to-[#FFFFFF]',
      items: toArrange,
      actionLabel: 'Mulai Rangkai',
      buttonClass: 'from-[#1E3A8A] to-[#172554]',
    },
    {
      id: 'working',
      title: 'Sedang Dikerjakan',
      subtitle: 'Di meja rangkai & proses kemas pita',
      badgeClass: 'bg-[#FCE7F3] text-[#F43F5E]',
      headerClass: 'border-[#FBCFE8] bg-gradient-to-r from-[#FFF1F2] to-[#FFFFFF]',
      items: inProgress,
      actionLabel: (o) => (o.status === 'Sedang Diproses' ? 'Lanjut Kemas' : 'Tandai Siap Kirim'),
      buttonClass: 'from-[#F43F5E] to-[#F43F5E]',
    },
    {
      id: 'ready',
      title: 'Siap Dikirim / Diambil',
      subtitle: 'Menunggu driver GoSend atau ambil di studio',
      badgeClass: 'bg-[#DCFCE7] text-[#15803D]',
      headerClass: 'border-[#BBF7D0] bg-gradient-to-r from-[#F0FDF4] to-[#FFFFFF]',
      items: readyToShip,
      actionLabel: null,
      buttonClass: '',
    },
  ];

  const visibleLanes = activeLane === 'all' ? lanes : lanes.filter((l) => l.id === activeLane);

  return (
    <div className="space-y-6">
      {/* Cheerful Florist Workspace Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-[#FBCFE8] bg-gradient-to-r from-[#FFFFFF] via-[#FFF1F2] to-[#F0F9FF] p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#F43F5E]">
              <Sparkles className="h-3.5 w-3.5 text-[#172554]" />
              Workspace Produksi Buket • Florist
            </span>
            <h1 className="font-display mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Semangat Merangkai, {adminUser?.name || 'Florist'}!
            </h1>
            <p className="mt-1 text-xs font-medium text-[#475569] sm:text-sm">
              Fokus antrean buket hari ini — periksa detail komposisi, warna kertas wrap, dan kartu
              ucapan sebelum diserahkan ke kurir.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-2xl border border-[#BAE6FD] bg-white px-4 py-3 text-center shadow-xs">
              <p className="text-xl font-extrabold text-[#1E3A8A]">{toArrange.length}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Perlu Dirangkai
              </p>
            </div>
            <div className="rounded-2xl border border-[#FBCFE8] bg-white px-4 py-3 text-center shadow-xs">
              <p className="text-xl font-extrabold text-[#F43F5E]">{inProgress.length}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Dikerjakan
              </p>
            </div>
            <div className="rounded-2xl border border-[#BBF7D0] bg-white px-4 py-3 text-center shadow-xs">
              <p className="text-xl font-extrabold text-[#15803D]">{readyToShip.length}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Siap Kirim
              </p>
            </div>
          </div>
        </div>

        {/* Lane Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'Semua Kolom Produksi' },
            { id: 'arrange', label: `Perlu Dirangkai (${toArrange.length})` },
            { id: 'working', label: `Sedang Dikerjakan (${inProgress.length})` },
            { id: 'ready', label: `Siap Dikirim (${readyToShip.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveLane(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                activeLane === tab.id
                  ? 'bg-gradient-to-r from-[#F43F5E] to-[#172554] text-white shadow-sm'
                  : 'border border-[#FBCFE8] bg-white text-[#475569] hover:text-[#F43F5E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Low-Stock Alert Strip for Ingredients */}
      <div className="rounded-3xl border border-[#FBCFE8] bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#F43F5E]">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-[#0F172A]">
                Peringatan Cepat Stok Bunga &amp; Wrap
              </h2>
              <p className="text-[11px] text-[#64748B]">
                Bahan dengan stok mendekati batas minimum agar produksi tidak terhambat
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigateAdmin('/admin/inventory')}
            className="inline-flex items-center gap-1 rounded-full bg-[#F0F9FF] px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] hover:bg-[#EFF6FF]"
          >
            Kelola Stok <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {lowStockItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#F1F5F9] bg-[#FFF5F7]/60 px-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={resolveBouquetImage(item)}
                  alt={item.name}
                  onError={onBouquetImageError}
                  className="h-10 w-10 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#0F172A]">{item.name}</p>
                  <p className="text-[10px] text-[#64748B]">Min. {item.minStock}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#FCE7F3] px-2.5 py-1 text-[11px] font-extrabold text-[#F43F5E]">
                Sisa {item.stock}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Kanban Production Columns */}
      <div
        className={`grid grid-cols-1 gap-5 ${
          visibleLanes.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
        }`}
      >
        {visibleLanes.map((lane) => (
          <div
            key={lane.id}
            className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
          >
            <div className={`rounded-2xl border px-4 py-3 ${lane.headerClass}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#0F172A]">{lane.title}</h2>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${lane.badgeClass}`}>
                  {lane.items.length}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#64748B]">{lane.subtitle}</p>
            </div>

            <div className="mt-3 space-y-3">
              {lane.items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center text-xs font-medium text-[#94A3B8]">
                  Belum ada pesanan di tahap ini.
                </div>
              ) : (
                lane.items.map((ord) => {
                  const btnLabel =
                    typeof lane.actionLabel === 'function'
                      ? lane.actionLabel(ord)
                      : lane.actionLabel;
                  const isCelebrating = celebratingId === ord.id;

                  return (
                    <div
                      key={ord.id}
                      className={`relative rounded-2xl border p-4 transition ${
                        isCelebrating
                          ? 'scale-[0.98] border-[#172554] bg-[#F0F9FF] ring-2 ring-[#F43F5E]/40'
                          : 'border-[#E2E8F0] bg-[#FFFFFF] hover:border-[#F43F5E]/60 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={resolveBouquetImage({
                            image: ord.image,
                            category: ord.category,
                            name: ord.bouquetType,
                          })}
                          alt={ord.bouquetType}
                          onError={onBouquetImageError}
                          className="h-14 w-14 shrink-0 rounded-2xl border border-[#EFF6FF] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-lg bg-[#F0F9FF] px-2 py-0.5 text-[11px] font-extrabold text-[#1E3A8A]">
                              {ord.orderCode}
                            </span>
                            <OrderStatusBadge status={ord.status} />
                          </div>
                          <h3 className="mt-1 truncate text-sm font-extrabold text-[#0F172A]">
                            {ord.bouquetType}
                          </h3>
                          <p className="text-[11px] font-semibold text-[#64748B]">
                            Pemesan: <strong className="text-[#0F172A]">{ord.customerName}</strong> •{' '}
                            {ord.courier}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 space-y-2 rounded-2xl bg-[#F8FAFC] p-3 text-xs">
                        <p className="leading-relaxed text-[#334155]">
                          <strong className="text-[#1E3A8A]">Komposisi:</strong> {ord.composition}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBCFE8] bg-[#FFF1F2] px-2.5 py-0.5 text-[11px] font-bold text-[#F43F5E]">
                            Wrap: {ord.koreanWrap}
                          </span>
                        </div>
                        {ord.greetingCard && ord.greetingCard !== '-' && (
                          <p className="rounded-xl border border-[#BAE6FD] bg-white px-2.5 py-1.5 text-[11px] italic text-[#0369A1]">
                            Kartu: “{ord.greetingCard}”
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        {btnLabel ? (
                          <button
                            type="button"
                            onClick={() => handleQuickAdvance(ord)}
                            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r ${lane.buttonClass} px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105`}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            {isCelebrating ? 'Tersimpan!' : btnLabel}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => navigateAdmin('/admin/shipping')}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-2 text-xs font-extrabold text-[#1E3A8A] hover:bg-[#EFF6FF]"
                          >
                            <Truck className="h-4 w-4" />
                            Jadwalkan Kurir
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardPage({ adminUser }) {
  const { products, orders, returns, activityLogs, derived } = useAdminData();
  const [selectedOrderModal, setSelectedOrderModal] = useState(null);

  if (adminUser?.role === ADMIN_ROLES.PETUGAS) {
    return <FloristProductionWorkspace adminUser={adminUser} />;
  }

  const topProducts = [...products]
    .sort((a, b) => (b.soldThisMonth || 0) - (a.soldThisMonth || 0))
    .slice(0, 5);

  const statCards = [
    {
      label: 'Total Pendapatan',
      value: derived.totalRevenue,
      isCurrency: true,
      note: 'Pembayaran lunas terverifikasi',
      icon: Wallet,
      iconBg: 'bg-gradient-to-br from-[#1E3A8A] to-[#172554] text-white',
      accent: 'text-[#1E3A8A]',
      onClick: () => navigateAdmin('/admin/reports'),
    },
    {
      label: 'Pesanan Aktif',
      value: derived.newOrdersCount,
      note: `Dari ${derived.totalOrders} total transaksi`,
      icon: ShoppingBag,
      iconBg: 'bg-gradient-to-br from-[#F43F5E] to-[#F43F5E] text-white',
      accent: 'text-[#F43F5E]',
      onClick: () => navigateAdmin('/admin/orders'),
    },
    {
      label: 'Total Katalog Produk',
      value: derived.totalProducts,
      note: `${derived.lowStockCount} item stok menipis`,
      icon: Flower2,
      iconBg: 'bg-[#EFF6FF] text-[#1E3A8A]',
      accent: 'text-[#0F172A]',
      onClick: () => navigateAdmin('/admin/products'),
    },
    {
      label: 'Pelanggan Terdaftar',
      value: derived.registeredCustomers,
      note: `${returns?.length || 0} pengajuan retur tercatat`,
      icon: Users,
      iconBg: 'bg-[#FCE7F3] text-[#F43F5E]',
      accent: 'text-[#0F172A]',
      onClick: () => navigateAdmin('/admin/customers'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Super Admin Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#BAE6FD] bg-gradient-to-r from-[#1E3A8A] via-[#1E3A8A] to-[#172554] p-6 text-white shadow-[0_18px_40px_rgba(2,132,199,0.18)]">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#F43F5E]/35 blur-2xl" />
        <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#FBCFE8]" />
              Super Admin Studio Control
            </span>
            <h2 className="font-display mt-2 text-2xl font-extrabold sm:text-3xl">
              Selamat Datang, {adminUser?.name || 'Admin'}
            </h2>
            <p className="mt-1 max-w-2xl text-xs text-white/90 sm:text-sm">
              Pantau performa penjualan, antrean produksi 9 tahap, komplain &amp; retur, serta stok
              inventaris real-time dalam satu tampilan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/payments')}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#1E3A8A] shadow-sm transition hover:bg-[#FFF1F2] hover:text-[#F43F5E]"
            >
              <CreditCard className="h-4 w-4 text-[#F43F5E]" />
              Verifikasi Pembayaran
            </button>
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/returns')}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/40 bg-white/15 px-4 py-2.5 text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#F43F5E]"
            >
              <RotateCcw className="h-4 w-4" />
              Retur ({derived.pendingReturnsCount || 0})
            </button>
          </div>
        </div>
      </div>

      {/* Stat Cards with Count-Up */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className="group rounded-3xl border border-[#E2E8F0] bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#172554] hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#64748B]">{card.label}</p>
                  <p className={`mt-2 text-2xl font-extrabold ${card.accent}`}>
                    <AnimatedCount value={card.value} isCurrency={card.isCurrency} />
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#94A3B8]">{card.note}</p>
                </div>
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-xs transition group-hover:scale-105 ${card.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Chart + Low Stock Widget */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <SalesChart seriesByPeriod={SALES_SERIES_BY_PERIOD} />
        </div>

        <div className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs xl:col-span-4">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#F43F5E]">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#0F172A]">Stok Menipis</h3>
                <p className="text-[11px] text-[#64748B]">Perlu segera ditambah</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/inventory')}
              className="text-xs font-bold text-[#1E3A8A] hover:underline"
            >
              Lihat Semua
            </button>
          </div>

          <div className="mt-3 flex-1 space-y-2.5">
            {derived.lowStockProducts.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#F1F5F9] bg-[#F8FAFC] p-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={resolveBouquetImage(item)}
                    alt={item.name}
                    onError={onBouquetImageError}
                    className="h-10 w-10 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#0F172A]">{item.name}</p>
                    <p className="text-[10px] text-[#64748B]">
                      {item.category} • Min {item.minStock}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#FCE7F3] px-2.5 py-1 text-[11px] font-extrabold text-[#F43F5E]">
                  {item.stock} sisa
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Section 1: Recent Orders Table + Top Products */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs xl:col-span-8">
          <div className="flex items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3.5">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                Pesanan Terbaru &amp; Status Pengiriman
              </h3>
              <p className="text-xs text-[#64748B]">
                Klik “Lihat Detail” untuk pratinjau lengkap komposisi &amp; riwayat 9 tahap
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/orders')}
              className="inline-flex items-center gap-1 rounded-full bg-[#F0F9FF] px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] hover:bg-[#EFF6FF]"
            >
              Semua Pesanan <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#F1F5F9] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  <th className="pb-3 pr-3">Pesanan</th>
                  <th className="pb-3 pr-3">Pelanggan</th>
                  <th className="pb-3 pr-3">Pembayaran</th>
                  <th className="pb-3 pr-3">Status</th>
                  <th className="pb-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {orders.slice(0, 6).map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={resolveBouquetImage({
                            image: ord.image,
                            category: ord.category,
                            name: ord.bouquetType,
                          })}
                          alt={ord.bouquetType}
                          onError={onBouquetImageError}
                          className="h-10 w-10 shrink-0 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-extrabold text-[#1E3A8A]">{ord.orderCode}</p>
                          <p className="max-w-[180px] truncate font-semibold text-[#0F172A]">
                            {ord.bouquetType}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-bold text-[#0F172A]">{ord.customerName}</p>
                      <p className="text-[11px] text-[#64748B]">{ord.courier}</p>
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-extrabold text-[#0F172A]">{formatIDR(ord.totalAmount)}</p>
                      <div className="mt-1">
                        <PaymentStatusBadge status={ord.paymentStatus} />
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <OrderStatusBadge status={ord.status} />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderModal(ord)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1.5 text-[11px] font-bold text-[#1E3A8A] hover:bg-[#172554] hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Lihat Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs xl:col-span-4">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                Produk Terlaris
              </h3>
              <p className="text-xs text-[#64748B]">Bulan ini di studio &amp; online</p>
            </div>
            <PackageCheck className="h-5 w-5 text-[#F43F5E]" />
          </div>

          <div className="mt-3 space-y-2.5">
            {topProducts.map((prd, idx) => (
              <div
                key={prd.id}
                className="flex items-center gap-3 rounded-2xl border border-[#F1F5F9] bg-[#F8FAFC] p-2.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#172554] to-[#F43F5E] text-[10px] font-extrabold text-white">
                  {idx + 1}
                </span>
                <img
                  src={resolveBouquetImage(prd)}
                  alt={prd.name}
                  onError={onBouquetImageError}
                  className="h-11 w-11 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-extrabold text-[#0F172A]">{prd.name}</p>
                  <p className="text-[11px] text-[#64748B]">
                    {prd.soldThisMonth || 0} terjual • {formatIDR(prd.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Section 2: Returns Summary + Activity Logs */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs xl:col-span-6">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-[#F43F5E]" />
              <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                Ringkasan Komplain &amp; Retur
              </h3>
            </div>
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/returns')}
              className="text-xs font-bold text-[#F43F5E] hover:underline"
            >
              Kelola Retur →
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {(returns || []).length === 0 ? (
              <p className="rounded-2xl bg-[#F8FAFC] p-4 text-center text-xs text-[#64748B]">
                Tidak ada komplain/retur aktif.
              </p>
            ) : (
              returns.slice(0, 4).map((ret) => (
                <div
                  key={ret.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#FBCFE8]/60 bg-[#FFF1F2]/50 p-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#0F172A]">
                      {ret.returnCode} • {ret.customerName}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-[#475569]">
                      {ret.orderCode} — {ret.reason}
                    </p>
                  </div>
                  <ReturnStatusBadge status={ret.status} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs xl:col-span-6">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-[#1E3A8A]" />
              <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                Log Aktivitas Terbaru
              </h3>
            </div>
            <button
              type="button"
              onClick={() => navigateAdmin('/admin/settings')}
              className="text-xs font-bold text-[#1E3A8A] hover:underline"
            >
              Lihat Log Lengkap →
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {(activityLogs || []).slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="flex items-start justify-between gap-3 rounded-2xl bg-[#F8FAFC] px-3.5 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#0F172A]">
                    {log.actor}{' '}
                    <span className="font-semibold text-[#1E3A8A]">({log.role})</span>
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#475569]">{log.action}</p>
                </div>
                <span className="shrink-0 text-[10px] font-bold text-[#94A3B8]">{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Quick Order Detail Modal */}
      {selectedOrderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setSelectedOrderModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#F1F5F9] pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={resolveBouquetImage({
                    image: selectedOrderModal.image,
                    category: selectedOrderModal.category,
                    name: selectedOrderModal.bouquetType,
                  })}
                  alt={selectedOrderModal.bouquetType}
                  onError={onBouquetImageError}
                  className="h-14 w-14 rounded-2xl object-cover"
                />
                <div>
                  <span className="text-xs font-extrabold text-[#1E3A8A]">
                    {selectedOrderModal.orderCode} • {selectedOrderModal.receiptNo}
                  </span>
                  <h4 className="font-display text-lg font-extrabold text-[#0F172A]">
                    {selectedOrderModal.bouquetType}
                  </h4>
                  <OrderStatusBadge status={selectedOrderModal.status} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderModal(null)}
                className="rounded-xl bg-[#F1F5F9] px-3 py-1.5 text-xs font-bold text-[#475569] hover:bg-[#FCE7F3] hover:text-[#F43F5E]"
              >
                Tutup
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <p>
                <strong>Pelanggan:</strong> {selectedOrderModal.customerName} (
                {selectedOrderModal.whatsapp})
              </p>
              <p>
                <strong>Komposisi:</strong> {selectedOrderModal.composition}
              </p>
              <p>
                <strong>Alamat &amp; Kurir:</strong> {selectedOrderModal.address} •{' '}
                {selectedOrderModal.courier}
              </p>
              <p className="inline-flex items-center gap-1.5">
                <MessageSquareQuote className="h-4 w-4 text-[#F43F5E]" />
                <span>
                  <strong>Kartu Ucapan:</strong> {selectedOrderModal.greetingCard}
                </span>
              </p>
              <div className="flex items-center justify-between rounded-2xl bg-[#F0F9FF] px-4 py-3">
                <span className="font-bold text-[#0369A1]">Total Tagihan</span>
                <span className="text-base font-extrabold text-[#1E3A8A]">
                  {formatIDR(selectedOrderModal.totalAmount)}
                </span>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedOrderModal(null);
                  navigateAdmin('/admin/orders');
                }}
                className="rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#172554] px-4 py-2 text-xs font-extrabold text-white"
              >
                Kelola di Halaman Pesanan →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
