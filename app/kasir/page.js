'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Receipt,
  Wallet,
  PackageCheck,
  CheckCircle2,
  XCircle,
  ShoppingCart,
  ArrowRight,
  CreditCard,
} from 'lucide-react';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function KasirDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/kasir/dashboard')
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="py-12 text-center text-stone-500 text-sm">Memuat dashboard kasir...</div>;
  }

  const stats = data?.stats || {};
  const paymentSummary = data?.paymentSummary || [];
  const chartData = data?.chartData || [];
  const recentSales = data?.recentSales || [];
  const maxRev = Math.max(1, ...chartData.map((c) => c.revenue));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Dashboard Kasir</h1>
          <p className="text-sm text-stone-500">Ringkasan transaksi dan performa penjualan hari ini</p>
        </div>
        <Link
          href="/kasir/pos"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium transition shadow-sm"
        >
          <ShoppingCart className="w-4 h-4" />
          Buka Transaksi POS
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 text-xs font-medium mb-2">
            <span>Transaksi Hari Ini</span>
            <Receipt className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-bold text-stone-800">{stats.totalTransactions || 0}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 text-xs font-medium mb-2">
            <span>Pendapatan Hari Ini</span>
            <Wallet className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-xl font-bold text-stone-800">{formatRp(stats.totalRevenue)}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 text-xs font-medium mb-2">
            <span>Produk Terjual</span>
            <PackageCheck className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold text-stone-800">{stats.totalItemsSold || 0}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 text-xs font-medium mb-2">
            <span>Transaksi Berhasil</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-700">{stats.completedCount || 0}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 text-xs font-medium mb-2">
            <span>Dibatalkan</span>
            <XCircle className="w-4 h-4 text-red-500" />
          </div>
          <p className="text-2xl font-bold text-red-600">{stats.cancelledCount || 0}</p>
        </div>
      </div>

      {/* Chart & Payment Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <h2 className="text-base font-semibold text-stone-800 mb-4">Grafik Penjualan (7 Hari Terakhir)</h2>
          {chartData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-stone-400 text-sm">
              Belum ada data penjualan 7 hari terakhir
            </div>
          ) : (
            <div className="h-48 flex items-end gap-3 pt-4">
              {chartData.map((d) => {
                const heightPct = Math.max(8, Math.round((d.revenue / maxRev) * 100));
                return (
                  <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                    <span className="text-[11px] font-medium text-stone-600">
                      {formatRp(d.revenue).replace('Rp ', '')}
                    </span>
                    <div className="w-full bg-stone-100 rounded-t-lg h-32 flex items-end overflow-hidden">
                      <div
                        className="w-full bg-rose-500 rounded-t-lg transition-all"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-stone-500">{d.day.slice(5)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-4 h-4 text-rose-600" />
            <h2 className="text-base font-semibold text-stone-800">Metode Pembayaran Hari Ini</h2>
          </div>
          {paymentSummary.length === 0 ? (
            <p className="text-sm text-stone-400 py-8 text-center">Belum ada transaksi hari ini</p>
          ) : (
            <div className="space-y-3">
              {paymentSummary.map((pm) => (
                <div
                  key={pm.paymentMethod}
                  className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200/60"
                >
                  <div>
                    <p className="text-sm font-semibold text-stone-800">{pm.paymentMethod}</p>
                    <p className="text-xs text-stone-500">{pm.count} transaksi</p>
                  </div>
                  <p className="text-sm font-bold text-stone-800">{formatRp(pm.total)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-base font-semibold text-stone-800">Daftar Transaksi Terbaru</h2>
          <Link href="/kasir/riwayat" className="text-xs font-medium text-rose-600 hover:underline">
            Lihat Semua
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">No. Invoice</th>
                <th className="px-5 py-3">Metode</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {recentSales.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-stone-400">
                    Belum ada transaksi
                  </td>
                </tr>
              ) : (
                recentSales.map((s) => (
                  <tr key={s.id} className="hover:bg-stone-50/60">
                    <td className="px-5 py-3 font-medium text-stone-800">{s.invoiceNo}</td>
                    <td className="px-5 py-3 text-stone-600">{s.paymentMethod}</td>
                    <td className="px-5 py-3 font-semibold text-stone-800">{formatRp(s.total)}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          s.status === 'COMPLETED'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {s.status === 'COMPLETED' ? 'Berhasil' : 'Dibatalkan'}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-stone-500 text-xs">{s.createdAt}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
