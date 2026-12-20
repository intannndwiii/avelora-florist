'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Search, ShoppingBag, Sparkles } from 'lucide-react';
import { loadAveloraStore, STORE_UPDATED_EVENT } from '../../lib/aveloraStore';
import { onBouquetImageError, resolveBouquetImage } from '../../lib/bouquetImages';
import { formatIDR } from '../../lib/formatters';
import { supabase } from '../../lib/supabase';

export default function SignatureCatalog({ onAddToCart, onGoToBuilder }) {
  const [store, setStore] = useState(loadAveloraStore);
  const [supabaseProducts, setSupabaseProducts] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (typeof window === 'undefined') return 'Semua';
    try {
      const saved = sessionStorage.getItem('avelora_catalog_category');
      if (saved) {
        sessionStorage.removeItem('avelora_catalog_category');
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'Semua';
  });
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
    <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT STICKY PREVIEW CARD: ATELIER GLASS SHOWCASE BIRU */}
        <div className="lg:col-span-4">
          {activePreview && (
            <motion.div
              key={activePreview.id}
              initial={{ opacity: 0.85, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-3xl border border-[#93C5FD]/60 bg-gradient-to-b from-[#1D4ED8] via-[#1E3A8A] to-[#0F172A] text-[#F8FAFC] shadow-[0_20px_50px_-15px_rgba(29,78,216,0.45)] lg:sticky lg:top-24"
            >
              {/* Cahaya Spotlight Halus */}
              <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-[#60A5FA]/30 blur-3xl animate-[spotlightDrift_7s_ease-in-out_infinite_alternate]" />

              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#0F172A]/80 p-3 pb-0">
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-sky-300/25 shadow-inner">
                  <img
                    src={resolveBouquetImage(activePreview)}
                    alt={activePreview.name}
                    onError={onBouquetImageError}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-sky-200/30 bg-[#0F172A]/80 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-sky-100 backdrop-blur-xs">
                    <Sparkles className="h-3 w-3 text-sky-300" />
                    <span>Pratinjau Buket Terpilih</span>
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/55 to-transparent p-5 pt-14">
                    <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">
                      {activePreview.name}
                    </h2>
                    <p className="text-xs font-medium text-sky-200">{activePreview.category}</p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="rounded-full border border-sky-300/25 bg-sky-400/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sky-100">
                    {activePreview.category}
                  </span>
                  <span className="font-display text-2xl font-extrabold text-white">
                    {formatIDR(activePreview.price)}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-sky-100/85">
                  {activePreview.description}
                </p>

                <div className="mt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAdd(activePreview)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-[#1D4ED8] shadow-md transition hover:-translate-y-0.5 hover:bg-sky-50"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    + Masukkan Keranjang
                  </button>
                  <button
                    type="button"
                    onClick={onGoToBuilder}
                    className="cursor-pointer rounded-full border border-sky-200/45 bg-sky-400/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-sky-400/25"
                  >
                    Custom →
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* RIGHT PANEL: SEARCH, PILLS & 3-COLUMN FROSTED BLUE DISPLAY CARDS */}
        <div className="space-y-5 lg:col-span-8">
          {/* Search & Sort */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2563EB]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari buket, bunga, uang, snack..."
                className="w-full rounded-full border border-sky-200 bg-white/95 py-2.5 pl-10 pr-4 text-xs font-medium text-[#15284B] shadow-2xs outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-sky-200"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cursor-pointer rounded-full border border-sky-200 bg-white/95 px-4 py-2.5 text-xs font-bold text-[#15284B] shadow-2xs outline-none transition focus:border-[#2563EB]"
              >
                <option value="newest">Terbaru</option>
                <option value="price-asc">Harga Terendah</option>
                <option value="price-desc">Harga Tertinggi</option>
              </select>
              <span className="rounded-full border border-sky-200 bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] px-3.5 py-2.5 text-xs font-extrabold text-[#1D4ED8] shadow-2xs">
                {filtered.length} Buket
              </span>
            </div>
          </div>

          {/* Category Pill Filters */}
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categoryPills.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] text-white shadow-sm'
                      : 'border border-sky-200 bg-white/90 text-[#15284B] hover:border-[#2563EB] hover:bg-sky-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 3-Column Frosted Glass Display Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => {
              const isSelected = activePreview?.id === product.id;
              return (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-white via-[#F9FCFF] to-[#EBF4FF]/85 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_-10px_rgba(37,99,235,0.28)] ${
                    isSelected
                      ? 'border-[#2563EB] ring-2 ring-[#3B82F6]/30 shadow-md'
                      : 'border-sky-200/90 hover:border-[#2563EB]'
                  }`}
                >
                  {/* Garis Aksen Biru Halus di Atas Kartu */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#3B82F6] via-[#2563EB] to-[#1E3A8A] transition-opacity duration-300 ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div className="mb-3 flex gap-3">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-sky-200/80 bg-sky-50 shadow-2xs">
                      <img
                        src={resolveBouquetImage(product)}
                        alt={product.name}
                        onError={onBouquetImageError}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded-full bg-sky-100/90 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                        {product.category}
                      </span>
                      <h3 className="mt-1 line-clamp-2 text-xs font-extrabold text-[#15284B] transition group-hover:text-[#1D4ED8]">
                        {product.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-slate-600">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-sky-100 pt-2.5">
                    <div>
                      <span className="block text-[9px] font-medium text-slate-400">Harga</span>
                      <strong className="text-xs font-extrabold text-[#15284B]">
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
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-sky-200 bg-white text-[#2563EB] transition hover:border-[#2563EB] hover:bg-sky-50"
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
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-3 py-1.5 text-[11px] font-bold text-white shadow-2xs transition hover:brightness-110"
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

      <style jsx>{`
        @keyframes spotlightDrift {
          0% {
            transform: translateX(-55%) scale(0.95);
          }
          100% {
            transform: translateX(-45%) scale(1.08);
          }
        }
      `}</style>
    </section>
  );
}