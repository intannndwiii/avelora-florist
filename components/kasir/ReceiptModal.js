'use client';

import { Printer, Download, X } from 'lucide-react';

function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export default function ReceiptModal({ data, onClose }) {
  if (!data || !data.sale) return null;
  const { sale, items = [], store = {}, cashierName } = data;

  function handlePrint() {
    window.print();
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
              <span>{sale.createdAt}</span>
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

        <div className="flex items-center gap-2 px-5 py-3.5 bg-stone-50 border-t border-stone-200 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium transition"
          >
            <Printer className="w-4 h-4" />
            Cetak Struk
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white hover:bg-stone-100 text-stone-700 border border-stone-300 text-sm font-medium transition"
          >
            <Download className="w-4 h-4" />
            Simpan PDF
          </button>
        </div>
      </div>
    </div>
  );
}
