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
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#0F172A]/60 p-4 backdrop-blur-xs print:bg-white print:p-0"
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
        className="my-auto w-full max-w-md rounded-3xl border border-[#1E3A8A]/15 bg-[#FFFDF9] p-4 shadow-2xl sm:p-5 print:max-w-none print:border-0 print:bg-white print:p-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls (hidden on print) */}
        <div className="mb-3 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E3A8A]">
              <ReceiptText className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[#0F172A]">
                Avelora Boutique E-Receipt
              </h3>
              <p className="text-[11px] text-[#64748B]">{receiptNo}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-white p-1.5 text-[#64748B] shadow-xs hover:bg-[#EFF6FF] hover:text-[#1E3A8A]"
            aria-label="Tutup struk"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Boutique E-Receipt Card */}
        <div
          id="avelora-thermal-receipt"
          className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white text-xs leading-relaxed text-[#0F172A] shadow-sm"
        >
          {/* Navy Header */}
          <div className="bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1E40AF] px-5 py-4 text-center text-white">
            <p className="font-serif text-xs font-bold tracking-[0.22em] text-[#E2E8F0]">
              {storeName.toUpperCase()}
            </p>
            <p className="mt-0.5 text-[10px] text-[#CBD5E1]">{address}</p>
            <span className="mt-2 inline-block rounded-full border border-white/25 bg-white/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#BFDBFE]">
              {order.paymentStatus === 'Lunas'
                ? `LUNAS • ${order.paymentMethod || 'QRIS INSTAN'}`
                : 'MENUNGGU VERIFIKASI'}
            </span>
          </div>

          <div className="p-5">
            {/* Meta */}
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-[#64748B]">No. E-Receipt</span>
                <span className="font-bold text-[#0F172A]">{receiptNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Kode Order</span>
                <span className="font-bold text-[#1E3A8A]">{order.orderCode}</span>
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

            <div className="my-3.5 border-t border-dashed border-[#CBD5E1]" />

            {/* Items */}
            <div className="space-y-2">
              {items.map((item, idx) => (
                <div key={`${item.name}-${idx}`}>
                  <p className="font-bold text-[#0F172A]">{item.name}</p>
                  <div className="flex justify-between text-[11px] text-[#475569]">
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
                <p className="text-[11px] text-[#64748B]">
                  • Korean Wrap: <strong className="text-[#0F172A]">{order.koreanWrap}</strong>
                </p>
              )}
            </div>

            {(order.greetingCardNote || order.greetingCard?.message) && (
              <div className="mt-3 rounded-xl border border-[#1E3A8A]/15 bg-[#EFF6FF]/60 p-2.5 text-[11px] italic text-[#1E3A8A]">
                Kartu Ucapan: “{order.greetingCardNote || order.greetingCard?.message}”
              </div>
            )}

            <div className="my-3.5 border-t border-dashed border-[#CBD5E1]" />

            {/* Summary Breakdown */}
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Subtotal Buket</span>
                <span>{formatIDR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Diskon Voucher</span>
                  <span>-{formatIDR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#64748B]">Ongkos Kirim</span>
                <span>{shippingFee > 0 ? formatIDR(shippingFee) : 'Gratis (Rp 0)'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Metode Pembayaran</span>
                <span className="font-semibold text-[#0F172A]">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-sm font-extrabold text-[#0F172A]">
                <span>Total Pembayaran</span>
                <span className="text-[#1E3A8A]">{formatIDR(total)}</span>
              </div>
            </div>

            {/* Verified Stamp & Small QR */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#1E3A8A]">
                  AVELORA VERIFIED E-RECEIPT
                </p>
                <p className="mt-0.5 text-[10px] text-[#64748B]">
                  Simpan E-Receipt ini untuk lacak pesanan &amp; layanan studio.
                </p>
              </div>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=72x72&data=${encodeURIComponent(
                  `${receiptNo}-${order.orderCode}`
                )}`}
                alt="QR Verifikasi E-Receipt"
                className="h-12 w-12 shrink-0 rounded-lg bg-white p-1"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons (Navy Blue Palette) */}
        <div className="mt-4 flex flex-col gap-2 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1E3A8A] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#0F172A]"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh E-Receipt (PDF)
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1E3A8A]/30 bg-white px-3 py-2 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#EFF6FF]"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak
            </button>
            <button
              type="button"
              onClick={handleShareOrCopy}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1E3A8A]/30 bg-white px-3 py-2 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#EFF6FF]"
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
                  <Copy className="h-3.5 w-3.5" /> Bagikan
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
