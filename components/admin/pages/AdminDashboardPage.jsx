import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Eye,
  Flower2,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import SalesChart from '../components/SalesChart';
import { OrderStatusBadge, PaymentStatusBadge } from '../components/StatusBadge';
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

      {/* Compact 1-Line Low-Stock Alert Banner */}
      {lowStockItems.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-2.5 shadow-xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <p className="text-xs font-bold text-[#0F172A]">
              Peringatan Stok:{' '}
              <span className="text-rose-600">{lowStockItems.length} bahan</span> mendekati batas
              minimum.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateAdmin('/admin/inventory')}
            className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] shadow-xs transition hover:bg-[#1E3A8A] hover:text-white"
          >
            Cek Stok Bahan <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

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
  const { orders, returns, derived } = useAdminData();
  const [selectedOrderModal, setSelectedOrderModal] = useState(null);

  if (adminUser?.role === ADMIN_ROLES.PETUGAS) {
    return <FloristProductionWorkspace adminUser={adminUser} />;
  }

  const statCards = [
    {
      label: 'Total Pendapatan',
      value: derived.totalRevenue,
      isCurrency: true,
      note: 'Lunas terverifikasi',
      icon: Wallet,
      iconBg: 'bg-[#EFF6FF] text-[#1E3A8A]',
      topBorder: 'border-t-[#1E3A8A]',
      accent: 'text-[#1E3A8A]',
      onClick: () => navigateAdmin('/admin/reports'),
    },
    {
      label: 'Pesanan Aktif',
      value: derived.newOrdersCount,
      note: `Dari ${derived.totalOrders} transaksi`,
      icon: ShoppingBag,
      iconBg: 'bg-[#FFF1F2] text-[#F43F5E]',
      topBorder: 'border-t-[#F43F5E]',
      accent: 'text-[#F43F5E]',
      onClick: () => navigateAdmin('/admin/orders'),
    },
    {
      label: 'Katalog Produk',
      value: derived.totalProducts,
      note: `${derived.lowStockCount} stok menipis`,
      icon: Flower2,
      iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
      topBorder: 'border-t-[#38BDF8]',
      accent: 'text-[#0F172A]',
      onClick: () => navigateAdmin('/admin/products'),
    },
    {
      label: 'Pelanggan',
      value: derived.registeredCustomers,
      note: `${returns?.length || 0} pengajuan retur`,
      icon: Users,
      iconBg: 'bg-[#F3E8FF] text-[#7C3AED]',
      topBorder: 'border-t-[#8B5CF6]',
      accent: 'text-[#0F172A]',
      onClick: () => navigateAdmin('/admin/customers'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Compact Top Action Bar (Menggantikan Banner Besar yang Rame) */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-extrabold text-[#0F172A]">
            Halo, {adminUser?.name || 'Super Admin'}
          </h2>
          <p className="text-xs text-[#64748B]">
            Ringkasan operasional studio &amp; pesanan hari ini
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigateAdmin('/admin/payments')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#172554]"
          >
            <CreditCard className="h-3.5 w-3.5" />
            Verifikasi QRIS / TF
          </button>
          <button
            type="button"
            onClick={() => navigateAdmin('/admin/returns')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-bold text-[#334155] transition hover:border-[#F43F5E]/40 hover:text-[#F43F5E]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#F43F5E]" />
            Komplain &amp; Retur ({derived.pendingReturnsCount || 0})
          </button>
        </div>
      </div>

      {/* 4 Stat Cards (Rapi, Tidak Overflow / Terpotong) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className={`group flex items-start justify-between gap-3 rounded-2xl border border-[#E2E8F0] border-t-4 ${card.topBorder} bg-white p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BAE6FD] hover:shadow-md`}
            >
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#64748B]">{card.label}</p>
                <p
                  className={`mt-1.5 whitespace-nowrap text-base font-extrabold tracking-tight sm:text-lg ${card.accent}`}
                >
                  <AnimatedCount value={card.value} isCurrency={card.isCurrency} />
                </p>
                <p className="mt-1 truncate text-[11px] text-[#94A3B8]">{card.note}</p>
              </div>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition group-hover:scale-105 ${card.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Chart + Low Stock Widget */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <SalesChart seriesByPeriod={SALES_SERIES_BY_PERIOD} />
        </div>

        <div className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs xl:col-span-4">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#F43F5E]">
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
              Semua →
            </button>
          </div>

          <div className="mt-3.5 flex-1 space-y-2.5">
            {derived.lowStockProducts.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/70 p-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={resolveBouquetImage(item)}
                    alt={item.name}
                    onError={onBouquetImageError}
                    className="h-10 w-10 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-xs font-bold leading-snug text-[#0F172A]" title={item.name}>
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#64748B]">Min {item.minStock} stok</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#FFF1F2] px-2.5 py-1 text-[11px] font-bold text-[#F43F5E]">
                  {item.stock} sisa
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Full-Width Recent Orders Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs">
        <div className="flex items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3.5">
          <div>
            <h3 className="font-display text-base font-extrabold text-[#0F172A]">
              Pesanan Terbaru
            </h3>
            <p className="text-xs text-[#64748B]">
              4 transaksi terakhir yang masuk ke studio
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateAdmin('/admin/orders')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#EFF6FF]"
          >
            Semua Pesanan <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#F1F5F9] text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                <th className="py-3 pr-4">Pesanan</th>
                <th className="py-3 pr-4">Pelanggan</th>
                <th className="py-3 pr-4">Total &amp; Pembayaran</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {orders.slice(0, 4).map((ord) => (
                <tr key={ord.id} className="transition hover:bg-[#F8FAFC]">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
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
                      <div className="min-w-0">
                        <p className="font-extrabold text-[#1E3A8A]">{ord.orderCode}</p>
                        <p className="max-w-[220px] truncate font-medium text-[#0F172A]">
                          {ord.bouquetType}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-bold capitalize text-[#0F172A]">{ord.customerName}</p>
                    <p className="text-[11px] text-[#64748B]">{ord.courier}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <span className="font-extrabold text-[#0F172A]">
                        {formatIDR(ord.totalAmount)}
                      </span>
                      <PaymentStatusBadge status={ord.paymentStatus} />
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 whitespace-nowrap">
                    <OrderStatusBadge
                      status={
                        ord.paymentStatus === 'Menunggu Verifikasi' && ord.status === 'Telah Sampai'
                          ? 'Menunggu Konfirmasi'
                          : ord.status
                      }
                    />
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderModal(ord)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#1E3A8A] transition hover:border-[#1E3A8A] hover:bg-[#EFF6FF]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Order Detail Modal */}
      {selectedOrderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setSelectedOrderModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#F1F5F9] pb-4">
              <div>
                <span className="rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold text-[#1E3A8A]">
                  {selectedOrderModal.orderCode}
                </span>
                <h4 className="font-display mt-2 text-lg font-extrabold text-[#0F172A]">
                  {selectedOrderModal.bouquetType}
                </h4>
                <p className="text-xs text-[#64748B]">
                  Pemesan: <strong>{selectedOrderModal.customerName}</strong> •{' '}
                  {selectedOrderModal.courier}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderModal(null)}
                className="rounded-xl p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-2xl bg-[#F8FAFC] p-3">
                <span className="font-semibold text-[#64748B]">Status Pesanan</span>
                <OrderStatusBadge status={selectedOrderModal.status} />
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F8FAFC] p-3">
                <span className="font-semibold text-[#64748B]">Total &amp; Pembayaran</span>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-[#0F172A]">
                    {formatIDR(selectedOrderModal.totalAmount)}
                  </span>
                  <PaymentStatusBadge status={selectedOrderModal.paymentStatus} />
                </div>
              </div>
              {selectedOrderModal.composition && (
                <div className="rounded-2xl bg-[#F8FAFC] p-3">
                  <p className="font-bold text-[#1E3A8A]">Komposisi Buket</p>
                  <p className="mt-1 leading-relaxed text-[#334155]">
                    {selectedOrderModal.composition}
                  </p>
                </div>
              )}
              {selectedOrderModal.greetingCard && selectedOrderModal.greetingCard !== '-' && (
                <div className="rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-3 text-[#0369A1]">
                  <p className="font-bold">Kartu Ucapan</p>
                  <p className="mt-1 italic">“{selectedOrderModal.greetingCard}”</p>
                </div>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedOrderModal(null)}
                className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-bold text-[#475569] hover:bg-[#F8FAFC]"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedOrderModal(null);
                  navigateAdmin('/admin/orders');
                }}
                className="rounded-xl bg-[#1E3A8A] px-4 py-2 text-xs font-bold text-white hover:bg-[#172554]"
              >
                Kelola di Halaman Pesanan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}