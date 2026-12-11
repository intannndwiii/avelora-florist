'use client';

import { useEffect, useState } from 'react';
import { Search, Package, Eye, X } from 'lucide-react';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function KasirProdukPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [q, setQ] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (categoryId) params.set('categoryId', categoryId);
    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => {
        setProducts(d.products || []);
        if (d.categories) setCategories(d.categories);
      });
  }, [q, categoryId]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Data Produk</h1>
        <p className="text-sm text-stone-500">Daftar produk, harga jual, dan stok tersedia untuk kasir</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari nama produk, SKU, atau barcode..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30"
          />
        </div>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm"
        >
          <option value="">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">SKU / Barcode</th>
                <th className="px-5 py-3">Nama Produk</th>
                <th className="px-5 py-3">Kategori</th>
                <th className="px-5 py-3">Harga Jual</th>
                <th className="px-5 py-3">Stok</th>
                <th className="px-5 py-3 text-right">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-stone-400">
                    Produk tidak ditemukan
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-50/60">
                    <td className="px-5 py-3 font-mono text-xs text-stone-600">
                      <div>{p.sku}</div>
                      {p.barcode && <div className="text-[11px] text-stone-400">{p.barcode}</div>}
                    </td>
                    <td className="px-5 py-3 font-medium text-stone-800">{p.name}</td>
                    <td className="px-5 py-3 text-stone-600">{p.categoryName}</td>
                    <td className="px-5 py-3 font-semibold text-rose-600">{formatRp(p.sellPrice)}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          p.stock > p.minStock
                            ? 'bg-emerald-100 text-emerald-700'
                            : p.stock > 0
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {p.stock} {p.unit}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => setSelected(p)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-700 hover:bg-stone-100"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Detail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-rose-600" />
                <h3 className="font-semibold text-stone-800">Detail Produk</h3>
              </div>
              <button onClick={() => setSelected(null)} className="p-1 text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-500">Nama Produk</span>
                <span className="font-semibold text-stone-800">{selected.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">SKU</span>
                <span className="font-mono">{selected.sku}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Barcode</span>
                <span className="font-mono">{selected.barcode || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Kategori</span>
                <span>{selected.categoryName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Harga Jual</span>
                <span className="font-bold text-rose-600">{formatRp(selected.sellPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Stok Tersedia</span>
                <span>
                  {selected.stock} {selected.unit}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
