import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownCircle,
  ArrowUpCircle,
  Boxes,
  History,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { onBouquetImageError, resolveBouquetImage } from '../../../lib/bouquetImages';

export default function AdminInventoryPage() {
  const { products, stockMovements, recordStockMovement } = useAdminData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLowOnly, setFilterLowOnly] = useState(false);

  const [adjustModal, setAdjustModal] = useState(null); // { product, defaultType }
  const [moveType, setMoveType] = useState('Masuk');
  const [qty, setQty] = useState(10);
  const [note, setNote] = useState('');

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      !searchTerm.trim() ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLow = !filterLowOnly || p.stock <= p.minStock;
    return matchesSearch && matchesLow;
  });

  const lowStockCount = products.filter((p) => p.stock <= p.minStock).length;
  const totalUnits = products.reduce((sum, p) => sum + (p.stock || 0), 0);

  const openAdjustModal = (product, defaultType = 'Masuk') => {
    setAdjustModal(product);
    setMoveType(defaultType);
    setQty(defaultType === 'Masuk' ? 15 : 2);
    setNote(defaultType === 'Masuk' ? 'Restok tambahan studio' : 'Sortir tangkai layu / rusak');
  };

  const handleSaveMovement = (e) => {
    e.preventDefault();
    if (!adjustModal || qty <= 0) return;
    recordStockMovement({
      productId: adjustModal.id,
      type: moveType,
      qty: Number(qty),
      note,
    });
    setAdjustModal(null);
  };

  return (
    <div className="space-y-6">
      {/* Header & Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex items-center justify-between rounded-3xl border border-[#BAE6FD] bg-white p-5 shadow-xs">
          <div>
            <p className="text-xs font-bold text-[#64748B]">Total Unit Stok Studio</p>
            <p className="mt-1 text-2xl font-extrabold text-[#1E3A8A]">
              {totalUnits.toLocaleString('id-ID')} unit
            </p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1E3A8A]">
            <Boxes className="h-5 w-5" />
          </span>
        </div>

        <div className="flex items-center justify-between rounded-3xl border border-[#FBCFE8] bg-white p-5 shadow-xs">
          <div>
            <p className="text-xs font-bold text-[#64748B]">Perlu Restok (Menipis)</p>
            <p className="mt-1 text-2xl font-extrabold text-[#F43F5E]">{lowStockCount} item</p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F3] text-[#F43F5E]">
            <AlertTriangle className="h-5 w-5" />
          </span>
        </div>

        <div className="flex items-center justify-between rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div>
            <p className="text-xs font-bold text-[#64748B]">Riwayat Pergerakan Tercatat</p>
            <p className="mt-1 text-2xl font-extrabold text-[#0F172A]">
              {stockMovements.length} log
            </p>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0F9FF] text-[#172554]">
            <History className="h-5 w-5" />
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#172554]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari SKU atau nama bahan..."
            className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-xs font-medium text-[#0F172A] outline-none focus:border-[#172554]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterLowOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
              filterLowOnly
                ? 'bg-[#F43F5E] text-white'
                : 'border border-[#FBCFE8] bg-[#FFF1F2] text-[#F43F5E]'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            {filterLowOnly ? 'Menampilkan Stok Menipis Saja' : 'Filter Stok Menipis'}
          </button>

          {products[0] && (
            <button
              type="button"
              onClick={() => openAdjustModal(products[0], 'Masuk')}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#172554] px-4 py-2 text-xs font-extrabold text-white shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Stok
            </button>
          )}
        </div>
      </div>

      {/* Live Inventory Table */}
      <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-5 py-3.5">Produk &amp; SKU</th>
                <th className="px-4 py-3.5">Kategori</th>
                <th className="px-4 py-3.5">Stok Tersedia</th>
                <th className="px-4 py-3.5">Batas Min.</th>
                <th className="px-5 py-3.5 text-right">Mutasi Cepat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredProducts.map((p) => {
                const isLow = p.stock <= p.minStock;
                return (
                  <tr key={p.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveBouquetImage(p)}
                          alt={p.name}
                          onError={onBouquetImageError}
                          className="h-11 w-11 shrink-0 rounded-xl object-cover"
                        />
                        <div>
                          <span className="text-[10px] font-extrabold text-[#1E3A8A]">{p.sku}</span>
                          <p className="font-extrabold text-[#0F172A]">{p.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#475569]">{p.category}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                          isLow
                            ? 'bg-[#FCE7F3] text-[#F43F5E]'
                            : 'bg-[#DCFCE7] text-[#15803D]'
                        }`}
                      >
                        {p.stock} ({p.unit})
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#64748B]">{p.minStock}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openAdjustModal(p, 'Masuk')}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#EFF6FF] px-3 py-1.5 text-[11px] font-extrabold text-[#1E3A8A] hover:bg-[#172554] hover:text-white"
                        >
                          <ArrowUpCircle className="h-3.5 w-3.5" />
                          Tambah Stok
                        </button>
                        <button
                          type="button"
                          onClick={() => openAdjustModal(p, 'Keluar')}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#FFF1F2] px-3 py-1.5 text-[11px] font-extrabold text-[#F43F5E] hover:bg-[#F43F5E] hover:text-white"
                        >
                          <ArrowDownCircle className="h-3.5 w-3.5" />
                          Keluar / Rusak
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Stock Movement History Table */}
      <div className="overflow-hidden rounded-3xl border border-[#BAE6FD] bg-white shadow-xs">
        <div className="border-b border-[#E2E8F0] bg-gradient-to-r from-[#F0F9FF] to-[#FFF1F2] px-5 py-4">
          <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
            Riwayat Transaksi &amp; Mutasi Stok Real-Time
          </h3>
          <p className="text-xs text-[#64748B]">
            Setiap penambahan stok, penjualan lunas, kerusakan, dan pembatalan pesanan tercatat
            otomatis.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-5 py-3">Nama Produk</th>
                <th className="px-3 py-3 text-center">Stok Sebelum</th>
                <th className="px-3 py-3 text-center">Stok Masuk</th>
                <th className="px-3 py-3 text-center">Stok Keluar</th>
                <th className="px-3 py-3 text-center">Stok Sesudah</th>
                <th className="px-4 py-3">Jenis Transaksi</th>
                <th className="px-4 py-3">Waktu &amp; Admin/Petugas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {stockMovements.map((m) => (
                <tr key={m.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <p className="font-extrabold text-[#0F172A]">{m.productName}</p>
                    <p className="text-[11px] text-[#64748B]">{m.note}</p>
                  </td>
                  <td className="px-3 py-3.5 text-center font-bold text-[#64748B]">
                    {m.previousStock}
                  </td>
                  <td className="px-3 py-3.5 text-center font-extrabold text-[#15803D]">
                    {m.stockIn > 0 ? `+${m.stockIn}` : '0'}
                  </td>
                  <td className="px-3 py-3.5 text-center font-extrabold text-[#F43F5E]">
                    {m.stockOut > 0 ? `-${m.stockOut}` : '0'}
                  </td>
                  <td className="px-3 py-3.5 text-center font-extrabold text-[#1E3A8A]">
                    {m.nextStock}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                        m.type === 'Masuk' || m.type === 'Retur'
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : m.type === 'Penjualan'
                            ? 'bg-[#EFF6FF] text-[#1E3A8A]'
                            : 'bg-[#FCE7F3] text-[#F43F5E]'
                      }`}
                    >
                      {m.type}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[11px]">
                    <p className="font-bold text-[#0F172A]">{m.actor}</p>
                    <p className="text-[#64748B]">{m.timestamp}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Adjust Stock Modal */}
      {adjustModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setAdjustModal(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase text-[#1E3A8A]">Mutasi Stok Studio</p>
                <h4 className="font-display text-lg font-extrabold text-[#0F172A]">
                  {adjustModal.name}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setAdjustModal(null)}
                className="rounded-xl bg-[#F1F5F9] p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveMovement} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="mb-1 block font-bold text-[#334155]">Pilih Produk</label>
                <select
                  value={adjustModal.id}
                  onChange={(e) => {
                    const nextP = products.find((item) => item.id === e.target.value);
                    if (nextP) setAdjustModal(nextP);
                  }}
                  className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                >
                  {products.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} (Stok: {item.stock})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Jenis Transaksi</label>
                  <select
                    value={moveType}
                    onChange={(e) => setMoveType(e.target.value)}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  >
                    <option value="Masuk">Masuk (+ Stok)</option>
                    <option value="Keluar">Keluar (- Stok)</option>
                    <option value="Rusak">Rusak / Layu (-)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Jumlah</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-extrabold"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">Catatan Mutasi</label>
                <input
                  type="text"
                  required
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-2xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAdjustModal(null)}
                  className="rounded-2xl border border-[#CBD5E1] px-4 py-2 text-xs font-bold text-[#475569]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#F43F5E] px-5 py-2 text-xs font-extrabold text-white"
                >
                  Simpan Mutasi Stok
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
