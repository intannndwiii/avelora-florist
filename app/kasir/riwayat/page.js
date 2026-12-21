'use client';

import { useEffect, useState } from 'react';
import { Search, Printer, ChevronLeft, ChevronRight } from 'lucide-react';
import ReceiptModal from '@/components/kasir/ReceiptModal';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

function formatWIBDateTime(value) {
  if (!value) return '-';
  const raw = String(value).trim();
  const isoCandidate = raw.includes('T')
    ? raw
    : raw.replace(' ', 'T') + (raw.endsWith('Z') ? '' : 'Z');
  const parsed = new Date(isoCandidate);
  if (Number.isNaN(parsed.getTime())) return raw;
  return (
    new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(parsed) + ' WIB'
  );
}

export default function RiwayatTransaksiPage() {
  const [sales, setSales] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [q, setQ] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);
  const [receiptData, setReceiptData] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page) });
    if (q) params.set('q', q);
    if (dateFrom) params.set('dateFrom', dateFrom);
    if (dateTo) params.set('dateTo', dateTo);

    fetch(`/api/sales?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => {
        setSales(d.sales || []);
        if (d.pagination) setPagination(d.pagination);
      });
  }, [q, dateFrom, dateTo, page]);

  async function openReceipt(id) {
    const res = await fetch(`/api/sales/${id}`);
    const data = await res.json();
    if (res.ok) {
      setReceiptData(data);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Riwayat Transaksi</h1>
        <p className="text-sm text-stone-500">Daftar transaksi penjualan yang Anda proses</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => {
              setPage(1);
              setQ(e.target.value);
            }}
            placeholder="Cari nomor transaksi (INV-...)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm"
          />
        </div>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => {
            setPage(1);
            setDateFrom(e.target.value);
          }}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => {
            setPage(1);
            setDateTo(e.target.value);
          }}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm"
        />
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">No. Invoice</th>
                <th className="px-5 py-3">Tanggal</th>
                <th className="px-5 py-3">Metode</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {sales.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-stone-400">
                    Tidak ada transaksi ditemukan
                  </td>
                </tr>
              ) : (
                sales.map((s) => (
                  <tr key={s.id} className="hover:bg-stone-50/60">
                    <td className="px-5 py-3 font-medium text-stone-800">{s.invoiceNo}</td>
                    <td className="px-5 py-3 text-stone-500 text-xs whitespace-nowrap">
                      {formatWIBDateTime(s.createdAt)}
                    </td>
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
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => openReceipt(s.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Struk
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
          <span>
            Halaman {pagination.page} dari {pagination.totalPages} ({pagination.total} transaksi)
          </span>
          <div className="flex items-center gap-1">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="p-1.5 rounded-lg border border-stone-200 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="p-1.5 rounded-lg border border-stone-200 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <ReceiptModal data={receiptData} onClose={() => setReceiptData(null)} />
    </div>
  );
}
