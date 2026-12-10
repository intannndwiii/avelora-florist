import { useMemo, useState } from 'react';
import { Printer, ReceiptText, Search, X } from 'lucide-react';
import { OrderStatusBadge, PaymentStatusBadge } from '../../admin/components/StatusBadge';
import { useAdminData } from '../../admin/context/useAdminData';
import { formatIDR } from '../../../lib/formatters';

export default function KasirOrdersPage() {
  const { orders, storeSettings } = useAdminData();
  const [search, setSearch] = useState('');
  const [receiptOrder, setReceiptOrder] = useState(null);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter(
      (o) =>
        !q ||
        o.orderCode.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.paymentMethod.toLowerCase().includes(q)
    );
  }, [orders, search]);

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="text-left">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Riwayat Transaksi &amp; Cetak Struk Kasir
          </h2>
          <p className="text-xs text-[#64748B]">
            Daftar seluruh transaksi masuk studio beserta opsi cetak nota pesanan.
          </p>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A8476]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode / pelanggan / metode..."
            className="w-full rounded-xl border border-[#DFD6C7] bg-[#F8FAFC] py-2 pl-8 pr-3 text-xs outline-none focus:border-[#0284C7] focus:bg-white sm:w-64"
          />
        </div>
      </section>

      <section className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                <th className="rounded-tl-xl px-3.5 py-3">Kode</th>
                <th className="px-3.5 py-3">Pelanggan</th>
                <th className="px-3.5 py-3">Pesanan</th>
                <th className="px-3.5 py-3">Pembayaran</th>
                <th className="px-3.5 py-3">Status</th>
                <th className="px-3.5 py-3">Total</th>
                <th className="rounded-tr-xl px-3.5 py-3 text-right">Struk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3ECE2]">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#F8FAFC]/60">
                  <td className="px-3.5 py-3 font-bold text-[#0F172A]">{ord.orderCode}</td>
                  <td className="px-3.5 py-3 font-semibold text-[#0F172A]">{ord.customerName}</td>
                  <td className="max-w-xs px-3.5 py-3">
                    <p className="font-semibold text-[#0F172A]">{ord.bouquetType}</p>
                    <p className="truncate text-[11px] text-[#64748B]">{ord.composition}</p>
                  </td>
                  <td className="px-3.5 py-3">
                    <p className="font-semibold">{ord.paymentMethod}</p>
                    <PaymentStatusBadge status={ord.paymentStatus} />
                  </td>
                  <td className="px-3.5 py-3">
                    <OrderStatusBadge status={ord.status} />
                  </td>
                  <td className="px-3.5 py-3 font-bold text-[#0F172A]">
                    {formatIDR(ord.totalAmount)}
                  </td>
                  <td className="px-3.5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setReceiptOrder(ord)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0284C7] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#0F172A]"
                    >
                      <ReceiptText className="h-3.5 w-3.5" />
                      Struk
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {receiptOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border border-[#E6DDD0] bg-white p-6 text-left shadow-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-[#DFD6C7] pb-3">
              <div>
                <p className="font-display text-xl font-bold text-[#0F172A]">
                  {storeSettings.storeName}
                </p>
                <p className="text-[10px] text-[#64748B]">{storeSettings.address}</p>
              </div>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="rounded-lg p-1 text-[#64748B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 space-y-1.5 text-xs">
              <p>
                <strong>Kode:</strong> {receiptOrder.orderCode}
              </p>
              <p>
                <strong>Pelanggan:</strong> {receiptOrder.customerName}
              </p>
              <p>
                <strong>Komposisi:</strong> {receiptOrder.composition}
              </p>
              <p>
                <strong>Korean Wrap:</strong> {receiptOrder.koreanWrap}
              </p>
              <p>
                <strong>Pengiriman:</strong> {receiptOrder.courier}
              </p>
              <p className="pt-2 text-sm font-bold text-[#0F172A]">
                Total: {formatIDR(receiptOrder.totalAmount)} ({receiptOrder.paymentMethod})
              </p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-bold text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                Cetak
              </button>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="rounded-xl border border-[#DFD6C7] px-4 py-2 text-xs font-bold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
