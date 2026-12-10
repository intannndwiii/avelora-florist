'use client';

import { useEffect, useState } from 'react';
import { Printer, BarChart3 } from 'lucide-react';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function LaporanKasirPage() {
  const [data, setData] = useState(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (dateFrom) params.set('dateFrom', dateFrom);
    if (dateTo) params.set('dateTo', dateTo);
    fetch(`/api/kasir/reports?${params.toString()}`)
      .then((r) => r.json())
      .then(setData);
  }, [dateFrom, dateTo]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Laporan Penjualan Kasir</h1>
          <p className="text-sm text-stone-500">Ringkasan transaksi dan produk terlaris Anda</p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-sm font-medium text-stone-700 print:hidden"
        >
          <Printer className="w-4 h-4" />
          Cetak Laporan
        </button>
      </div>

      <div className="flex flex-wrap gap-3 print:hidden">
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <p className="text-xs font-medium text-stone-500">Total Transaksi Berhasil</p>
          <p className="text-3xl font-bold text-stone-800 mt-1">
            {data?.summary?.totalTransactions || 0}
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <p className="text-xs font-medium text-stone-500">Total Pendapatan Pribadi</p>
          <p className="text-3xl font-bold text-rose-600 mt-1">
            {formatRp(data?.summary?.totalRevenue)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-200 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-rose-600" />
            <h2 className="font-semibold text-stone-800">Produk Paling Banyak Dijual</h2>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Qty</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {(data?.topProducts || []).length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-6 text-center text-stone-400">
                    Belum ada data
                  </td>
                </tr>
              ) : (
                data.topProducts.map((p, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3 font-medium text-stone-800">{p.productName}</td>
                    <td className="px-5 py-3">{p.totalQty}</td>
                    <td className="px-5 py-3 text-right font-semibold">{formatRp(p.totalAmount)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-200">
            <h2 className="font-semibold text-stone-800">Ringkasan Metode Pembayaran</h2>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">Metode</th>
                <th className="px-5 py-3">Transaksi</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {(data?.byPayment || []).length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-6 text-center text-stone-400">
                    Belum ada data
                  </td>
                </tr>
              ) : (
                data.byPayment.map((pm, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3 font-medium text-stone-800">{pm.paymentMethod}</td>
                    <td className="px-5 py-3">{pm.count}</td>
                    <td className="px-5 py-3 text-right font-semibold">{formatRp(pm.total)}</td>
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
