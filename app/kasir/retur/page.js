'use client';

import { useEffect, useState } from 'react';
import { Search, RotateCcw, Send } from 'lucide-react';

export default function ReturPenjualanPage() {
  const [returns, setReturns] = useState([]);
  const [invoiceNo, setInvoiceNo] = useState('');
  const [saleData, setSaleData] = useState(null);
  const [selectedItems, setSelectedItems] = useState({});
  const [reason, setReason] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadReturns() {
    const res = await fetch('/api/returns');
    const data = await res.json();
    setReturns(data.returns || []);
  }

  useEffect(() => {
    loadReturns();
  }, []);

  async function findSale(e) {
    e.preventDefault();
    setMsg(null);
    setSaleData(null);
    setSelectedItems({});
    if (!invoiceNo.trim()) return;

    const res = await fetch(`/api/sales/${encodeURIComponent(invoiceNo.trim())}`);
    const data = await res.json();
    if (!res.ok) {
      setMsg({ type: 'error', text: data.error || 'Transaksi tidak ditemukan' });
      return;
    }
    setSaleData(data);
  }

  async function submitReturn(e) {
    e.preventDefault();
    setMsg(null);
    const items = Object.values(selectedItems).filter((i) => i.checked && i.quantity > 0);
    if (items.length === 0) {
      setMsg({ type: 'error', text: 'Pilih minimal satu barang yang akan diretur.' });
      return;
    }
    if (!reason.trim()) {
      setMsg({ type: 'error', text: 'Alasan retur wajib diisi.' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/returns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceNo: saleData.sale.invoiceNo,
          items,
          reason,
          photoUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ type: 'error', text: data.error || 'Gagal mengajukan retur' });
      } else {
        setMsg({ type: 'success', text: 'Pengajuan retur berhasil dikirim ke Admin.' });
        setSaleData(null);
        setInvoiceNo('');
        setReason('');
        setPhotoUrl('');
        setSelectedItems({});
        loadReturns();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Retur Penjualan</h1>
        <p className="text-sm text-stone-500">Ajukan pengembalian barang dan pantau status persetujuan</p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm p-5 space-y-4">
        <h2 className="font-semibold text-stone-800 flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-rose-600" />
          Buat Pengajuan Retur Baru
        </h2>

        {msg && (
          <div
            className={`p-3 rounded-xl text-xs font-medium ${
              msg.type === 'error'
                ? 'bg-red-50 text-red-700 border border-red-200'
                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}
          >
            {msg.text}
          </div>
        )}

        <form onSubmit={findSale} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              placeholder="Masukkan nomor transaksi (contoh: INV-20261207-1234)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-900 text-white text-sm font-medium"
          >
            Cari Transaksi
          </button>
        </form>

        {saleData && (
          <form onSubmit={submitReturn} className="space-y-4 pt-3 border-t border-stone-200">
            <div className="text-sm font-medium text-stone-700">
              Pilih Barang dari {saleData.sale.invoiceNo}:
            </div>
            <div className="space-y-2">
              {saleData.items.map((item) => {
                const state = selectedItems[item.productId] || {
                  checked: false,
                  productId: item.productId,
                  productName: item.productName,
                  quantity: 1,
                  condition: 'BAIK',
                };
                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-stone-50 border border-stone-200"
                  >
                    <label className="flex items-center gap-2.5 text-sm font-medium text-stone-800">
                      <input
                        type="checkbox"
                        checked={state.checked}
                        onChange={(e) =>
                          setSelectedItems((prev) => ({
                            ...prev,
                            [item.productId]: { ...state, checked: e.target.checked },
                          }))
                        }
                        className="rounded border-stone-300 text-rose-600"
                      />
                      {item.productName} (Beli: {item.quantity})
                    </label>
                    {state.checked && (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          max={item.quantity}
                          value={state.quantity}
                          onChange={(e) =>
                            setSelectedItems((prev) => ({
                              ...prev,
                              [item.productId]: { ...state, quantity: Number(e.target.value) },
                            }))
                          }
                          className="w-16 px-2 py-1 rounded-lg border border-stone-300 text-xs"
                        />
                        <select
                          value={state.condition}
                          onChange={(e) =>
                            setSelectedItems((prev) => ({
                              ...prev,
                              [item.productId]: { ...state, condition: e.target.value },
                            }))
                          }
                          className="px-2 py-1 rounded-lg border border-stone-300 text-xs"
                        >
                          <option value="BAIK">Kondisi Baik</option>
                          <option value="RUSAK">Kondisi Rusak</option>
                        </select>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">Alasan Retur</label>
                <input
                  type="text"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Contoh: Bunga layu / salah varian"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  Link Foto Kondisi Barang (Opsional)
                </label>
                <input
                  type="text"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium"
            >
              <Send className="w-4 h-4" />
              {loading ? 'Mengirim...' : 'Kirim Pengajuan Retur'}
            </button>
          </form>
        )}
      </div>

      {/* Return History */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200">
          <h2 className="font-semibold text-stone-800">Riwayat Pengajuan Retur</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">No. Invoice</th>
                <th className="px-5 py-3">Barang</th>
                <th className="px-5 py-3">Alasan</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {returns.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-stone-400">
                    Belum ada pengajuan retur
                  </td>
                </tr>
              ) : (
                returns.map((r) => (
                  <tr key={r.id}>
                    <td className="px-5 py-3 font-medium text-stone-800">{r.invoiceNo}</td>
                    <td className="px-5 py-3 text-xs text-stone-600">
                      {r.items?.map((i) => `${i.productName} (${i.quantity})`).join(', ')}
                    </td>
                    <td className="px-5 py-3 text-stone-600">{r.reason}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          r.status === 'APPROVED'
                            ? 'bg-emerald-100 text-emerald-700'
                            : r.status === 'REJECTED'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-xs text-stone-500">{r.createdAt}</td>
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
