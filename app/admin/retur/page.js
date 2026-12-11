'use client';

import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

export default function AdminReturPage() {
  const [returns, setReturns] = useState([]);

  async function load() {
    const res = await fetch('/api/admin/returns');
    const d = await res.json();
    setReturns(d.returns || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function processReturn(returnId, status) {
    const restoreStock = status === 'APPROVED' ? confirm('Kembalikan stok untuk barang yang kondisinya BAIK?') : false;
    await fetch('/api/admin/returns', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ returnId, status, restoreStock }),
    });
    load();
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Manajemen Retur</h1>
        <p className="text-sm text-stone-500">Setujui atau tolak pengajuan retur dari kasir</p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-3">No. Invoice</th>
              <th className="px-5 py-3">Kasir</th>
              <th className="px-5 py-3">Barang</th>
              <th className="px-5 py-3">Alasan</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {returns.length === 0 ? (
              <tr><td colSpan={6} className="px-5 py-8 text-center text-stone-400">Belum ada pengajuan retur</td></tr>
            ) : (
              returns.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-3 font-medium">{r.invoiceNo}</td>
                  <td className="px-5 py-3 text-stone-600">{r.cashierName}</td>
                  <td className="px-5 py-3 text-xs">{r.items?.map((i) => `${i.productName} (${i.quantity} - ${i.condition})`).join(', ')}</td>
                  <td className="px-5 py-3 text-stone-600">{r.reason}</td>
                  <td className="px-5 py-3 text-xs font-medium">{r.status}</td>
                  <td className="px-5 py-3 text-right space-x-1">
                    {r.status === 'PENDING' && (
                      <>
                        <button onClick={() => processReturn(r.id, 'APPROVED')} className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700"><Check className="w-4 h-4" /></button>
                        <button onClick={() => processReturn(r.id, 'REJECTED')} className="p-1.5 rounded-lg bg-red-50 text-red-700"><X className="w-4 h-4" /></button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
