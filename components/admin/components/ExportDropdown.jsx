"use client";

import React, { useState, useRef, useEffect } from "react";
import { Download, ChevronDown, FileSpreadsheet, FileText } from "lucide-react";

/**
 * Reusable Export dropdown button for Admin tables (.xlsx and .pdf).
 * @param {Object} props
 * @param {string} props.title - Report title shown in PDF header
 * @param {string} [props.summary] - Short summary line shown in PDF
 * @param {string} props.filenamePrefix - Base filename without extension
 * @param {Array<{header: string, key: string, isNumber?: boolean}>} props.columns
 * @param {Array<Object>} props.rows - Filtered rows matching column keys
 */
export default function ExportDropdown({
  title,
  summary = "",
  filenamePrefix = "avelora-export",
  columns = [],
  rows = [],
}) {
  const [open, setOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const todayStr = () => new Date().toISOString().slice(0, 10);

  const handleExportExcel = async () => {
    setOpen(false);
    setExporting(true);
    try {
      const ExcelJS = (await import("exceljs")).default;
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");

      worksheet.columns = columns.map((c) => ({ header: c.header, key: c.key }));

      rows.forEach((r) => {
        const rowObj = {};
        columns.forEach((c) => {
          rowObj[c.key] = c.isNumber ? Number(r[c.key] ?? 0) : (r[c.key] ?? "-");
        });
        worksheet.addRow(rowObj);
      });

      worksheet.getRow(1).font = { bold: true };

      worksheet.columns.forEach((col) => {
        let maxLen = String(col.header || "").length;
        col.eachCell({ includeEmpty: true }, (cell) => {
          const len = String(cell.value ?? "").length;
          if (len > maxLen) maxLen = len;
        });
        col.width = Math.min(48, maxLen + 4);
      });

      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${filenamePrefix}-${todayStr()}.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  const handleExportPdf = async () => {
    setOpen(false);
    setExporting(true);
    try {
      const { jsPDF } = await import("jspdf");
      const autoTable = (await import("jspdf-autotable")).default;

      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const dateLabel = new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

      // Header
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(16, 29, 59); // #101d3b navy
      doc.text("AVELORA FLORIST STUDIO", 14, 15);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(51, 65, 85);
      doc.text(title || "Laporan Data", 14, 21);

      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`Tanggal Ekspor: ${dateLabel}`, 283, 15, { align: "right" });
      if (summary) {
        doc.text(summary, 283, 21, { align: "right" });
      }

      const head = [columns.map((c) => c.header)];
      const body = rows.map((r) =>
        columns.map((c) => {
          const val = r[c.key];
          if (c.isNumber && typeof val === "number") {
            return val.toLocaleString("id-ID");
          }
          return String(val ?? "-");
        })
      );

      autoTable(doc, {
        startY: 26,
        head,
        body,
        theme: "grid",
        styles: {
          fontSize: 8,
          cellPadding: 2.5,
          textColor: [15, 23, 42],
          lineColor: [226, 232, 240],
          lineWidth: 0.2,
        },
        headStyles: {
          fillColor: [16, 29, 59], // #101d3b navy
          textColor: [255, 255, 255],
          fontStyle: "bold",
          fontSize: 8.5,
        },
        alternateRowStyles: {
          fillColor: [248, 250, 252],
        },
        didDrawPage: (data) => {
          const pageCount = doc.internal.getNumberOfPages();
          doc.setFontSize(8);
          doc.setTextColor(148, 163, 184);
          doc.text(
            `Halaman ${data.pageNumber} dari ${pageCount}`,
            283,
            doc.internal.pageSize.getHeight() - 8,
            { align: "right" }
          );
        },
      });

      doc.save(`${filenamePrefix}-${todayStr()}.pdf`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        disabled={exporting}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-semibold px-3 py-1.5 rounded-lg transition whitespace-nowrap disabled:opacity-60"
      >
        <Download className="w-3.5 h-3.5" />
        {exporting ? "Mengekspor..." : "Export"}
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {open && (
        <div className="absolute right-0 mt-1.5 w-48 rounded-xl border border-slate-200 bg-white py-1 shadow-lg z-40">
          <button
            type="button"
            onClick={handleExportExcel}
            className="w-full flex items-center gap-2 px-3 py-2 text-left text-[11px] font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            Export Excel (.xlsx)
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            className="w-full flex items-center gap-2 px-3 py-2 text-left text-[11px] font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <FileText className="w-3.5 h-3.5 text-rose-600" />
            Export PDF (.pdf)
          </button>
        </div>
      )}
    </div>
  );
}
