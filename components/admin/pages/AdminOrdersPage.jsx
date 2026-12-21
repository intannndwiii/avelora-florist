"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Eye,
  Pencil,
  Clock,
  CheckCircle2,
  Package,
  Truck,
  X,
} from "lucide-react";
import ExportDropdown from "../components/ExportDropdown";
import { useAdminData } from "../context/useAdminData";

const ORDER_STATUSES = [
  "Menunggu",
  "Diproses/Dirangkai",
  "Siap Kirim",
  "Selesai",
];

const FALLBACK_ORDERS = [
  {
    id: "ord-1",
    orderCode: "AVL-202612-001",
    customerName: "Clara Wijaya",
    customerPhone: "0812-3456-7890",
    bouquetType: "Sky Pastel Pink Rose Bouquet",
    qty: 1,
    totalPrice: 245000,
    deliveryDate: "2026-12-18 10:00",
    status: "Diproses/Dirangkai",
    note: "Kartu ucapan: Happy Graduation!",
  },
  {
    id: "ord-2",
    orderCode: "AVL-202612-002",
    customerName: "Dimas Pratama",
    customerPhone: "0813-9876-5432",
    bouquetType: "Royal Sky Money Bouquet (10 Slot)",
    qty: 1,
    totalPrice: 185000,
    deliveryDate: "2026-12-18 14:00",
    status: "Siap Kirim",
    note: "Pecahan 50rb baru, pita biru navy.",
  },
  {
    id: "ord-3",
    orderCode: "AVL-202612-003",
    customerName: "Nadia Kusuma",
    customerPhone: "0857-2233-4455",
    bouquetType: "Ferrero & Pink Rose Luxury Bouquet",
    qty: 2,
    totalPrice: 578000,
    deliveryDate: "2026-12-17 16:30",
    status: "Selesai",
    note: "Sudah diterima penerima.",
  },
  {
    id: "ord-4",
    orderCode: "AVL-202612-004",
    customerName: "Raka Saputra",
    customerPhone: "0812-7788-9900",
    bouquetType: "Sweet Joy Snack Party Bouquet",
    qty: 1,
    totalPrice: 135000,
    deliveryDate: "2026-12-19 09:00",
    status: "Menunggu",
    note: "Konfirmasi warna wrapping.",
  },
];

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function getStatusBadgeClass(status) {
  switch (status) {
    case "Selesai":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Siap Kirim":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "Diproses/Dirangkai":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

export default function AdminOrdersPage() {
  const adminData = useAdminData();
  const initialOrders =
    adminData?.orders && adminData.orders.length > 0
      ? adminData.orders.map((o, idx) => ({
          id: o.id || `ord-${idx}`,
          orderCode: o.orderCode || `AVL-${100 + idx}`,
          customerName: o.customerName || "Pelanggan",
          customerPhone: o.customerPhone || "-",
          bouquetType: o.bouquetType || "Buket AVELORA",
          qty: o.qty || 1,
          totalPrice: o.totalAmount ?? o.totalPrice ?? o.price ?? 0,
          deliveryDate: o.deliveryDate || o.date || "2026-12-18 10:00",
          status: ORDER_STATUSES.includes(o.status)
            ? o.status
            : o.status === "Pesanan Selesai"
              ? "Selesai"
              : o.status === "Dibatalkan"
                ? "Dibatalkan"
                : "Diproses/Dirangkai",
          note: o.note || o.notes || "",
        }))
      : FALLBACK_ORDERS;

  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [detailOrder, setDetailOrder] = useState(null);
  const [editingOrder, setEditingOrder] = useState(null);
  const [nextStatus, setNextStatus] = useState("Menunggu");
  const [statusNote, setStatusNote] = useState("");

  const filteredOrders = useMemo(() => {
    const q = search.toLowerCase();
    return orders.filter((ord) => {
      const matchQ =
        ord.orderCode.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q) ||
        ord.bouquetType.toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || ord.status === statusFilter;
      return matchQ && matchStatus;
    });
  }, [orders, search, statusFilter]);

  const openStatusModal = (ord) => {
    setEditingOrder(ord);
    setNextStatus(ord.status);
    setStatusNote(ord.note || "");
  };

  const handleSaveStatus = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    adminData?.updateOrderStatus?.(editingOrder.id, nextStatus, statusNote);
    setOrders((prev) =>
      prev.map((o) =>
        o.id === editingOrder.id
          ? { ...o, status: nextStatus, note: statusNote }
          : o
      )
    );
    setEditingOrder(null);
  };

  const countByStatus = (st) => orders.filter((o) => o.status === st).length;

  return (
    <div className="p-4 lg:p-5 w-full flex-1 flex flex-col gap-3.5 bg-[#f4f6fb] min-h-screen text-slate-800">
      {/* HEADER */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg lg:text-xl font-bold text-[#101d3b] tracking-tight whitespace-nowrap">
              Daftar Pesanan &amp; Produksi
            </h2>
            <span className="text-[10px] font-semibold text-[#1d4ed8] bg-[#e0ecff] border border-[#bfdbfe] px-2 py-0.5 rounded-full whitespace-nowrap">
              {orders.length} Pesanan
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Pantau pesanan pelanggan, jadwal kirim, dan progres perangkaian buket.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <ExportDropdown
            title="Laporan Daftar Pesanan & Produksi"
            summary={`Total ${filteredOrders.length} pesanan`}
            filenamePrefix="avelora-orders"
            columns={[
              { header: "No. Order", key: "orderCode" },
              { header: "Pelanggan", key: "customerName" },
              { header: "Produk Dipesan", key: "bouquetType" },
              { header: "Total Bayar", key: "totalPrice", isNumber: true },
              { header: "Jadwal Kirim", key: "deliveryDate" },
              { header: "Status", key: "status" },
            ]}
            rows={filteredOrders}
          />
        </div>
      </header>

      {/* KPI SUMMARY */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Menunggu</p>
            <p className="text-base font-bold text-slate-900">{countByStatus("Menunggu")}</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Package className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Diproses/Dirangkai</p>
            <p className="text-base font-bold text-slate-900">
              {countByStatus("Diproses/Dirangkai")}
            </p>
          </div>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Siap Kirim</p>
            <p className="text-base font-bold text-slate-900">{countByStatus("Siap Kirim")}</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500">Selesai</p>
            <p className="text-base font-bold text-slate-900">{countByStatus("Selesai")}</p>
          </div>
        </div>
      </section>

      {/* FILTER BAR & TABLE */}
      <section className="bg-white border border-slate-200/80 rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari no. order, pelanggan, atau produk..."
              className="w-full pl-8 pr-3 py-1.5 text-[11px] bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#101d3b]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="py-1.5 px-2.5 text-[11px] font-medium text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#101d3b]"
          >
            <option value="all">Semua Status</option>
            {ORDER_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                <th className="py-2.5 pl-4 pr-2 whitespace-nowrap">No. Order</th>
                <th className="py-2.5 px-2 whitespace-nowrap">Pelanggan</th>
                <th className="py-2.5 px-2 whitespace-nowrap">Produk Dipesan</th>
                <th className="py-2.5 px-2 whitespace-nowrap">Total Bayar</th>
                <th className="py-2.5 px-2 whitespace-nowrap">Jadwal Kirim</th>
                <th className="py-2.5 px-2 text-center whitespace-nowrap">
                  Status Pesanan/Produksi
                </th>
                <th className="py-2.5 pl-2 pr-4 text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11px]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Tidak ada pesanan yang cocok dengan filter.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-2.5 pl-4 pr-2 font-bold text-[#101d3b] whitespace-nowrap">
                      {ord.orderCode}
                    </td>
                    <td className="py-2.5 px-2 whitespace-nowrap">
                      <p className="font-semibold capitalize text-slate-900">{ord.customerName}</p>
                      {ord.customerPhone && ord.customerPhone !== "-" && (
                        <p className="text-[10px] text-slate-400">{ord.customerPhone}</p>
                      )}
                    </td>
                    <td className="py-2.5 px-2 max-w-[220px]">
                      <p className="font-semibold text-slate-800 truncate">
                        {ord.bouquetType}
                      </p>
                      <p className="text-[10px] text-slate-400">{ord.qty} buket</p>
                    </td>
                    <td className="py-2.5 px-2 font-semibold text-slate-900 whitespace-nowrap">
                      {formatRupiah(ord.totalPrice)}
                    </td>
                    <td className="py-2.5 px-2 whitespace-nowrap">
                      {(() => {
                        const [datePart, timePart] = String(ord.deliveryDate || "").split(" ");
                        return (
                          <>
                            <p className="font-medium text-slate-700">{datePart || "-"}</p>
                            {timePart && (
                              <p className="text-[10px] text-slate-400">{timePart}</p>
                            )}
                          </>
                        );
                      })()}
                    </td>
                    <td className="py-2.5 px-2 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusBadgeClass(
                          ord.status
                        )}`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-2.5 pl-2 pr-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          title="Lihat Detail Pesanan"
                          onClick={() => setDetailOrder(ord)}
                          className="p-1.5 rounded-md text-slate-500 hover:text-[#101d3b] hover:bg-slate-100 transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Update Status Pesanan"
                          onClick={() => openStatusModal(ord)}
                          className="p-1.5 rounded-md text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* MODAL: LIHAT DETAIL PESANAN */}
      {detailOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Detail Pesanan {detailOrder.orderCode}
              </h3>
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs text-slate-700">
              <p>
                <span className="text-slate-400">Pelanggan:</span>{" "}
                <strong className="text-slate-900">{detailOrder.customerName}</strong> (
                {detailOrder.customerPhone})
              </p>
              <p>
                <span className="text-slate-400">Produk:</span>{" "}
                <strong>{detailOrder.bouquetType}</strong> ({detailOrder.qty} buket)
              </p>
              <p>
                <span className="text-slate-400">Total Bayar:</span>{" "}
                <strong>{formatRupiah(detailOrder.totalPrice)}</strong>
              </p>
              <p>
                <span className="text-slate-400">Jadwal Kirim:</span>{" "}
                {detailOrder.deliveryDate}
              </p>
              <p>
                <span className="text-slate-400">Status:</span>{" "}
                <span className="font-semibold">{detailOrder.status}</span>
              </p>
              {detailOrder.note && (
                <p className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-slate-600">
                  Catatan: {detailOrder.note}
                </p>
              )}
            </div>
            <div className="flex justify-end mt-4">
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                className="px-4 py-1.5 rounded-lg bg-[#101d3b] text-white text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: UPDATE STATUS PESANAN */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveStatus}
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Update Status Pesanan
              </h3>
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs font-semibold text-slate-800 mb-3">
              {editingOrder.orderCode} • {editingOrder.customerName}
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">
                  Status Pesanan / Produksi
                </label>
                <select
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white"
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">
                  Catatan
                </label>
                <textarea
                  rows={3}
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="Catatan progres perangkaian atau pengiriman..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#101d3b] text-white text-xs font-semibold"
              >
                Simpan Status
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
