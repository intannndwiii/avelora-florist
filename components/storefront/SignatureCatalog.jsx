import { useEffect, useMemo, useState } from 'react';
import { Eye, Search, ShoppingBag } from 'lucide-react';
import { loadAveloraStore, STORE_UPDATED_EVENT } from '../../lib/aveloraStore';
import { onBouquetImageError, resolveBouquetImage } from '../../lib/bouquetImages';
import { formatIDR } from '../../lib/formatters';
import { supabase } from '../../lib/supabase';

export default function SignatureCatalog({ onAddToCart, onGoToBuilder }) {
  const [store, setStore] = useState(loadAveloraStore);
  const [supabaseProducts, setSupabaseProducts] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const sync = () => setStore(loadAveloraStore());
    window.addEventListener(STORE_UPDATED_EVENT, sync);
    return () => window.removeEventListener(STORE_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase
      .from('products')
      .select('*')
      .eq('active', true)
      .then(({ data, error }) => {
        if (active && !error && Array.isArray(data) && data.length > 0) {
          setSupabaseProducts(data);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const products = useMemo(
    () => supabaseProducts || (store.products || []).filter((p) => p.active !== false),
    [supabaseProducts, store.products]
  );

  const categoryPills = useMemo(() => {
    const names = (store.categories || []).map((c) => c.name);
    return ['Semua', ...names.slice(0, 7)];
  }, [store.categories]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat = selectedCategory === 'Semua' || p.category === selectedCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }, [products, searchTerm, selectedCategory, sortBy]);

  const activePreview = selectedProduct || filtered[0] || products[0] || null;

  const handleAdd = (product) => {
    if (!product) return;
    onAddToCart({
      id: product.id,
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      qty: 1,
      image: resolveBouquetImage(product),
      summary: product.description || product.category,
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT STICKY PREVIEW CARD (Cravely Split-Screen Style) */}
        <div className="lg:col-span-4">
          {activePreview && (
            <div className="overflow-hidden rounded-3xl border border-[#F43F5E]/40 bg-[#1E3A8A] text-[#F8FAFC] shadow-2xl lg:sticky lg:top-24">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#0F172A]">
                <img
                  src={resolveBouquetImage(activePreview)}
                  alt={activePreview.name}
                  onError={onBouquetImageError}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0F172A]/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F8FAFC] backdrop-blur-xs">
                  Pratinjau Buket Terpilih
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/40 to-transparent p-5">
                  <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">
                    {activePreview.name}
                  </h2>
                  <p className="text-xs italic text-[#E2E8F0]">{activePreview.category}</p>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E2E8F0]">
                    {activePreview.category}
                  </span>
                  <span className="font-display text-2xl font-extrabold text-white">
                    {formatIDR(activePreview.price)}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-white/80">
                  {activePreview.description}
                </p>

                <div className="mt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAdd(activePreview)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-[#1E3A8A] shadow-sm transition hover:bg-[#F8FAFC]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    + Masukkan Keranjang
                  </button>
                  <button
                    type="button"
                    onClick={onGoToBuilder}
                    className="rounded-full border border-white/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/15"
                  >
                    Custom →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANEL: SEARCH, PILLS & 3-COLUMN COMPACT CARDS */}
        <div className="space-y-5 lg:col-span-8">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Katalog Kami
            </h1>
            <p className="mt-1 text-xs text-[#0F172A]/70">
              Pilih buket favoritmu atau klik kartu untuk melihat pratinjau detail di panel kiri.
            </p>
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/50" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari buket, bunga, uang, snack..."
                className="w-full rounded-full border border-[#E2E8F0] bg-white py-2.5 pl-10 pr-4 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-bold text-[#0F172A]"
              >
                <option value="newest">Terbaru</option>
                <option value="price-asc">Harga Terendah</option>
                <option value="price-desc">Harga Tertinggi</option>
              </select>
              <span className="rounded-full border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs font-bold text-[#1E3A8A]">
                {filtered.length} Buket
              </span>
            </div>
          </div>

          {/* Category Pill Filters */}
          <div className="flex flex-wrap gap-2">
            {categoryPills.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#1E3A8A] text-white shadow-xs'
                      : 'border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#1E3A8A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 3-Column Compact Product Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => {
              const isSelected = activePreview?.id === product.id;
              return (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-3.5 shadow-xs transition ${
                    isSelected
                      ? 'border-[#1E3A8A] ring-2 ring-[#1E3A8A]/20'
                      : 'border-[#E2E8F0] hover:border-[#F43F5E]'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={resolveBouquetImage(product)}
                      alt={product.name}
                      onError={onBouquetImageError}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                        {product.category}
                      </span>
                      <h3 className="mt-0.5 line-clamp-2 text-xs font-extrabold text-[#0F172A]">
                        {product.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[10px] text-[#0F172A]/65">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#F1F5F9] pt-2.5">
                    <div>
                      <span className="block text-[9px] text-[#0F172A]/60">Harga</span>
                      <strong className="text-xs font-extrabold text-[#0F172A]">
                        {formatIDR(product.price)}
                      </strong>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] text-[#1E3A8A] hover:bg-[#F8FAFC]"
                        aria-label="Pratinjau"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAdd(product);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1E3A8A] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#0F172A]"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        Tambah
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
