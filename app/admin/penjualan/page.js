'use client';

import { useEffect, useState } from 'react';
import { Search, XCircle, Printer } from 'lucide-react';
import ReceiptModal from '@/components/kasir/ReceiptModal';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function AdminPenjualanPage() {
  const [sales, setSales] = useState([]);
  const [cashiers, setCashiers] = useState([]);
  const [q, setQ] = useState('');
  const [cashierId, setCashierId] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [receiptData, setReceiptData] = useState(null);

  async function load() {
    const p = new URLSearchParams();
    if (q) p.set('q', q);
    if (cashierId) p.set('cashierId', cashierId);
    if (dateFrom) p.set('dateFrom', dateFrom);
    if (dateTo) p.set('dateTo', dateTo);
    const res = await fetch(`/api/admin/sales?${p.toString()}`);
    const d = await res.json();
    setSales(d.sales || []);
    setCashiers(d.cashiers || []);
  }

  useEffect(() => {
    load();
  }, [q, cashierId, dateFrom, dateTo]);

  async function cancelSale(saleId) {
    if (!confirm('Batalkan transaksi ini? Stok barang akan dikembalikan.')) return;
    const res = await fetch('/api/admin/sales', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ saleId, action: 'cancel' }),
    });
    if (res.ok) load();
  }

  async function openReceipt(id) {
    const res = await fetch(`/api/sales/${id}`);
    const data = await res.json();
    if (res.ok) setReceiptData(data);
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Penjualan</h1>
        <p className="text-sm text-stone-500">Pantau seluruh transaksi penjualan, filter kasir, dan pembatalan transaksi</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari No. Invoice..." className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-stone-300 text-sm" />
        </div>
        <select value={cashierId} onChange={(e) => setCashierId(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-stone-300 text-sm">
          <option value="">Semua Kasir</option>
          {cashiers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-stone-300 text-sm" />
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-stone-300 text-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">No. Invoice</th>
              <th className="px-5 py-3">Kasir</th>
              <th className="px-5 py-3">Metode</th>
              <th className="px-5 py-3">Total</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {sales.map((s) => (
              <tr key={s.id}>
                <td className="px-5 py-3 font-medium">{s.invoiceNo}</td>
                <td className="px-5 py-3 text-stone-600">{s.cashierName}</td>
                <td className="px-5 py-3 text-stone-600">{s.paymentMethod}</td>
                <td className="px-5 py-3 font-semibold">{formatRp(s.total)}</td>
                <td className="px-5 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {s.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right space-x-1">
                  <button onClick={() => openReceipt(s.id)} className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-600"><Printer className="w-4 h-4" /></button>
                  {s.status === 'COMPLETED' && (
                    <button onClick={() => cancelSale(s.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600" title="Batalkan Transaksi">
                      <XCircle className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ReceiptModal data={receiptData} onClose={() => setReceiptData(null)} />
    </div>
  );
}
