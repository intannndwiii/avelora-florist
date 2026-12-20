'use client';

import { useState } from 'react';
import { Printer, Download, X, Check } from 'lucide-react';
import { jsPDF } from 'jspdf';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

function formatWIBDateTime(value) {
  if (!value) return '-';
  const raw = String(value).trim();
  const isoCandidate = raw.includes('T') ? raw : raw.replace(' ', 'T') + (raw.endsWith('Z') ? '' : 'Z');
  const parsed = new Date(isoCandidate);
  if (Number.isNaN(parsed.getTime())) return raw;
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(parsed) + ' WIB';
}

export default function ReceiptModal({ data, onClose }) {
  const [pdfStatus, setPdfStatus] = useState('idle');
  if (!data || !data.sale) return null;
  const { sale, items = [], store = {}, cashierName } = data;

  function handlePrint() {
    window.print();
  }

  function handleDownloadPdf() {
    setPdfStatus('downloading');
    const doc = new jsPDF({ unit: 'mm', format: [80, 180] });
    doc.setFont('courier', 'normal');
    let y = 10;
    const left = 6;
    const right = 74;

    doc.setFontSize(10);
    doc.setFont('courier', 'bold');
    doc.text(store.storeName || 'AVELORA Florist & Gift Studio', 40, y, { align: 'center' });
    y += 5;
    doc.setFontSize(7.5);
    doc.setFont('courier', 'normal');
    if (store.storeAddress) {
      doc.text(String(store.storeAddress), 40, y, { align: 'center', maxWidth: 68 });
      y += 5;
    }
    if (store.storePhone) {
      doc.text(`Telp: ${store.storePhone}`, 40, y, { align: 'center' });
      y += 4;
    }
    doc.text('------------------------------------------', left, y);
    y += 4;

    const meta = [
      ['No. Transaksi', sale.invoiceNo || '-'],
      ['Tanggal', formatWIBDateTime(sale.createdAt)],
      ['Kasir', cashierName || sale.cashierName || '-'],
      ['Pembayaran', sale.paymentMethod || '-'],
    ];
    meta.forEach(([k, v]) => {
      doc.text(k, left, y);
      doc.text(String(v), right, y, { align: 'right' });
      y += 4;
    });
    doc.text('------------------------------------------', left, y);
    y += 4;

    items.forEach((item) => {
      doc.setFont('courier', 'bold');
      doc.text(String(item.productName || ''), left, y, { maxWidth: 68 });
      y += 4;
      doc.setFont('courier', 'normal');
      doc.text(`${item.quantity} x ${formatRp(item.unitPrice)}`, left, y);
      doc.text(formatRp(item.subtotal), right, y, { align: 'right' });
      y += 4.5;
    });
    doc.text('------------------------------------------', left, y);
    y += 4;

    const totals = [
      ['Subtotal', formatRp(sale.subtotal)],
      ...(sale.discount > 0 ? [['Diskon', `-${formatRp(sale.discount)}`]] : []),
      ...(sale.tax > 0 ? [['Pajak', formatRp(sale.tax)]] : []),
      ['TOTAL', formatRp(sale.total)],
      ['Diterima', formatRp(sale.amountPaid)],
      ['Kembalian', formatRp(sale.changeAmount)],
    ];
    totals.forEach(([k, v]) => {
      doc.setFont('courier', k === 'TOTAL' ? 'bold' : 'normal');
      doc.text(k, left, y);
      doc.text(v, right, y, { align: 'right' });
      y += 4.5;
    });

    y += 3;
    doc.setFont('courier', 'normal');
    doc.text(store.receiptFooter || 'Terima kasih telah berbelanja!', 40, y, {
      align: 'center',
      maxWidth: 68,
    });

    doc.save(`Struk-${sale.invoiceNo || 'AVELORA'}.pdf`);
    setPdfStatus('saved');
    setTimeout(() => setPdfStatus('idle'), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 print:bg-white print:p-0">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden print:shadow-none print:max-w-full">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200 print:hidden">
          <h3 className="font-semibold text-stone-800">Struk Pembelian</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div id="receipt-content" className="p-6 text-xs font-mono text-stone-800 space-y-3">
          <div className="text-center border-b border-dashed border-stone-300 pb-3">
            <p className="text-base font-bold">{store.storeName || 'AVELORA Florist & Gift Studio'}</p>
            <p className="text-[11px] text-stone-500">{store.storeAddress}</p>
            <p className="text-[11px] text-stone-500">Telp: {store.storePhone}</p>
          </div>

          <div className="space-y-1 border-b border-dashed border-stone-300 pb-3">
            <div className="flex justify-between">
              <span>No. Transaksi</span>
              <span className="font-semibold">{sale.invoiceNo}</span>
            </div>
            <div className="flex justify-between">
              <span>Tanggal</span>
              <span>{formatWIBDateTime(sale.createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span>Kasir</span>
              <span>{cashierName || sale.cashierName || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span>Pembayaran</span>
              <span>{sale.paymentMethod}</span>
            </div>
          </div>

          <div className="space-y-2 border-b border-dashed border-stone-300 pb-3">
            {items.map((item, idx) => (
              <div key={idx}>
                <p className="font-semibold">{item.productName}</p>
                <div className="flex justify-between text-stone-600">
                  <span>
                    {item.quantity} x {formatRp(item.unitPrice)}
                  </span>
                  <span>{formatRp(item.subtotal)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1 border-b border-dashed border-stone-300 pb-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatRp(sale.subtotal)}</span>
            </div>
            {sale.discount > 0 && (
              <div className="flex justify-between text-rose-600">
                <span>Diskon</span>
                <span>-{formatRp(sale.discount)}</span>
              </div>
            )}
            {sale.tax > 0 && (
              <div className="flex justify-between">
                <span>Pajak</span>
                <span>{formatRp(sale.tax)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold pt-1">
              <span>TOTAL</span>
              <span>{formatRp(sale.total)}</span>
            </div>
            <div className="flex justify-between">
              <span>Diterima</span>
              <span>{formatRp(sale.amountPaid)}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Kembalian</span>
              <span>{formatRp(sale.changeAmount)}</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-stone-500 pt-1">
            {store.receiptFooter || 'Terima kasih telah berbelanja!'}
          </p>
        </div>

        <div className="space-y-2 px-5 py-3.5 bg-stone-50 border-t border-stone-200 print:hidden">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium transition"
            >
              <Printer className="w-4 h-4" />
              Cetak Struk
            </button>
            <button
              onClick={handleDownloadPdf}
              disabled={pdfStatus === 'downloading'}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-sm font-medium transition ${
                pdfStatus === 'saved'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-300'
              }`}
            >
              {pdfStatus === 'saved' ? (
                <>
                  <Check className="w-4 h-4" />
                  PDF Tersimpan
                </>
              ) : pdfStatus === 'downloading' ? (
                'Mengunduh...'
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Simpan PDF
                </>
              )}
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 px-3 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold transition"
          >
            Selesai / Transaksi Baru
          </button>
        </div>
      </div>
    </div>
  );
}
