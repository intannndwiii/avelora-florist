import { useMemo, useState } from 'react';
import { BarChart3, Download, Printer, TrendingUp } from 'lucide-react';
import { OrderStatusBadge, PaymentStatusBadge } from '../components/StatusBadge';
import { useAdminData } from '../context/useAdminData';
import { formatIDR } from '../../../lib/formatters';

export default function AdminReportsPage() {
  const { orders, products, derived } = useAdminData();

  const [paymentFilter, setPaymentFilter] = useState('Semua');
  const [methodFilter, setMethodFilter] = useState('Semua');

  const filteredTransactions = useMemo(() => {
    return orders.filter((o) => {
      const matchPay = paymentFilter === 'Semua' || o.paymentStatus === paymentFilter;
      const matchMethod = methodFilter === 'Semua' || o.paymentMethod === methodFilter;
      return matchPay && matchMethod;
    });
  }, [orders, paymentFilter, methodFilter]);

  const reportMetrics = useMemo(() => {
    const settled = filteredTransactions.filter(
      (o) => o.paymentStatus === 'Lunas' && o.status !== 'Dibatalkan'
    );
    const settledTotal = settled.reduce((sum, o) => sum + o.totalAmount, 0);
    const avgOrder = settled.length > 0 ? Math.round(settledTotal / settled.length) : 0;
    return {
      settledCount: settled.length,
      settledTotal,
      avgOrder,
    };
  }, [filteredTransactions]);

  const topProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => (b.soldThisMonth || 0) - (a.soldThisMonth || 0))
        .slice(0, 6),
    [products]
  );

  const handleExportCsv = () => {
    const header = [
      'Kode Order',
      'Waktu',
      'Pelanggan',
      'Buket Custom',
      'Korean Wrap',
      'Metode Pembayaran',
      'Status Bayar',
      'Status Order',
      'Total (IDR)',
    ];
    const rows = filteredTransactions.map((o) => [
      o.orderCode,
      String(o.createdAt || '').replace(/•/g, '-'),
      o.customerName,
      o.bouquetType,
      o.koreanWrap,
      o.paymentMethod,
      o.paymentStatus,
      o.paymentStatus === 'Menunggu Verifikasi' && o.status === 'Telah Sampai'
        ? 'Menunggu Konfirmasi'
        : o.status,
      o.totalAmount,
    ]);
    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'laporan-transaksi-avelora.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Print-only Official Header */}
      <div className="hidden border-b-2 border-[#0F172A] pb-3 print:block">
        <h1 className="font-display text-xl font-extrabold text-[#0F172A]">
          AVELORA Florist &amp; Gift Studio
        </h1>
        <p className="text-xs font-semibold text-[#475569]">
          Laporan Penjualan, Pendapatan, Stok &amp; Transaksi • Dicetak:{' '}
          {new Date().toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
          })}
        </p>
      </div>

      {/* Header + Export Actions */}
      <section className="flex flex-col gap-4 rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between print:hidden">
        <div className="text-left">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Laporan Penjualan, Pendapatan, Stok &amp; Transaksi
          </h2>
          <p className="text-xs text-[#64748B]">
            Filter riwayat transaksi, pantau produk terlaris, stok menipis, serta cetak atau unduh laporan CSV.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F172A]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-4 py-2 text-xs font-bold text-[#0F172A] hover:border-[#1E3A8A]"
          >
            <Printer className="h-3.5 w-3.5" />
            Cetak Laporan
          </button>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E6DDD0] bg-white p-4 text-left shadow-sm">
          <p className="text-xs font-semibold text-[#64748B]">Pendapatan Akumulasi Studio</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
            {formatIDR(derived.totalRevenue)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E6DDD0] bg-white p-4 text-left shadow-sm">
          <p className="text-xs font-semibold text-[#1E3A8A]">Transaksi Lunas (Filter Aktif)</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
            {formatIDR(reportMetrics.settledTotal)}
          </p>
          <p className="mt-0.5 text-[11px] text-[#64748B]">{reportMetrics.settledCount} transaksi</p>
        </div>
        <div className="rounded-xl border border-[#E6DDD0] bg-white p-4 text-left shadow-sm">
          <p className="text-xs font-semibold text-[#64748B]">Rata-rata Nilai Order</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
            {formatIDR(reportMetrics.avgOrder)}
          </p>
        </div>
        <div className="rounded-xl border border-[#FBCFE8] bg-[#FFF8F8] p-4 text-left shadow-sm">
          <p className="text-xs font-semibold text-[#8A3B3B]">Perlu Restok Segera</p>
          <p className="mt-1.5 font-display text-2xl font-bold text-[#8A3B3B]">
            {derived.lowStockCount} item
          </p>
        </div>
      </section>

      {/* Best Selling + Low Stock Report */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#F1EAE0] pb-3">
            <TrendingUp className="h-4 w-4 text-[#1E3A8A]" />
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Komponen &amp; Produk Terlaris
            </h3>
          </div>
          <div className="mt-3 space-y-2.5">
            {topProducts.slice(0, 6).map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/70 px-3.5 py-2.5 text-xs"
              >
                <div className="text-left">
                  <p className="font-bold text-[#0F172A]">
                    #{idx + 1} {item.name}
                  </p>
                  <p className="text-[11px] text-[#64748B]">{item.category}</p>
                </div>
                <span className="rounded-full bg-[#EDF3EA] px-2.5 py-1 text-[11px] font-bold text-[#0F172A]">
                  {item.soldThisMonth || 0} terjual
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#F1EAE0] pb-3">
            <BarChart3 className="h-4 w-4 text-[#8A3B3B]" />
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Laporan Stok Menipis
            </h3>
          </div>
          <div className="mt-3 space-y-2.5">
            {derived.lowStockProducts.length === 0 ? (
              <p className="rounded-xl bg-[#EDF3EA] p-4 text-xs font-semibold text-[#0F172A]">
                Semua stok komponen berada di atas batas minimum.
              </p>
            ) : (
              derived.lowStockProducts.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-[#FBCFE8] bg-[#FFF8F8] px-3.5 py-2.5 text-xs"
                >
                  <div className="text-left">
                    <p className="font-bold text-[#0F172A]">{item.name}</p>
                    <p className="text-[11px] text-[#64748B]">
                      Min. {item.minStock} {item.unit}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FBCFE8] px-2.5 py-1 text-[11px] font-bold text-[#0F172A]">
                    Sisa {item.stock}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Transaction History */}
      <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#F1EAE0] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-left text-xl font-bold text-[#0F172A]">
            Riwayat Transaksi Studio
          </h3>
          <div className="flex flex-wrap gap-2 print:hidden">
            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A]"
            >
              <option value="Semua">Semua Metode</option>
              <option value="QRIS">QRIS</option>
              <option value="Transfer BCA">Transfer BCA</option>
              <option value="Transfer Mandiri">Transfer Mandiri</option>
            </select>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A]"
            >
              <option value="Semua">Semua Status Bayar</option>
              <option value="Lunas">Lunas</option>
              <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                <th className="rounded-tl-xl px-3.5 py-3">Kode</th>
                <th className="px-3.5 py-3">Tanggal</th>
                <th className="px-3.5 py-3">Pelanggan</th>
                <th className="px-3.5 py-3">Metode</th>
                <th className="px-3.5 py-3">Status Bayar</th>
                <th className="px-3.5 py-3">Status Order</th>
                <th className="rounded-tr-xl px-3.5 py-3 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3ECE2]">
              {filteredTransactions.map((trx) => (
                <tr key={trx.id} className="hover:bg-[#F8FAFC]/60">
                  <td className="px-3.5 py-3 whitespace-nowrap font-bold text-[#0F172A]">
                    {trx.orderCode}
                  </td>
                  <td className="px-3.5 py-3 whitespace-nowrap text-[#64748B]">{trx.createdAt}</td>
                  <td className="px-3.5 py-3 font-semibold capitalize text-[#0F172A]">
                    {trx.customerName}
                  </td>
                  <td className="px-3.5 py-3 text-[#495345]">{trx.paymentMethod}</td>
                  <td className="px-3.5 py-3">
                    <PaymentStatusBadge status={trx.paymentStatus} />
                  </td>
                  <td className="px-3.5 py-3">
                    <OrderStatusBadge
                      status={
                        trx.paymentStatus === 'Menunggu Verifikasi' && trx.status === 'Telah Sampai'
                          ? 'Menunggu Konfirmasi'
                          : trx.status
                      }
                    />
                  </td>
                  <td className="px-3.5 py-3 text-right font-bold text-[#0F172A]">
                    {formatIDR(trx.totalAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
