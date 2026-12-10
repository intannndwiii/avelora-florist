'use client';

import { useEffect, useState } from 'react';
import {
  Package,
  Tags,
  Truck,
  Users,
  Boxes,
  ArrowDownToLine,
  ArrowUpFromLine,
  Receipt,
  Wallet,
  AlertTriangle,
} from 'lucide-react';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [period, setPeriod] = useState('daily');

  useEffect(() => {
    fetch(`/api/admin/dashboard?period=${period}`)
      .then((r) => r.json())
      .then(setData);
  }, [period]);

  if (!data) return <div className="py-12 text-center text-sm text-stone-500">Memuat dashboard admin...</div>;

  const s = data.summary || {};
  const maxRev = Math.max(1, ...(data.salesChart || []).map((c) => c.revenue));
  const maxStock = Math.max(1, ...(data.stockChart || []).map((c) => c.stock));

  const cards = [
    { label: 'Total Produk', val: s.totalProducts, icon: Package },
    { label: 'Total Kategori', val: s.totalCategories, icon: Tags },
    { label: 'Total Supplier', val: s.totalSuppliers, icon: Truck },
    { label: 'Total Pengguna', val: s.totalUsers, icon: Users },
    { label: 'Total Stok Barang', val: s.totalStock, icon: Boxes },
    { label: 'Total Barang Masuk', val: s.totalStockIn, icon: ArrowDownToLine },
    { label: 'Total Barang Keluar', val: s.totalStockOut, icon: ArrowUpFromLine },
    { label: 'Transaksi Penjualan', val: s.totalSales, icon: Receipt },
    { label: 'Total Pendapatan', val: formatRp(s.totalRevenue), icon: Wallet },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Dashboard Admin</h1>
          <p className="text-sm text-stone-500">Ringkasan seluruh aktivitas toko, stok, dan penjualan</p>
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
        >
          <option value="daily">Grafik Harian</option>
          <option value="weekly">Grafik Mingguan</option>
          <option value="monthly">Grafik Bulanan</option>
        </select>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
              <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                <span>{c.label}</span>
                <Icon className="w-4 h-4 text-rose-500" />
              </div>
              <p className="text-xl font-bold text-stone-800">{c.val}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <h2 className="font-semibold text-stone-800 mb-4">Grafik Penjualan ({period})</h2>
          {(data.salesChart || []).length === 0 ? (
            <p className="text-sm text-stone-400 py-12 text-center">Belum ada data penjualan</p>
          ) : (
            <div className="h-48 flex items-end gap-2 pt-4">
              {data.salesChart.map((d) => (
                <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-stone-100 rounded-t-lg h-36 flex items-end overflow-hidden">
                    <div
                      className="w-full bg-rose-500 rounded-t-lg"
                      style={{ height: `${Math.max(8, Math.round((d.revenue / maxRev) * 100))}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-stone-500 truncate max-w-full">{d.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <h2 className="font-semibold text-stone-800 mb-4">Grafik Stok per Kategori</h2>
          <div className="space-y-3">
            {(data.stockChart || []).map((c) => (
              <div key={c.category} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-stone-700">{c.category}</span>
                  <span className="text-stone-500">{c.stock} unit</span>
                </div>
                <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${Math.max(4, Math.round((c.stock / maxStock) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-5">
          <h2 className="font-semibold text-stone-800 mb-3">Produk Terlaris</h2>
          <div className="space-y-2.5 text-sm">
            {(data.topProducts || []).length === 0 ? (
              <p className="text-stone-400 text-xs">Belum ada data</p>
            ) : (
              data.topProducts.map((p, i) => (
                <div key={i} className="flex justify-between items-center border-b border-stone-100 pb-2">
                  <span className="font-medium text-stone-700 truncate">{p.productName}</span>
                  <span className="text-xs font-semibold text-rose-600">{p.totalQty} terjual</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-5">
          <h2 className="font-semibold text-stone-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Produk Stok Menipis
          </h2>
          <div className="space-y-2.5 text-sm">
            {(data.lowStockProducts || []).length === 0 ? (
              <p className="text-emerald-600 text-xs">Semua stok aman</p>
            ) : (
              data.lowStockProducts.map((p) => (
                <div key={p.id} className="flex justify-between items-center border-b border-stone-100 pb-2">
                  <span className="font-medium text-stone-700 truncate">{p.name}</span>
                  <span className="text-xs font-semibold text-amber-600">
                    {p.stock} / min {p.minStock}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-5">
          <h2 className="font-semibold text-stone-800 mb-3">Aktivitas Terbaru Pengguna</h2>
          <div className="space-y-2 text-xs">
            {(data.recentActivities || []).map((a) => (
              <div key={a.id} className="border-b border-stone-100 pb-2">
                <p className="font-medium text-stone-800">
                  {a.userName} <span className="text-stone-400">({a.action})</span>
                </p>
                <p className="text-stone-500">{a.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
