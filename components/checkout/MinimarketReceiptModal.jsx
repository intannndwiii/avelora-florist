import { useState } from 'react';
import { Check, Copy, Download, Printer, ReceiptText, Share2, X } from 'lucide-react';
import { formatIDR } from '../../lib/formatters';

export default function MinimarketReceiptModal({ isOpen, onClose, order, storeSettings }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !order) return null;

  const storeName = storeSettings?.storeName || 'AVELORA FLORIST & GIFT STUDIO';
  const address = storeSettings?.address || 'Jl. Kemang Raya No. 48, Jakarta Selatan 12730';
  const phone = storeSettings?.phone || '021-7194820';

  const receiptNo =
    order.receiptNo || `TRX-${(order.orderCode || '000000').replace(/[^A-Z0-9]/gi, '')}`;
  const items =
    Array.isArray(order.items) && order.items.length > 0
      ? order.items
      : [
          {
            name: order.bouquetType || 'Custom Bouquet AVELORA',
            qty: 1,
            price: Number(order.subtotal || order.totalAmount || 0),
          },
        ];

  const subtotal = Number(order.subtotal ?? order.totalAmount ?? 0);
  const discount = Number(order.discountAmount ?? 0);
  const shippingFee = Number(order.shippingFee ?? 0);
  const total = Number(order.totalAmount ?? Math.max(0, subtotal - discount + shippingFee));
  const paid = Number(order.paidAmount ?? (order.paymentStatus === 'Lunas' ? total : 0));
  const change = Number(order.changeAmount ?? Math.max(0, paid - total));

  const handlePrint = () => {
    window.print();
  };

  const handleShareOrCopy = async () => {
    const lines = [
      `================================`,
      `${storeName.toUpperCase()}`,
      `${address}`,
      `Telp: ${phone}`,
      `================================`,
      `No. Transaksi : ${receiptNo}`,
      `Kode Pesanan  : ${order.orderCode}`,
      `Tanggal       : ${order.createdAt}`,
      `Pelanggan     : ${order.customerName}`,
      `--------------------------------`,
      ...items.map(
        (it) => `${it.name} (${it.qty}x ${formatIDR(it.price)}) = ${formatIDR(it.qty * it.price)}`
      ),
      `--------------------------------`,
      `Subtotal      : ${formatIDR(subtotal)}`,
      ...(discount > 0 ? [`Diskon        : -${formatIDR(discount)}`] : []),
      ...(shippingFee > 0 ? [`Ongkir        : ${formatIDR(shippingFee)}`] : []),
      `TOTAL         : ${formatIDR(total)}`,
      `Metode Bayar  : ${order.paymentMethod} (${order.paymentStatus})`,
      ...(paid > 0 ? [`Dibayar       : ${formatIDR(paid)}`] : []),
      ...(change > 0 ? [`Kembalian     : ${formatIDR(change)}`] : []),
      `================================`,
      `Terima kasih! Semua Bisa Dibuketkan.`,
    ].join('\n');

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Struk AVELORA ${order.orderCode}`,
          text: lines,
        });
        return;
      }
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-[#0F172A]/55 p-4 backdrop-blur-xs print:bg-white print:p-0"
      onClick={onClose}
    >
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #avelora-thermal-receipt, #avelora-thermal-receipt * { visibility: visible !important; }
          #avelora-thermal-receipt {
            position: fixed !important;
            left: 50% !important;
            top: 0 !important;
            transform: translateX(-50%) !important;
            width: 80mm !important;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>

      <div
        className="w-full max-w-md rounded-3xl border border-[#BAE6FD] bg-[#F8FAFC] p-4 shadow-2xl sm:p-5 print:max-w-none print:border-0 print:bg-white print:p-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls (hidden on print) */}
        <div className="mb-3 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
              <ReceiptText className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[#0F172A]">Struk Digital AVELORA</h3>
              <p className="text-[11px] text-[#64748B]">{receiptNo}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-white p-1.5 text-[#64748B] shadow-xs hover:bg-[#FCE7F3] hover:text-[#EC4899]"
            aria-label="Tutup struk"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Thermal Minimarket Paper */}
        <div
          id="avelora-thermal-receipt"
          className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white px-5 py-6 font-mono text-[11px] leading-relaxed text-[#0F172A] shadow-sm"
        >
          {/* Header */}
          <div className="text-center">
            <p className="text-sm font-black tracking-wider text-[#0284C7]">
              {storeName.toUpperCase()}
            </p>
            <p className="mt-0.5 text-[10px] text-[#475569]">{address}</p>
            <p className="text-[10px] text-[#475569]">
              Telp: {phone} • IG: {storeSettings?.instagram || '@avelora.florist'}
            </p>
            <p className="mt-1 inline-block rounded bg-[#FDF2F8] px-2 py-0.5 text-[9px] font-bold text-[#EC4899]">
              SEMUA BISA DIBUKETKAN
            </p>
          </div>

          <div className="my-3 border-t border-dashed border-[#94A3B8]" />

          {/* Meta */}
          <div className="space-y-0.5 text-[10px]">
            <div className="flex justify-between">
              <span className="text-[#64748B]">No. Struk</span>
              <span className="font-bold">{receiptNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Kode Order</span>
              <span className="font-bold text-[#0284C7]">{order.orderCode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Tanggal</span>
              <span>{order.createdAt}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Pelanggan</span>
              <span className="font-bold">{order.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Pengiriman</span>
              <span>{order.courier}</span>
            </div>
          </div>

          <div className="my-3 border-t border-dashed border-[#94A3B8]" />

          {/* Items */}
          <div className="space-y-2">
            {items.map((item, idx) => (
              <div key={`${item.name}-${idx}`}>
                <p className="font-bold text-[#0F172A]">{item.name}</p>
                <div className="flex justify-between text-[10px] text-[#475569]">
                  <span>
                    {item.qty} x {formatIDR(item.price)}
                  </span>
                  <span className="font-bold text-[#0F172A]">
                    {formatIDR((item.qty || 1) * (item.price || 0))}
                  </span>
                </div>
              </div>
            ))}
            {order.koreanWrap && (
              <p className="text-[10px] text-[#64748B]">
                • Korean Wrap: <strong className="text-[#0F172A]">{order.koreanWrap}</strong>
              </p>
            )}
          </div>

          <div className="my-3 border-t border-dashed border-[#94A3B8]" />

          {/* Summary Breakdown */}
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatIDR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#EC4899]">
                <span>Diskon Voucher</span>
                <span>-{formatIDR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Ongkos Kirim</span>
              <span>{shippingFee > 0 ? formatIDR(shippingFee) : 'Rp 0'}</span>
            </div>
            <div className="flex justify-between border-t border-dashed border-[#CBD5E1] pt-1.5 text-xs font-black text-[#0F172A]">
              <span>TOTAL BAYAR</span>
              <span className="text-[#0284C7]">{formatIDR(total)}</span>
            </div>
          </div>

          <div className="my-3 border-t border-dashed border-[#94A3B8]" />

          {/* Payment */}
          <div className="space-y-0.5 text-[10px]">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Metode Bayar</span>
              <span className="font-bold">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Status Bayar</span>
              <span className="font-bold uppercase">{order.paymentStatus}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Dibayar</span>
              <span>{formatIDR(paid)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Kembalian</span>
              <span>{formatIDR(change)}</span>
            </div>
          </div>

          <div className="my-3 border-t border-dashed border-[#94A3B8]" />

          {/* Footer */}
          <div className="text-center text-[10px] text-[#475569]">
            <p className="font-bold text-[#0F172A]">TERIMA KASIH TELAH BERBELANJA!</p>
            <p>Simpan struk ini untuk lacak pesanan, ulasan, atau pengajuan bantuan/retur.</p>
            <p className="mt-1 font-bold text-[#EC4899]">*** AVELORA STUDIO ***</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-3 gap-2 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[#BAE6FD] bg-white px-3 py-2.5 text-xs font-bold text-[#0284C7] transition hover:bg-[#E0F2FE]"
          >
            <Download className="h-3.5 w-3.5" />
            PDF
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#38BDF8] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition hover:brightness-105"
          >
            <Printer className="h-3.5 w-3.5" />
            Cetak
          </button>
          <button
            type="button"
            onClick={handleShareOrCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#EC4899] to-[#F472B6] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition hover:brightness-105"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" /> Disalin
              </>
            ) : typeof navigator !== 'undefined' && navigator.share ? (
              <>
                <Share2 className="h-3.5 w-3.5" /> Bagikan
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Salin
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
