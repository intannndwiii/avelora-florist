'use client';

import { useEffect, useState } from 'react';
import { Printer, Download } from 'lucide-react';

export default function AdminLaporanPage() {
  const [type, setType] = useState('sales');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const p = new URLSearchParams({ type });
    if (dateFrom) p.set('dateFrom', dateFrom);
    if (dateTo) p.set('dateTo', dateTo);
    fetch(`/api/admin/reports?${p.toString()}`)
      .then((r) => r.json())
      .then((d) => setRows(d.rows || []));
  }, [type, dateFrom, dateTo]);

  function exportCsv() {
    if (!rows.length) return;
    const headers = Object.keys(rows[0]);
    const csv = [headers.join(','), ...rows.map((r) => headers.map((h) => `"${r[h] ?? ''}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-${type}.csv`;
    a.click();
  }

  const headers = rows.length ? Object.keys(rows[0]) : [];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Laporan Sistem</h1>
          <p className="text-sm text-stone-500">Laporan inventaris, stok, penjualan, keuntungan kotor, dan ekspor data</p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button onClick={() => window.print()} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm font-medium">
            <Printer className="w-4 h-4" />
            PDF / Cetak
          </button>
          <button onClick={exportCsv} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium">
            <Download className="w-4 h-4" />
            Ekspor Excel (CSV)
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 print:hidden">
        <select value={type} onChange={(e) => setType(e.target.value)} className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm">
          <option value="sales">Laporan Penjualan</option>
          <option value="gross_profit">Laporan Keuntungan Kotor</option>
          <option value="inventory">Laporan Inventaris & Stok</option>
          <option value="stock_in">Laporan Barang Masuk</option>
          <option value="stock_out">Laporan Barang Keluar</option>
          <option value="unsold">Laporan Produk Tidak Laku</option>
        </select>
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm" />
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                {headers.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {rows.length === 0 ? (
                <tr><td colSpan={Math.max(1, headers.length)} className="px-5 py-8 text-center text-stone-400">Tidak ada data</td></tr>
              ) : (
                rows.map((r, idx) => (
                  <tr key={idx}>
                    {headers.map((h) => <td key={h} className="px-4 py-3 text-stone-700">{String(r[h] ?? '-')}</td>)}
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
