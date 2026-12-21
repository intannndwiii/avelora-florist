'use client';

import { useEffect, useState } from 'react';
import { Printer, BarChart3, FileSpreadsheet, FileText } from 'lucide-react';
import ExcelJS from 'exceljs';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

function getTodayWIB() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
}

export default function LaporanKasirPage() {
  const today = getTodayWIB();
  const [data, setData] = useState(null);
  const [dateFrom, setDateFrom] = useState(today);
  const [dateTo, setDateTo] = useState(today);

  const setQuickRange = (range) => {
    const end = getTodayWIB();
    if (range === 'today') {
      setDateFrom(end);
      setDateTo(end);
    } else if (range === '7days') {
      const start = new Date();
      start.setDate(start.getDate() - 6);
      setDateFrom(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(start));
      setDateTo(end);
    } else {
      setDateFrom('');
      setDateTo('');
    }
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (dateFrom) params.set('dateFrom', dateFrom);
    if (dateTo) params.set('dateTo', dateTo);
    fetch(`/api/kasir/reports?${params.toString()}`)
      .then((r) => r.json())
      .then(setData);
  }, [dateFrom, dateTo]);

  const getFileDateStamp = () => {
    const [y, m, d] = getTodayWIB().split('-');
    return `${d}-${m}-${y}`;
  };

  const getPeriodLabel = () => {
    if (dateFrom && dateTo) return `${dateFrom} s/d ${dateTo}`;
    if (dateFrom) return `Mulai ${dateFrom}`;
    if (dateTo) return `Sampai ${dateTo}`;
    return 'Semua Periode';
  };

  const handleExportExcel = async () => {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Laporan Kasir');

    ws.columns = [
      { width: 42 },
      { width: 18 },
      { width: 22 },
    ];

    const thinBorder = {
      top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
      right: { style: 'thin', color: { argb: 'FFCBD5E1' } },
    };

    const styleHeaderRow = (row) => {
      row.eachCell((cell) => {
        cell.font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 11 };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E293B' } };
        cell.border = thinBorder;
        cell.alignment = { vertical: 'middle' };
      });
      row.height = 22;
    };

    const titleRow = ws.addRow(['AVELORA Florist & Gift Studio - Laporan Penjualan Kasir']);
    ws.mergeCells('A1:C1');
    titleRow.getCell(1).font = { bold: true, size: 13, color: { argb: 'FF0F172A' } };
    titleRow.height = 24;

    const summaryRows = [
      ['Periode', getPeriodLabel(), ''],
      ['Total Transaksi Berhasil', data?.summary?.totalTransactions || 0, ''],
      ['Total Pendapatan Pribadi', data?.summary?.totalRevenue || 0, ''],
    ];
    summaryRows.forEach((r, idx) => {
      const row = ws.addRow(r);
      row.eachCell((cell) => {
        cell.border = thinBorder;
      });
      if (idx === 2) {
        row.getCell(2).numFmt = '"Rp "#,##0';
        row.getCell(2).font = { bold: true };
      }
    });

    ws.addRow([]);

    const prodHeader = ws.addRow(['Produk Paling Banyak Dijual', 'Qty Terjual', 'Total']);
    styleHeaderRow(prodHeader);
    (data?.topProducts || []).forEach((p) => {
      const row = ws.addRow([p.productName, p.totalQty || 0, p.totalAmount || 0]);
      row.eachCell((cell) => {
        cell.border = thinBorder;
      });
      row.getCell(3).numFmt = '"Rp "#,##0';
    });

    ws.addRow([]);

    const payHeader = ws.addRow(['Metode Pembayaran', 'Jumlah Transaksi', 'Total']);
    styleHeaderRow(payHeader);
    (data?.byPayment || []).forEach((pm) => {
      const row = ws.addRow([pm.paymentMethod, pm.count || 0, pm.total || 0]);
      row.eachCell((cell) => {
        cell.border = thinBorder;
      });
      row.getCell(3).numFmt = '"Rp "#,##0';
    });

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan-Kasir-${getFileDateStamp()}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('AVELORA Florist & Gift Studio', 14, 16);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Laporan Penjualan Kasir • Periode: ${getPeriodLabel()}`, 14, 23);
    doc.text(
      `Total Transaksi: ${data?.summary?.totalTransactions || 0}  |  Total Pendapatan: ${formatRp(
        data?.summary?.totalRevenue
      )}`,
      14,
      30
    );

    autoTable(doc, {
      startY: 36,
      head: [['Produk Terlaris', 'Qty Terjual', 'Total']],
      body: (data?.topProducts || []).map((p) => [
        p.productName,
        `${p.totalQty || 0} terjual`,
        formatRp(p.totalAmount),
      ]),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [30, 58, 138] },
    });

    const nextY = (doc.lastAutoTable?.finalY || 36) + 8;
    autoTable(doc, {
      startY: nextY,
      head: [['Metode Pembayaran', 'Transaksi', 'Total']],
      body: (data?.byPayment || []).map((pm) => [
        pm.paymentMethod,
        `${pm.count || 0}x`,
        formatRp(pm.total),
      ]),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [30, 58, 138] },
    });

    doc.save(`Laporan-Kasir-${getFileDateStamp()}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Laporan Penjualan Kasir</h1>
          <p className="text-sm text-stone-500">Ringkasan transaksi dan produk terlaris Anda</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white transition"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Export Excel
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-xs font-semibold text-white transition"
          >
            <FileText className="w-4 h-4" />
            Export PDF
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-xs font-semibold text-stone-700 transition"
          >
            <Printer className="w-4 h-4" />
            Cetak Laporan
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setQuickRange('today')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
              dateFrom === today && dateTo === today
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
            }`}
          >
            Hari Ini
          </button>
          <button
            type="button"
            onClick={() => setQuickRange('7days')}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white text-stone-700 border border-stone-300 hover:bg-stone-50 transition"
          >
            7 Hari Terakhir
          </button>
          <button
            type="button"
            onClick={() => setQuickRange('all')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
              !dateFrom && !dateTo
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
            }`}
          >
            Semua
          </button>
        </div>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <p className="text-xs font-medium text-stone-500">Total Transaksi Berhasil</p>
          <p className="text-3xl font-bold text-stone-800 mt-1">
            {data?.summary?.totalTransactions || 0}
          </p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm">
          <p className="text-xs font-medium text-stone-500">Total Pendapatan Pribadi</p>
          <p className="text-3xl font-bold text-rose-600 mt-1">
            {formatRp(data?.summary?.totalRevenue)}
          </p>
          <p className="text-[11px] text-stone-400 mt-1">
            Khusus transaksi oleh petugas kasir aktif
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-200 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-rose-600" />
            <h2 className="font-semibold text-stone-800">Produk Paling Banyak Dijual</h2>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Qty</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {(data?.topProducts || []).length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-6 text-center text-stone-400">
                    Belum ada data
                  </td>
                </tr>
              ) : (
                data.topProducts.map((p, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3 font-medium text-stone-800">{p.productName}</td>
                    <td className="px-5 py-3">{p.totalQty}</td>
                    <td className="px-5 py-3 text-right font-semibold">{formatRp(p.totalAmount)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-stone-200">
            <h2 className="font-semibold text-stone-800">Ringkasan Metode Pembayaran</h2>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3">Metode</th>
                <th className="px-5 py-3">Transaksi</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {(data?.byPayment || []).length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-5 py-6 text-center text-stone-400">
                    Belum ada data
                  </td>
                </tr>
              ) : (
                data.byPayment.map((pm, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3 font-medium text-stone-800">{pm.paymentMethod}</td>
                    <td className="px-5 py-3">{pm.count}</td>
                    <td className="px-5 py-3 text-right font-semibold">{formatRp(pm.total)}</td>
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
