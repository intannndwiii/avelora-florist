import { MailOpen, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatIDR } from '../../lib/formatters';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.unitPrice ?? item.price ?? 0) * Number(item.quantity ?? item.qty ?? 0),
    0
  );
  const totalCount = items.reduce((sum, item) => sum + Number(item.quantity ?? item.qty ?? 0), 0);

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-avelora-charcoal/50 backdrop-blur-xs">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-avelora-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-avelora-charcoal/10 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5 text-left">
            <ShoppingBag className="h-5 w-5 text-avelora-sage" />
            <div>
              <h2 className="font-display text-2xl font-bold text-avelora-charcoal leading-none">
                Keranjang Belanja
              </h2>
              <p className="mt-0.5 text-xs text-avelora-charcoal/60">
                {totalCount} item siap dipesan
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-avelora-charcoal/10 text-avelora-charcoal transition hover:bg-avelora-cream"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3.5 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-avelora-charcoal/20 bg-white/70 px-6 py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-avelora-rose" />
              <p className="font-display mt-3 text-2xl font-bold text-avelora-charcoal">
                Keranjang Masih Kosong
              </p>
              <p className="mt-1 text-xs text-avelora-charcoal/65">
                Rangkai bouket custom per tangkai atau pilih koleksi signature kami terlebih dahulu.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-full bg-avelora-sage px-5 py-2.5 text-xs font-bold text-white transition hover:bg-avelora-charcoal"
              >
                Mulai Belanja
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-avelora-charcoal/10 bg-white p-4 text-left shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-avelora-charcoal">{item.title}</h3>
                    {item.paper && (
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-avelora-charcoal/70">
                        <span
                          className="inline-block h-3 w-3 rounded-full border"
                          style={{
                            backgroundColor: item.paper.colorHex,
                            borderColor: item.paper.borderHex,
                          }}
                        />
                        <span>Kertas: {item.paper.name}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Hapus ${item.title}`}
                    className="rounded-lg p-1.5 text-avelora-charcoal/45 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {item.stems && item.stems.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.stems.map((stem) => (
                      <span
                        key={`${item.id}-${stem.id}`}
                        className="rounded-full bg-avelora-cream px-2.5 py-0.5 text-[11px] font-medium text-avelora-charcoal/80"
                      >
                        {stem.qty}x {stem.name}
                      </span>
                    ))}
                  </div>
                )}

                {item.greetingCard && (
                  <div className="mt-2.5 rounded-xl border border-avelora-rose/30 bg-avelora-rose/10 p-2.5 text-[11px] text-avelora-charcoal/80">
                    <div className="flex items-center gap-1.5 font-semibold text-avelora-charcoal">
                      <MailOpen className="h-3.5 w-3.5 text-avelora-sage" />
                      Kartu Ucapan ({item.greetingCard.styleName})
                    </div>
                    {(item.greetingCard.to || item.greetingCard.from) && (
                      <p className="mt-0.5 text-[11px]">
                        Untuk: <strong>{item.greetingCard.to || '-'}</strong> • Dari:{' '}
                        <strong>{item.greetingCard.from || '-'}</strong>
                      </p>
                    )}
                    {item.greetingCard.message && (
                      <p className="mt-0.5 italic">“{item.greetingCard.message}”</p>
                    )}
                  </div>
                )}

                <div className="mt-3.5 flex items-center justify-between border-t border-avelora-charcoal/10 pt-3">
                  <div className="flex items-center gap-1.5 rounded-full border border-avelora-charcoal/15 bg-avelora-cream/60 p-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, Number(item.quantity ?? item.qty ?? 1) - 1)}
                      className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white"
                      aria-label="Kurangi jumlah"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[20px] text-center text-xs font-bold">
                      {Number(item.quantity ?? item.qty ?? 1)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, Number(item.quantity ?? item.qty ?? 1) + 1)}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-avelora-sage text-white hover:bg-avelora-charcoal"
                      aria-label="Tambah jumlah"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <span className="text-sm font-bold text-avelora-sage">
                    {formatIDR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-avelora-charcoal/10 bg-white p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-avelora-charcoal/70">Subtotal Bouket</span>
              <span className="font-display text-2xl font-bold text-avelora-charcoal">
                {formatIDR(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-left text-[11px] text-avelora-charcoal/55">
              Pilih pengiriman Gojek / Ambil di Studio &amp; bayar QRIS di langkah berikutnya.
            </p>
            <button
              type="button"
              onClick={onProceedCheckout}
              className="mt-4 w-full rounded-full bg-avelora-sage py-3.5 text-sm font-bold text-avelora-cream shadow-md transition hover:bg-avelora-charcoal"
            >
              Checkout Sekarang
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
