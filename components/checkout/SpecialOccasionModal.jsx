import { useState } from 'react';
import { Check, DoorOpen, MessageCircle, ShoppingBag, Sparkles, X } from 'lucide-react';
import {
  GREETING_CARD_STYLES,
  SPECIAL_OCCASIONS,
  STUDIO_INFO,
  WRAPPING_PAPERS,
} from '../../lib/data/floristData';
import { createOrderCode, formatIDR } from '../../lib/formatters';

export default function SpecialOccasionModal({ isOpen, onClose, onAddToCart }) {
  const [occasionId, setOccasionId] = useState(SPECIAL_OCCASIONS[0].id);
  const [selectedConcept, setSelectedConcept] = useState(
    SPECIAL_OCCASIONS[0].recommendedContents[0]
  );
  const [customNotes, setCustomNotes] = useState('');
  const [paperId, setPaperId] = useState(SPECIAL_OCCASIONS[0].defaultPaperId);
  const [budgetAmount, setBudgetAmount] = useState(SPECIAL_OCCASIONS[0].baseEstimate);
  const [cardTo, setCardTo] = useState('');
  const [cardFrom, setCardFrom] = useState('');
  const [cardMessage, setCardMessage] = useState('');
  const [added, setAdded] = useState(false);

  if (!isOpen) return null;

  const activeOccasion =
    SPECIAL_OCCASIONS.find((o) => o.id === occasionId) || SPECIAL_OCCASIONS[0];
  const selectedPaper =
    WRAPPING_PAPERS.find((p) => p.id === paperId) || WRAPPING_PAPERS[0];

  const handleSelectOccasion = (occ) => {
    setOccasionId(occ.id);
    setSelectedConcept(occ.recommendedContents[0]);
    setPaperId(occ.defaultPaperId);
    setBudgetAmount(occ.baseEstimate);
  };

  const handleAddSpecialOrder = (e) => {
    e.preventDefault();
    const detailText = customNotes.trim()
      ? `${selectedConcept} (${customNotes.trim()})`
      : selectedConcept;

    onAddToCart({
      id: `special-${occasionId}-${createOrderCode()}`,
      type: 'special',
      title: `Custom ${activeOccasion.title}`,
      unitPrice: Number(budgetAmount) || activeOccasion.baseEstimate,
      quantity: 1,
      stems: [
        {
          id: selectedConcept,
          name: detailText,
          qty: 1,
          pricePerStem: Number(budgetAmount) || activeOccasion.baseEstimate,
        },
      ],
      paper: selectedPaper,
      greetingCard:
        cardTo.trim() || cardFrom.trim() || cardMessage.trim()
          ? {
              styleId: GREETING_CARD_STYLES[0].id,
              styleName: GREETING_CARD_STYLES[0].name,
              fee: 0,
              to: cardTo.trim(),
              from: cardFrom.trim(),
              message: cardMessage.trim(),
            }
          : null,
    });

    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  const waConsultText = encodeURIComponent(
    `Halo AVELORA Studio! Saya ingin konsultasi di Ruang Custom & Momen Spesial:\n• Momen: ${activeOccasion.title}\n• Konsep Isian: ${selectedConcept}\n• Kertas Bouket: ${selectedPaper.name}\n• Estimasi Budget: ${formatIDR(budgetAmount)}\n• Catatan Request: ${customNotes || '-'}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-avelora-charcoal/65 p-4 backdrop-blur-xs">
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#FFFFFF] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-avelora-charcoal/10 bg-white px-6 py-4">
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-avelora-sage text-white">
              <DoorOpen className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-avelora-sage">
                Ruang Custom &amp; Momen Spesial
              </p>
              <h2 className="font-display text-2xl font-bold text-avelora-charcoal">
                Semua Bisa Dibuketkan untuk Hari Pentingmu
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup ruang custom"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-avelora-charcoal/10 text-avelora-charcoal hover:bg-avelora-cream"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleAddSpecialOrder} className="space-y-6 p-6 text-left">
          {/* 1. Pilih Momen */}
          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-avelora-charcoal/70">
              1. Pilih Momen atau Konsep Acara
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {SPECIAL_OCCASIONS.map((occ) => {
                const active = occ.id === occasionId;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => handleSelectOccasion(occ)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-avelora-sage bg-avelora-sage/10 ring-1 ring-avelora-sage'
                        : 'border-avelora-charcoal/10 bg-white hover:border-avelora-rose'
                    }`}
                  >
                    <p className="font-display text-lg font-bold text-avelora-charcoal">
                      {occ.title}
                    </p>
                    <p className="mt-0.5 text-xs text-avelora-charcoal/65">{occ.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Pilih Isian & Budget */}
          <div className="grid gap-4 rounded-2xl border border-avelora-charcoal/10 bg-white p-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold text-avelora-charcoal/75">
                2. Pilih Konsep Isian Buket
              </p>
              <div className="space-y-2">
                {activeOccasion.recommendedContents.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSelectedConcept(item)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      selectedConcept === item
                        ? 'border-avelora-sage bg-avelora-sage text-white'
                        : 'border-avelora-charcoal/15 bg-avelora-cream/40 text-avelora-charcoal'
                    }`}
                  >
                    <span>{item}</span>
                    {selectedConcept === item && <Sparkles className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-avelora-charcoal/75">
                  Target Budget Buket
                </label>
                <select
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(Number(e.target.value))}
                  className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/40 px-3 py-2 text-sm font-semibold outline-none focus:border-avelora-sage"
                >
                  {[115000, 145000, 175000, 225000, 300000, 450000].map((val) => (
                    <option key={val} value={val}>
                      {formatIDR(val)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-avelora-charcoal/75">
                  Detail Request (Bahan dapur, merek kopi, pecahan uang, dll)
                </label>
                <textarea
                  rows={3}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Contoh: Isi 5 sachet kopi kapal api + 1 boneka toga, atau bumbu dapur + mawar kuning..."
                  className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/40 px-3 py-2 text-xs outline-none focus:border-avelora-sage focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* 3. Warna Kertas & Kartu Ucapan */}
          <div className="grid gap-4 rounded-2xl border border-avelora-charcoal/10 bg-white p-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold text-avelora-charcoal/75">
                3. Warna Kertas Bouket
              </p>
              <div className="flex flex-wrap gap-2">
                {WRAPPING_PAPERS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaperId(p.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      paperId === p.id
                        ? 'border-avelora-sage bg-avelora-sage/10 font-bold'
                        : 'border-avelora-charcoal/15 hover:border-avelora-rose'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border"
                      style={{ backgroundColor: p.colorHex, borderColor: p.borderHex }}
                    />
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-avelora-charcoal/75">
                Kartu Ucapan Gratis (Opsional)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={cardTo}
                  onChange={(e) => setCardTo(e.target.value)}
                  placeholder="Untuk"
                  className="rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/40 px-3 py-1.5 text-xs outline-none focus:border-avelora-sage"
                />
                <input
                  type="text"
                  value={cardFrom}
                  onChange={(e) => setCardFrom(e.target.value)}
                  placeholder="Dari"
                  className="rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/40 px-3 py-1.5 text-xs outline-none focus:border-avelora-sage"
                />
              </div>
              <input
                type="text"
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                placeholder="Isi ucapan singkat..."
                className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/40 px-3 py-1.5 text-xs outline-none focus:border-avelora-sage"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-avelora-sage px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-avelora-charcoal"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  Masuk Keranjang!
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Tambah ke Keranjang ({formatIDR(budgetAmount)})
                </>
              )}
            </button>

            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${waConsultText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-avelora-charcoal/20 bg-white px-5 py-3.5 text-xs font-bold text-avelora-charcoal transition hover:border-avelora-sage"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              Konsultasi Admin WA
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
