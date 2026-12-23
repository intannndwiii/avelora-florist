"use client";

import React, { useState, useMemo } from "react";
import ExportDropdown from "../components/ExportDropdown";
import { useAdminData } from "../context/useAdminData";
import { onBouquetImageError, resolveBouquetImage } from "../../../lib/bouquetImages";
import {
  Plus,
  Download,
  History,
  Package,
  AlertTriangle,
  Ban,
  CheckCircle2,
  Search,
  List,
  LayoutGrid,
  Filter,
  Eye,
  Pencil,
  PlusCircle,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const INITIAL_PRODUCTS = [
  {
    sku: "AVL-FLW-01",
    name: "Sky Pastel Pink Rose Bouquet",
    desc: "Buket siap kirim berisi 7 mawar pink pastel, baby breath",
    type: "Buket Jadi",
    category: "Flower Bouquet",
    price: 245000,
    stock: 19,
    minStock: 10,
    status: "Tersedia",
    date: "2026-11-28",
    img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=100&h=100&fit=crop",
  },
  {
    sku: "AVL-MNY-01",
    name: "Royal Sky Money Bouquet (10 Slot)",
    desc: "Jasa rangkai money bouquet 10 slot plus mawar",
    type: "Buket Jadi",
    category: "Money Bouquet",
    price: 185000,
    stock: 46,
    minStock: 10,
    status: "Tersedia",
    date: "2026-11-26",
    img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=100&h=100&fit=crop",
  },
  {
    sku: "AVL-SNK-01",
    name: "Sweet Joy Snack Party Bouquet",
    desc: "Kombinasi snack favorit Pocky, Beng-Beng, KitKat",
    type: "Buket Jadi",
    category: "Snack Bouquet",
    price: 135000,
    stock: 22,
    minStock: 10,
    status: "Tersedia",
    date: "2026-11-25",
    img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=100&h=100&fit=crop",
  },
  {
    sku: "AVL-CHC-01",
    name: "Ferrero & Pink Rose Luxury Bouquet",
    desc: "10 pcs Ferrero Rocher berpadu mawar pink segar",
    type: "Buket Jadi",
    category: "Chocolate Bouquet",
    price: 289000,
    stock: 9,
    minStock: 10,
    status: "Tersedia",
    date: "2026-11-24",
    img: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=100&h=100&fit=crop",
  },
  {
    sku: "AVL-DLL-01",
    name: "Cuddle Bear & Baby Breath Bouquet",
    desc: "Boneka bear lembut tinggi 18cm dikelilingi baby breath",
    type: "Buket Jadi",
    category: "Doll Bouquet",
    price: 215000,
    stock: 16,
    minStock: 10,
    status: "Tersedia",
    date: "2026-11-23",
    img: "https://images.unsplash.com/photo-1559563362-c667ba5f5480?w=100&h=100&fit=crop",
  },
  {
    sku: "AVL-BTY-01",
    name: "Glow & Bloom Skincare Bouquet",
    desc: "Set sheet mask, lip serum pastel & mawar putih",
    type: "Buket Jadi",
    category: "Beauty & Skincare",
    price: 310000,
    stock: 7,
    minStock: 10,
    status: "Tersedia",
    date: "2026-11-22",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=100&h=100&fit=crop",
  },
  {
    sku: "AVL-GRD-01",
    name: "Scholar Sunflower & Bear Graduation",
    desc: "Buket wisuda favorit dengan boneka toga, sunflower",
    type: "Buket Jadi",
    category: "Graduation Bouquet",
    price: 198000,
    stock: 20,
    minStock: 10,
    status: "Tersedia",
    date: "2026-11-21",
    img: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=100&h=100&fit=crop",
  },
];

const CATEGORIES = [
  "Flower Bouquet",
  "Money Bouquet",
  "Snack Bouquet",
  "Chocolate Bouquet",
  "Doll Bouquet",
  "Beauty & Skincare",
  "Graduation Bouquet",
];

const EMPTY_FORM = {
  sku: "",
  name: "",
  desc: "",
  type: "Buket Jadi",
  category: "Flower Bouquet",
  price: "",
  stock: "",
  minStock: "10",
  img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=100&h=100&fit=crop",
};

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function AdminInventoryPage() {
  const { products: storeProducts = [], derived } = useAdminData();
  const [localProducts, setLocalProducts] = useState(null);
  const products = useMemo(() => {
    if (localProducts) return localProducts;
    return storeProducts.map((p) => ({
      ...p,
      desc: p.desc || p.description || "",
    }));
  }, [localProducts, storeProducts]);
  const setProducts = (updater) => {
    setLocalProducts((prev) => {
      const base = prev || storeProducts.map((p) => ({ ...p, desc: p.desc || p.description || "" }));
      return typeof updater === "function" ? updater(base) : updater;
    });
  };
  const [logs, setLogs] = useState([
    {
      id: 1,
      time: "2026-11-28 09:15",
      sku: "AVL-FLW-01",
      action: "Stok Awal",
      detail: "Sky Pastel Pink Rose Bouquet (19 buket)",
    },
  ]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("default");
  const [viewMode, setViewMode] = useState("list");

  // Modal states
  const [viewProduct, setViewProduct] = useState(null);
  const [editProduct, setEditProduct] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [stockModalProduct, setStockModalProduct] = useState(null);
  const [stockDelta, setStockDelta] = useState("1");
  const [stockMode, setStockMode] = useState("add");
  const [stockNote, setStockNote] = useState("");
  const [deleteProduct, setDeleteProduct] = useState(null);
  const [isLogOpen, setIsLogOpen] = useState(false);

  const addLog = (sku, action, detail) => {
    const now = new Date();
    const time = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)}`;
    setLogs((prev) => [{ id: Date.now(), time, sku, action, detail }, ...prev]);
  };

  const filteredProducts = useMemo(() => {
    const q = search.toLowerCase();
    let list = products.filter((p) => {
      const matchQ =
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchCat = category === "all" || p.category === category;
      const matchType = type === "all" || p.type === type;
      const isLow = p.stock <= p.minStock;
      const matchStatus =
        status === "all" || (status === "Menipis" ? isLow : !isLow);
      return matchQ && matchCat && matchType && matchStatus;
    });

    if (sort === "stok-desc") list = [...list].sort((a, b) => b.stock - a.stock);
    if (sort === "stok-asc") list = [...list].sort((a, b) => a.stock - b.stock);
    if (sort === "harga-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "harga-asc") list = [...list].sort((a, b) => a.price - b.price);

    return list;
  }, [products, search, category, type, status, sort]);

  const lowStockItems = products.filter((p) => p.stock > 0 && p.stock <= p.minStock);
  const outOfStockItems = products.filter((p) => p.stock <= 0);

  const openAddModal = () => {
    setFormData({
      ...EMPTY_FORM,
      sku: `AVL-NEW-${String(products.length + 1).padStart(2, "0")}`,
    });
    setIsAddOpen(true);
  };

  const openEditModal = (p) => {
    setFormData({
      sku: p.sku,
      name: p.name,
      desc: p.desc,
      type: p.type,
      category: p.category,
      price: String(p.price),
      stock: String(p.stock),
      minStock: String(p.minStock),
      img: p.img,
    });
    setEditProduct(p);
  };

  const handleSaveAdd = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.sku.trim()) return;
    const stockNum = Math.max(0, Number(formData.stock) || 0);
    const newProduct = {
      sku: formData.sku.trim(),
      name: formData.name.trim(),
      desc: formData.desc.trim() || "-",
      type: formData.type,
      category: formData.category,
      price: Math.max(0, Number(formData.price) || 0),
      stock: stockNum,
      minStock: Math.max(1, Number(formData.minStock) || 10),
      status: stockNum > 0 ? "Tersedia" : "Habis",
      date: todayStr(),
      img:
        formData.img.trim() ||
        "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=100&h=100&fit=crop",
    };
    setProducts((prev) => [newProduct, ...prev]);
    addLog(newProduct.sku, "Tambah Produk", `${newProduct.name} (${stockNum} buket)`);
    setIsAddOpen(false);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editProduct) return;
    const stockNum = Math.max(0, Number(formData.stock) || 0);
    setProducts((prev) =>
      prev.map((item) =>
        item.sku === editProduct.sku
          ? {
              ...item,
              sku: formData.sku.trim() || item.sku,
              name: formData.name.trim() || item.name,
              desc: formData.desc.trim(),
              type: formData.type,
              category: formData.category,
              price: Math.max(0, Number(formData.price) || 0),
              stock: stockNum,
              minStock: Math.max(1, Number(formData.minStock) || 10),
              status: stockNum > 0 ? "Tersedia" : "Habis",
              img: formData.img.trim() || item.img,
            }
          : item
      )
    );
    addLog(editProduct.sku, "Edit Produk", `${formData.name} diperbarui`);
    setEditProduct(null);
  };

  const handleSaveStock = (e) => {
    e.preventDefault();
    if (!stockModalProduct) return;
    const qty = Math.max(1, Number(stockDelta) || 0);
    const nextStock =
      stockMode === "add"
        ? stockModalProduct.stock + qty
        : Math.max(0, stockModalProduct.stock - qty);

    setProducts((prev) =>
      prev.map((item) =>
        item.sku === stockModalProduct.sku
          ? {
              ...item,
              stock: nextStock,
              status: nextStock > 0 ? "Tersedia" : "Habis",
              date: todayStr(),
            }
          : item
      )
    );
    addLog(
      stockModalProduct.sku,
      stockMode === "add" ? `Tambah Stok (+${qty})` : `Kurangi Stok (-${qty})`,
      `${stockModalProduct.name}: ${stockModalProduct.stock} -> ${nextStock}${
        stockNote ? ` (${stockNote})` : ""
      }`
    );
    setStockModalProduct(null);
    setStockDelta("1");
    setStockNote("");
  };

  const handleConfirmDelete = () => {
    if (!deleteProduct) return;
    setProducts((prev) => prev.filter((item) => item.sku !== deleteProduct.sku));
    addLog(deleteProduct.sku, "Hapus Produk", `${deleteProduct.name} dihapus`);
    setDeleteProduct(null);
  };

  const handleExportExcel = async () => {
    const ExcelJS = (await import("exceljs")).default;
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Inventaris AVELORA");

    const columns = [
      { header: "SKU", key: "sku" },
      { header: "Nama Produk", key: "name" },
      { header: "Jenis", key: "type" },
      { header: "Kategori", key: "category" },
      { header: "Harga", key: "price" },
      { header: "Stok", key: "stock" },
      { header: "Status", key: "status" },
      { header: "Tanggal", key: "date" },
    ];
    worksheet.columns = columns;

    filteredProducts.forEach((p) => {
      worksheet.addRow({
        sku: p.sku,
        name: p.name,
        type: p.type,
        category: p.category,
        price: Number(p.price),
        stock: Number(p.stock),
        status: p.status,
        date: p.date,
      });
    });

    worksheet.getRow(1).font = { bold: true };

    worksheet.columns.forEach((col) => {
      let maxLen = String(col.header || "").length;
      col.eachCell({ includeEmpty: true }, (cell) => {
        const len = String(cell.value ?? "").length;
        if (len > maxLen) maxLen = len;
      });
      col.width = maxLen + 4;
    });

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `avelora-inventory-${todayStr()}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setType("all");
    setStatus("all");
    setSort("default");
  };

  return (
    <div className="p-4 lg:p-5 w-full flex-1 flex flex-col gap-3.5 bg-[#f4f6fb] min-h-screen text-slate-800">
      {/* HEADER BAR */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg lg:text-xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
              Cek Stok Bahan &amp; Komponen
            </h2>
            <span className="text-[10px] font-semibold text-sky-700 bg-sky-50 border border-sky-200/70 px-2 py-0.5 rounded-full whitespace-nowrap">
              Dashboard Petugas / Admin
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Total <span className="font-semibold text-slate-700">{products.length} Produk</span>{" "}
            • Kelola foto, jenis, harga, dan ketersediaan stok.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 bg-[#101d3b] hover:bg-[#18294f] text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg shadow-sm transition whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Produk
          </button>
          <ExportDropdown
            title="Laporan Cek Stok Bahan & Komponen"
            summary={`Total ${filteredProducts.length} item`}
            filenamePrefix="avelora-inventory"
            columns={[
              { header: "SKU", key: "sku" },
              { header: "Nama Produk", key: "name" },
              { header: "Jenis", key: "type" },
              { header: "Kategori", key: "category" },
              { header: "Harga", key: "price", isNumber: true },
              { header: "Stok", key: "stock", isNumber: true },
              { header: "Status", key: "status" },
              { header: "Tanggal", key: "date" },
            ]}
            rows={filteredProducts}
          />
          <button
            onClick={() => setIsLogOpen(true)}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg transition whitespace-nowrap"
          >
            <History className="w-3.5 h-3.5" />
            Riwayat Log
          </button>
        </div>
      </header>

      {/* SUMMARY KPI CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 flex items-center gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
            <Package className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
              Total Produk Aktif
            </p>
            <p className="text-lg font-bold text-slate-900 leading-tight whitespace-nowrap">
              {products.length} Buket
            </p>
          </div>
        </div>

        <div className="bg-[#fffaf0] border border-amber-200/80 rounded-xl p-3.5 flex items-center justify-between gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-amber-100/80 text-amber-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-amber-800/80 whitespace-nowrap">
                Stok Menipis (&lt; 10)
              </p>
              <p className="text-lg font-bold text-slate-900 leading-tight whitespace-nowrap">
                {lowStockItems.length} Item
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-amber-700 bg-white/80 border border-amber-200 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0">
            {lowStockItems.length > 0 ? "Perlu Restock" : "Aman"}
          </span>
        </div>

        <div className="bg-[#fff5f5] border border-rose-200/80 rounded-xl p-3.5 flex items-center justify-between gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-rose-100/80 text-rose-500 flex items-center justify-center shrink-0">
              <Ban className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-rose-800/80 whitespace-nowrap">
                Produk Habis
              </p>
              <p className="text-lg font-bold text-slate-900 leading-tight whitespace-nowrap">
                {outOfStockItems.length} Item
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-white/90 border border-emerald-200 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0">
            <CheckCircle2 className="w-3 h-3" />
            {outOfStockItems.length === 0 ? "Aman" : "Cek Stok"}
          </span>
        </div>
      </section>

      {/* MAIN TABLE CONTAINER */}
      <section className="bg-white border border-slate-200/80 rounded-xl shadow-sm overflow-hidden flex flex-col">
        {/* TOOLBAR FILTER */}
        <div className="p-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari produk, SKU, kategori..."
              className="w-full pl-8 pr-3 py-1.5 text-[11px] bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#101d3b]/10 focus:border-[#101d3b] transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="py-1.5 px-2 text-[11px] font-medium text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#101d3b]"
            >
              <option value="all">Semua Kategori</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="py-1.5 px-2 text-[11px] font-medium text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#101d3b]"
            >
              <option value="all">Semua Jenis</option>
              <option value="Buket Jadi">Buket Jadi</option>
              <option value="Komponen">Komponen</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="py-1.5 px-2 text-[11px] font-medium text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#101d3b]"
            >
              <option value="all">Semua Status</option>
              <option value="Tersedia">Tersedia</option>
              <option value="Menipis">Menipis</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="py-1.5 px-2 text-[11px] font-medium text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#101d3b]"
            >
              <option value="default">Urutkan</option>
              <option value="stok-desc">Stok Terbanyak</option>
              <option value="stok-asc">Stok Terdikit</option>
              <option value="harga-desc">Harga Tertinggi</option>
              <option value="harga-asc">Harga Terendah</option>
            </select>

            <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200/70">
              <button
                onClick={() => setViewMode("list")}
                title="Tampilan Tabel"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] transition ${
                  viewMode === "list"
                    ? "bg-white text-[#101d3b] font-semibold shadow-sm"
                    : "text-slate-500 hover:text-slate-700 font-medium"
                }`}
              >
                <List className="w-3 h-3" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                title="Tampilan Grid"
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] transition ${
                  viewMode === "grid"
                    ? "bg-white text-[#101d3b] font-semibold shadow-sm"
                    : "text-slate-500 hover:text-slate-700 font-medium"
                }`}
              >
                <LayoutGrid className="w-3 h-3" />
              </button>
            </div>

            <button
              onClick={resetFilters}
              title="Reset Filter"
              className="inline-flex items-center gap-1 py-1.5 px-2.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition whitespace-nowrap"
            >
              <Filter className="w-3 h-3" />
              Reset
            </button>
          </div>
        </div>

        {/* LIST OR GRID VIEW */}
        {viewMode === "list" ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                  <th className="py-2.5 pl-4 pr-2 whitespace-nowrap">Produk &amp; SKU</th>
                  <th className="py-2.5 px-2 whitespace-nowrap">Kategori</th>
                  <th className="py-2.5 px-2 whitespace-nowrap">Harga</th>
                  <th className="py-2.5 px-2 text-center whitespace-nowrap">Stok</th>
                  <th className="py-2.5 px-2 text-center whitespace-nowrap">Status</th>
                  <th className="py-2.5 px-2 text-center whitespace-nowrap">Tanggal</th>
                  <th className="py-2.5 pl-2 pr-4 text-right whitespace-nowrap">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[11px]">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      Tidak ada produk yang cocok dengan filter.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((p) => {
                    const isLow = p.stock <= p.minStock;
                    return (
                      <tr key={p.sku} className="hover:bg-slate-50/80 transition">
                        <td className="py-2.5 pl-4 pr-2">
                          <div className="flex items-center gap-2.5 max-w-[230px]">
                            <img
                              src={resolveBouquetImage({
                                image: p.image || p.img || p.thumbnail || p.photo,
                                categoryId: p.categoryId,
                                category: p.category,
                                name: p.name,
                              })}
                              alt={p.name}
                              onError={onBouquetImageError}
                              className="w-9 h-9 rounded-lg object-cover border border-slate-200/80 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-[10px] font-medium text-slate-400 leading-none mb-0.5">
                                {p.sku}
                              </p>
                              <p className="font-semibold text-slate-900 truncate">
                                {p.name}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-2.5 px-2 whitespace-nowrap">
                          <p className="font-semibold text-slate-800">{p.type}</p>
                          <p className="text-[10px] text-slate-500">{p.category}</p>
                        </td>

                        <td className="py-2.5 px-2 whitespace-nowrap">
                          <p className="font-semibold text-slate-900">
                            {formatRupiah(p.price)}
                          </p>
                          <p className="text-[10px] text-slate-400">/ buket</p>
                        </td>

                        <td className="py-2.5 px-2 text-center whitespace-nowrap">
                          {isLow ? (
                            <div className="inline-flex flex-col items-center">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 whitespace-nowrap">
                                <AlertTriangle className="w-2.5 h-2.5" /> {p.stock} buket
                              </span>
                              <span className="text-[9px] text-amber-600/90 mt-0.5">
                                min. {p.minStock}
                              </span>
                            </div>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 whitespace-nowrap">
                              {p.stock} buket
                            </span>
                          )}
                        </td>

                        <td className="py-2.5 px-2 text-center whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                              p.stock > 0
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                                : "bg-rose-50 text-rose-700 border-rose-200/70"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                p.stock > 0 ? "bg-emerald-500" : "bg-rose-500"
                              }`}
                            />
                            {p.status}
                          </span>
                        </td>

                        <td className="py-2.5 px-2 text-center text-slate-600 font-medium whitespace-nowrap">
                          {p.date}
                        </td>

                        <td className="py-2.5 pl-2 pr-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center justify-end gap-0.5">
                            <button
                              title="Lihat Detail"
                              onClick={() => setViewProduct(p)}
                              className="p-1 rounded-md text-slate-500 hover:text-[#101d3b] hover:bg-slate-100 transition"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              title="Edit Produk"
                              onClick={() => openEditModal(p)}
                              className="p-1 rounded-md text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              title="Mutasi / Tambah Stok"
                              onClick={() => {
                                setStockModalProduct(p);
                                setStockMode("add");
                                setStockDelta("1");
                                setStockNote("");
                              }}
                              className="p-1 rounded-md text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition"
                            >
                              <PlusCircle className="w-3.5 h-3.5" />
                            </button>
                            <button
                              title="Hapus Produk"
                              onClick={() => setDeleteProduct(p)}
                              className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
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
        ) : (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredProducts.map((p) => (
              <div
                key={p.sku}
                className="border border-slate-200/80 rounded-xl p-3 flex flex-col gap-2.5 hover:shadow-sm transition bg-white"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] text-slate-400 font-medium">{p.sku}</p>
                    <p className="text-xs font-bold text-slate-900 truncate">{p.name}</p>
                    <p className="text-[10px] text-slate-500">{p.category}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100">
                  <span className="font-bold text-slate-900">{formatRupiah(p.price)}</span>
                  <span className="font-semibold text-emerald-700">{p.stock} buket</span>
                </div>
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => setViewProduct(p)}
                    className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                    title="Lihat Detail"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => openEditModal(p)}
                    className="p-1.5 rounded-md text-slate-500 hover:bg-sky-50 hover:text-sky-600"
                    title="Edit Produk"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setStockModalProduct(p);
                      setStockMode("add");
                      setStockDelta("1");
                      setStockNote("");
                    }}
                    className="p-1.5 rounded-md text-slate-500 hover:bg-emerald-50 hover:text-emerald-600"
                    title="Mutasi Stok"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteProduct(p)}
                    className="p-1.5 rounded-md text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    title="Hapus Produk"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION FOOTER */}
        <div className="px-4 py-2.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>
            Menampilkan 1–{filteredProducts.length} dari {products.length} produk
          </p>

          <div className="flex items-center gap-1">
            <button
              className="p-1 rounded-md border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:opacity-50"
              disabled
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button className="w-6 h-6 rounded-md bg-[#101d3b] text-white font-semibold">
              1
            </button>
            <button className="p-1 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50" disabled>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      <footer className="text-center text-[10px] text-slate-400 py-1">
        AVELORA Workspace Produksi Florist • Semua Bisa Dibuketkan
      </footer>

      {/* MODAL: LIHAT DETAIL */}
      {viewProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">Detail Produk</h3>
              <button
                onClick={() => setViewProduct(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={viewProduct.img}
                alt={viewProduct.name}
                className="w-16 h-16 rounded-xl object-cover border border-slate-200"
              />
              <div>
                <p className="text-[11px] font-semibold text-slate-400">{viewProduct.sku}</p>
                <p className="text-sm font-bold text-slate-900">{viewProduct.name}</p>
                <p className="text-xs text-slate-500">
                  {viewProduct.type} • {viewProduct.category}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4">
              {viewProduct.desc}
            </p>
            <div className="grid grid-cols-3 gap-2 text-center text-xs mb-4">
              <div className="p-2 bg-slate-50 rounded-lg">
                <p className="text-[10px] text-slate-400">Harga</p>
                <p className="font-bold text-slate-900">{formatRupiah(viewProduct.price)}</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg">
                <p className="text-[10px] text-slate-400">Stok</p>
                <p className="font-bold text-slate-900">{viewProduct.stock} buket</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg">
                <p className="text-[10px] text-slate-400">Status</p>
                <p className="font-bold text-emerald-700">{viewProduct.status}</p>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setViewProduct(null)}
                className="px-4 py-1.5 rounded-lg bg-[#101d3b] text-white text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TAMBAH / EDIT PRODUK */}
      {(isAddOpen || editProduct) && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <form
            onSubmit={isAddOpen ? handleSaveAdd : handleSaveEdit}
            className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900">
                {isAddOpen ? "Tambah Produk Baru" : `Edit Produk (${editProduct.sku})`}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsAddOpen(false);
                  setEditProduct(null);
                }}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">SKU</label>
                <input
                  required
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Nama Produk</label>
                <input
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Jenis</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                >
                  <option value="Buket Jadi">Buket Jadi</option>
                  <option value="Komponen">Komponen</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Kategori</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Harga (Rp)</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Stok</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-600 mb-1">Deskripsi</label>
                <textarea
                  rows={2}
                  value={formData.desc}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-5">
              <button
                type="button"
                onClick={() => {
                  setIsAddOpen(false);
                  setEditProduct(null);
                }}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#101d3b] text-white text-xs font-semibold"
              >
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: MUTASI STOK */}
      {stockModalProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveStock}
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Mutasi Stok Manual</h3>
                <p className="text-[10px] text-slate-500">
                  Penyesuaian di luar transaksi web (restock, rusak/layu, opname)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStockModalProduct(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs font-semibold text-slate-800 mb-1">
              {stockModalProduct.name}
            </p>
            <p className="text-[11px] text-slate-500 mb-3">
              Stok saat ini: <span className="font-bold">{stockModalProduct.stock}</span>
            </p>

            <div className="flex gap-2 mb-3 text-xs">
              <button
                type="button"
                onClick={() => setStockMode("add")}
                className={`flex-1 py-1.5 rounded-lg font-semibold border ${
                  stockMode === "add"
                    ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                + Tambah Stok
              </button>
              <button
                type="button"
                onClick={() => setStockMode("sub")}
                className={`flex-1 py-1.5 rounded-lg font-semibold border ${
                  stockMode === "sub"
                    ? "bg-rose-50 border-rose-300 text-rose-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                - Kurangi Stok
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Jumlah</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={stockDelta}
                  onChange={(e) => setStockDelta(e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">
                  Catatan (opsional)
                </label>
                <input
                  value={stockNote}
                  onChange={(e) => setStockNote(e.target.value)}
                  placeholder="Misal: Restock supplier / bunga layu / terjual offline"
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={() => setStockModalProduct(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#101d3b] text-white text-xs font-semibold"
              >
                Simpan Mutasi
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: KONFIRMASI HAPUS */}
      {deleteProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Hapus Produk?</h3>
            <p className="text-xs text-slate-600 mb-4">
              Apakah Anda yakin ingin menghapus{" "}
              <span className="font-semibold text-slate-900">{deleteProduct.name}</span> (
              {deleteProduct.sku})?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteProduct(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: RIWAYAT LOG */}
      {isLogOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-xl border border-slate-200 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">Riwayat Log Mutasi</h3>
              <button
                onClick={() => setIsLogOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto divide-y divide-slate-100 text-xs flex-1">
              {logs.map((log) => (
                <div key={log.id} className="py-2.5 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {log.action} • <span className="text-slate-500">{log.sku}</span>
                    </p>
                    <p className="text-slate-600">{log.detail}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap">
                    {log.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
