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
    return (
      <div className="py-12 text-center text-sm font-medium text-slate-500">
        Memuat dashboard kasir...
      </div>
    );
  }

  const stats = data?.stats || {};
  const paymentSummary = data?.paymentSummary || [];
  const chartData = data?.chartData || [];
  const recentSales = data?.recentSales || [];
  const maxRev = Math.max(1, ...chartData.map((c) => c.revenue));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#0F172A]">
            Dashboard Kasir
          </h1>
          <p className="text-sm text-slate-500">
            Ringkasan transaksi dan performa penjualan hari ini
          </p>
        </div>
        <Link
          href="/kasir/pos"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1E3A8A] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0F172A]"
        >
          <ShoppingCart className="h-4 w-4" />
          Buka Transaksi POS
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Transaksi Hari Ini</span>
            <Receipt className="h-4 w-4 text-[#2563EB]" />
          </div>
          <p className="text-2xl font-extrabold text-[#0F172A]">
            {stats.totalTransactions || 0}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Pendapatan Hari Ini</span>
            <Wallet className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-xl font-extrabold text-[#0F172A]">
            {formatRp(stats.totalRevenue)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Produk Terjual</span>
            <PackageCheck className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-[#0F172A]">
            {stats.totalItemsSold || 0}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Transaksi Berhasil</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-700">
            {stats.completedCount || 0}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Dibatalkan</span>
            <XCircle className="h-4 w-4 text-rose-500" />
          </div>
          <p className="text-2xl font-extrabold text-rose-600">
            {stats.cancelledCount || 0}
          </p>
        </div>
      </div>

      {/* Chart & Payment Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
          <h2 className="mb-4 text-base font-bold text-[#0F172A]">
            Grafik Penjualan (7 Hari Terakhir)
          </h2>
          {chartData.length === 0 ? (
            <div className="flex h-48 items-center justify-center text-sm text-slate-400">
              Belum ada data penjualan 7 hari terakhir
            </div>
          ) : (
            <div className="flex h-48 items-end gap-3 pt-4">
              {chartData.map((d) => {
                const heightPct = Math.max(8, Math.round((d.revenue / maxRev) * 100));
                return (
                  <div key={d.day} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-600">
                      {formatRp(d.revenue).replace('Rp ', '')}
                    </span>
                    <div className="flex h-32 w-full items-end overflow-hidden rounded-t-lg bg-blue-50">
                      <div
                        className="w-full rounded-t-lg bg-[#2563EB] transition-all"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-slate-500">{d.day.slice(5)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-[#2563EB]" />
            <h2 className="text-base font-bold text-[#0F172A]">
              Metode Pembayaran Hari Ini
            </h2>
          </div>
          {paymentSummary.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              Belum ada transaksi hari ini
            </p>
          ) : (
            <div className="space-y-3">
              {paymentSummary.map((pm) => (
                <div
                  key={pm.paymentMethod}
                  className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/50 p-3"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1E3A8A]">{pm.paymentMethod}</p>
                    <p className="text-xs text-slate-500">{pm.count} transaksi</p>
                  </div>
                  <p className="text-sm font-extrabold text-[#0F172A]">
                    {formatRp(pm.total)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-bold text-[#0F172A]">
            Daftar Transaksi Terbaru
          </h2>
          <Link
            href="/kasir/riwayat"
            className="text-xs font-bold text-[#2563EB] hover:underline"
          >
            Lihat Semua
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">No. Invoice</th>
                <th className="px-5 py-3">Metode</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentSales.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-400">
                    Belum ada transaksi
                  </td>
                </tr>
              ) : (
                recentSales.map((s) => (
                  <tr key={s.id} className="hover:bg-blue-50/40">
                    <td className="px-5 py-3 font-bold text-[#1E3A8A]">{s.invoiceNo}</td>
                    <td className="px-5 py-3 text-slate-600">{s.paymentMethod}</td>
                    <td className="px-5 py-3 font-extrabold text-[#0F172A]">
                      {formatRp(s.total)}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          s.status === 'COMPLETED'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {s.status === 'COMPLETED' ? 'Berhasil' : 'Dibatalkan'}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500">{s.createdAt}</td>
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