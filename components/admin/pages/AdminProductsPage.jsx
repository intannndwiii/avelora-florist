import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Eye,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { CATEGORY_IMAGE_MAP, onBouquetImageError, resolveBouquetImage } from '../../../lib/bouquetImages';
import { upsertBulkProducts } from '../../../lib/aveloraStore';
import { ADMIN_PRODUCTS } from '../data/adminMockData';
import { formatIDR } from '../../../lib/formatters';
import AdminCategoriesPage from './AdminCategoriesPage';

const EMPTY_FORM = {
  sku: '',
  name: '',
  category: 'Flower Bouquet',
  type: 'Buket Jadi',
  unit: 'per buket',
  price: 185000,
  stock: 15,
  minStock: 8,
  colorHex: '#F43F5E',
  image: '/images/bouquets/flower-bouquet.jpg',
  description: '',
  active: true,
};

const PAGE_SIZE = 8;

export default function AdminProductsPage() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useAdminData();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedType, setSelectedType] = useState('Semua');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [detailProduct, setDetailProduct] = useState(null);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchType =
        selectedType === 'Semua' || (item.type || 'Komponen Custom') === selectedType;
      const matchStatus =
        statusFilter === 'Semua' ||
        (statusFilter === 'Tersedia' && item.active && item.stock > 0) ||
        (statusFilter === 'Stok Menipis' && item.stock <= item.minStock) ||
        (statusFilter === 'Nonaktif' && !item.active);

      return matchQuery && matchCat && matchType && matchStatus;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'stock-asc') return a.stock - b.stock;
      return String(b.updatedAt || b.updated_at || b.createdAt || '').localeCompare(
        String(a.updatedAt || a.updated_at || a.createdAt || '')
      );
    });
  }, [products, searchTerm, selectedCategory, selectedType, statusFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filteredProducts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreateModal = () => {
    const defaultCat = categories[0]?.name || 'Flower Bouquet';
    setEditingProduct(null);
    setFormState({
      ...EMPTY_FORM,
      sku: `AVL-PRD-${String(products.length + 1).padStart(2, '0')}`,
      category: defaultCat,
      image: resolveBouquetImage({ category: defaultCat }),
    });
    setFormModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormState({
      sku: product.sku,
      name: product.name,
      category: product.category,
      type: product.type || 'Komponen Custom',
      unit: product.unit,
      price: product.price,
      stock: product.stock,
      minStock: product.minStock,
      colorHex: product.colorHex || '#172554',
      image: resolveBouquetImage(product),
      description: product.description || '',
      active: Boolean(product.active),
    });
    setFormModalOpen(true);
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormState((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim()) return;
    if (editingProduct) {
      updateProduct(editingProduct.id, formState);
    } else {
      addProduct(formState);
    }
    setFormModalOpen(false);
  };

  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="inline-flex rounded-2xl border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveTab('products')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            activeTab === 'products'
              ? 'bg-[#1E3A8A] text-white shadow-xs'
              : 'text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          Katalog &amp; Komponen
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('categories')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            activeTab === 'categories'
              ? 'bg-[#1E3A8A] text-white shadow-xs'
              : 'text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          Kategori Buket
        </button>
      </div>

      {activeTab === 'categories' ? (
        <AdminCategoriesPage />
      ) : (
        <>
      {/* Header Toolbar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#BAE6FD] bg-gradient-to-r from-[#FFFFFF] via-[#F0F9FF] to-[#FFF1F2] p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#0F172A]">
            Katalog Produk &amp; Komponen Buket
          </h2>
          <p className="text-xs text-[#64748B]">
            Total <strong>{products.length}</strong> produk • Kelola foto, jenis, kategori, harga,
            dan ketersediaan stok.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => upsertBulkProducts(ADMIN_PRODUCTS)}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-xs font-extrabold text-[#1E3A8A] shadow-xs transition hover:bg-[#F8FAFC]"
          >
            <RefreshCw className="h-4 w-4" />
            Sync Katalog
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#172554] to-[#F43F5E] px-5 py-3 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            Tambah Produk Baru
          </button>
        </div>
      </div>

      {/* Multi-Filters & Sort Bar */}
      <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 rounded-3xl border border-[#E2E8F0] bg-white p-3.5 shadow-xs">
        <div className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#172554]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari nama produk, SKU, atau kategori..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs font-medium text-[#0F172A] outline-none focus:border-[#172554] focus:bg-white"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1);
          }}
          className="shrink-0 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-[11px] font-bold text-[#0F172A] outline-none focus:border-[#172554]"
        >
          <option value="Semua">Semua Kategori ({categories.length})</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={selectedType}
          onChange={(e) => {
            setSelectedType(e.target.value);
            setCurrentPage(1);
          }}
          className="shrink-0 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-[11px] font-bold text-[#0F172A] outline-none focus:border-[#172554]"
        >
          <option value="Semua">Semua Jenis</option>
          <option value="Buket Jadi">Buket Jadi</option>
          <option value="Komponen Custom">Komponen Custom</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="shrink-0 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-[11px] font-bold text-[#0F172A] outline-none focus:border-[#172554]"
        >
          <option value="Semua">Semua Status</option>
          <option value="Tersedia">Tersedia</option>
          <option value="Stok Menipis">Stok Menipis</option>
          <option value="Nonaktif">Nonaktif</option>
        </select>

        <div className="relative shrink-0">
          <ArrowUpDown className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#F43F5E]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-8 pr-2.5 text-[11px] font-bold text-[#0F172A] outline-none focus:border-[#172554]"
          >
            <option value="newest">Terbaru</option>
            <option value="price-asc">Harga Terendah</option>
            <option value="price-desc">Harga Tertinggi</option>
            <option value="stock-asc">Stok Terdikit</option>
          </select>
        </div>
      </div>

      {/* Product Table */}
      <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[920px] table-fixed text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="w-[28%] px-3 py-3">Foto &amp; Nama Produk</th>
                <th className="w-[18%] px-2.5 py-3">Jenis &amp; Kategori</th>
                <th className="w-[12%] px-2.5 py-3">Harga</th>
                <th className="w-[10%] px-2.5 py-3">Stok</th>
                <th className="w-[10%] px-2.5 py-3">Status</th>
                <th className="w-[12%] whitespace-nowrap px-2.5 pr-4 py-3">Update Terakhir</th>
                <th className="w-[10%] min-w-[110px] px-3 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#94A3B8]">
                    Tidak ada produk yang sesuai filter saat ini.
                  </td>
                </tr>
              ) : (
                paginated.map((prd) => {
                  const isLow = prd.stock <= prd.minStock;
                  return (
                    <tr key={prd.id} className="hover:bg-[#F8FAFC]/80">
                      <td className="px-3 py-3.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={resolveBouquetImage(prd)}
                            alt={prd.name}
                            onError={onBouquetImageError}
                            className="aspect-square h-14 w-14 shrink-0 rounded-2xl border border-[#EFF6FF] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <span className="block truncate text-[10px] font-extrabold text-[#1E3A8A]">
                              {prd.sku}
                            </span>
                            <p className="truncate font-extrabold text-[#0F172A]" title={prd.name}>
                              {prd.name}
                            </p>
                            <p className="truncate text-[11px] text-[#64748B]" title={prd.description}>
                              {prd.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-2.5 py-3.5">
                        <span className="inline-block max-w-full truncate whitespace-nowrap rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E3A8A]">
                          {prd.type || 'Komponen Custom'}
                        </span>
                        <p className="mt-1 truncate font-bold text-[#334155]" title={prd.category}>
                          {prd.category}
                        </p>
                      </td>
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        <p className="font-extrabold text-[#0F172A]">{formatIDR(prd.price)}</p>
                        <p className="text-[10px] text-[#64748B]">{prd.unit}</p>
                      </td>
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                            prd.stock === 0
                              ? 'bg-[#FEE2E2] text-[#B91C1C]'
                              : isLow
                                ? 'bg-[#FCE7F3] text-[#F43F5E]'
                                : 'bg-[#DCFCE7] text-[#15803D]'
                          }`}
                        >
                          {isLow && <AlertTriangle className="h-3 w-3" />}
                          {prd.stock} stok
                        </span>
                      </td>
                      <td className="px-3 py-3.5 whitespace-nowrap">
                        {prd.active ? (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1 text-[10px] font-extrabold text-[#1E3A8A]">
                            <CheckCircle2 className="h-3 w-3" /> Tersedia
                          </span>
                        ) : (
                          <span className="inline-block whitespace-nowrap rounded-full border border-[#E2E8F0] bg-[#F1F5F9] px-2.5 py-1 text-[10px] font-bold text-[#64748B]">
                            Nonaktif
                          </span>
                        )}
                      </td>
                      <td className="px-2.5 pr-4 py-3 whitespace-nowrap text-[11px] font-semibold text-[#64748B]">
                        {prd.updatedAt || prd.updated_at || prd.createdAt || '2026-11-20'}
                      </td>
                      <td className="min-w-[110px] px-3 py-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <div className="group relative">
                            <button
                              type="button"
                              onClick={() => setDetailProduct(prd)}
                              className="inline-flex items-center rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-1.5 text-[#1E3A8A] hover:bg-[#172554] hover:text-white"
                              aria-label="Lihat Detail"
                              title="Lihat Detail"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0F172A] px-2 py-1 text-[10px] font-semibold text-white opacity-0 shadow-md transition group-hover:opacity-100">
                              Lihat Detail
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => openEditModal(prd)}
                            className="inline-flex items-center rounded-xl border border-[#FBCFE8] bg-[#FFF1F2] p-1.5 text-[#F43F5E] hover:bg-[#F43F5E] hover:text-white"
                            title="Edit Produk"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(prd.id)}
                            className="inline-flex items-center rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-1.5 text-[#B91C1C] hover:bg-[#EF4444] hover:text-white"
                            title="Hapus Produk"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-xs">
          <p className="font-medium text-[#64748B]">
            Menampilkan <strong>{paginated.length}</strong> dari{' '}
            <strong>{filteredProducts.length}</strong> produk
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-xl border border-[#CBD5E1] bg-white p-1.5 text-[#0F172A] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 font-bold text-[#1E3A8A]">
              Hal {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-xl border border-[#CBD5E1] bg-white p-1.5 text-[#0F172A] disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Product Detail Modal */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setDetailProduct(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#F1F5F9] pb-4">
              <div>
                <span className="text-xs font-extrabold text-[#F43F5E]">
                  {detailProduct.sku} • {detailProduct.category}
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#0F172A]">
                  {detailProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailProduct(null)}
                className="rounded-xl bg-[#F1F5F9] p-1.5 text-[#64748B] hover:text-[#F43F5E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
              <img
                src={resolveBouquetImage(detailProduct)}
                alt={detailProduct.name}
                onError={onBouquetImageError}
                className="aspect-square w-full rounded-2xl border border-[#EFF6FF] object-cover sm:col-span-5"
              />
              <div className="space-y-2.5 text-xs sm:col-span-7">
                <p className="text-[#475569] leading-relaxed">{detailProduct.description}</p>
                <div className="rounded-2xl bg-[#F8FAFC] p-3 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Jenis Produk</span>
                    <strong className="text-[#1E3A8A]">{detailProduct.type}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Harga Satuan</span>
                    <strong className="text-[#0F172A]">
                      {formatIDR(detailProduct.price)} ({detailProduct.unit})
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Sisa Stok</span>
                    <strong className="text-[#F43F5E]">
                      {detailProduct.stock} (Min {detailProduct.minStock})
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Terjual Bulan Ini</span>
                    <strong>{detailProduct.soldThisMonth || 0} pcs</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Tanggal Input</span>
                    <strong>{detailProduct.createdAt || '-'}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {formModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setFormModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#BAE6FD] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
              <h3 className="font-display text-xl font-extrabold text-[#0F172A]">
                {editingProduct ? 'Edit Produk / Komponen' : 'Tambah Produk Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setFormModalOpen(false)}
                className="rounded-xl bg-[#F1F5F9] p-1.5 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div className="flex items-center gap-4 rounded-2xl border border-[#EFF6FF] bg-[#F8FAFC] p-3">
                <img
                  src={formState.image}
                  alt="Preview"
                  onError={onBouquetImageError}
                  className="aspect-square h-20 w-20 rounded-2xl border border-white object-cover shadow-xs"
                />
                <div className="flex-1 space-y-2">
                  <label className="block font-bold text-[#0F172A]">
                    Foto Produk (Upload Lokal / Pilih Preset)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="text-[11px] text-[#475569] file:mr-2 file:rounded-full file:border-0 file:bg-[#EFF6FF] file:px-3 file:py-1 file:text-[11px] file:font-bold file:text-[#1E3A8A]"
                    />
                    <select
                      value={formState.image}
                      onChange={(e) => setFormState((s) => ({ ...s, image: e.target.value }))}
                      className="rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-semibold"
                    >
                      {Object.entries(CATEGORY_IMAGE_MAP)
                        .filter(([k]) => k.includes('bouquet'))
                        .map(([key, path]) => (
                          <option key={key} value={path}>
                            Preset: {key}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Nama Produk</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">SKU Produk</label>
                  <input
                    type="text"
                    value={formState.sku}
                    onChange={(e) => setFormState((s) => ({ ...s, sku: e.target.value }))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Kategori Buket</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState((s) => ({ ...s, category: e.target.value }))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Jenis</label>
                  <select
                    value={formState.type}
                    onChange={(e) => setFormState((s) => ({ ...s, type: e.target.value }))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  >
                    <option value="Buket Jadi">Buket Jadi</option>
                    <option value="Komponen Custom">Komponen Custom</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Satuan</label>
                  <input
                    type="text"
                    value={formState.unit}
                    onChange={(e) => setFormState((s) => ({ ...s, unit: e.target.value }))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Harga (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    value={formState.price}
                    onChange={(e) => setFormState((s) => ({ ...s, price: Number(e.target.value) }))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Stok Saat Ini</label>
                  <input
                    type="number"
                    min="0"
                    value={formState.stock}
                    onChange={(e) => setFormState((s) => ({ ...s, stock: Number(e.target.value) }))}
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Batas Min.</label>
                  <input
                    type="number"
                    min="1"
                    value={formState.minStock}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, minStock: Number(e.target.value) }))
                    }
                    className="w-full rounded-2xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#334155]">Deskripsi Produk</label>
                <textarea
                  rows={2}
                  value={formState.description}
                  onChange={(e) => setFormState((s) => ({ ...s, description: e.target.value }))}
                  className="w-full rounded-2xl border border-[#CBD5E1] p-3 text-xs"
                />
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 font-bold text-[#334155]">
                <input
                  type="checkbox"
                  checked={formState.active}
                  onChange={(e) => setFormState((s) => ({ ...s, active: e.target.checked }))}
                  className="h-4 w-4 rounded text-[#1E3A8A]"
                />
                Produk aktif ditampilkan &amp; bisa dipesan
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFormModalOpen(false)}
                  className="rounded-2xl border border-[#CBD5E1] px-4 py-2.5 text-xs font-bold text-[#475569]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#172554] to-[#F43F5E] px-5 py-2.5 text-xs font-extrabold text-white"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {confirmDeleteId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-xs"
          onClick={() => setConfirmDeleteId(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-[#FBCFE8] bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-display text-lg font-extrabold text-[#0F172A]">
              Hapus Produk Ini?
            </h4>
            <p className="mt-1 text-xs text-[#64748B]">
              Produk akan dihapus dari daftar katalog aktif studio.
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="rounded-2xl border border-[#CBD5E1] px-4 py-2 text-xs font-bold text-[#475569]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProduct(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="rounded-2xl bg-[#EF4444] px-4 py-2 text-xs font-extrabold text-white"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}
