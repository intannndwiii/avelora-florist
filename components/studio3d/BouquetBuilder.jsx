import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Flower,
  MailOpen,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  FLOWERS,
  FLOWER_CATEGORIES,
  GREETING_CARD_STYLES,
  GREETING_PRESETS,
  WRAPPING_PAPERS,
} from '../../lib/data/floristData';
import { formatIDR } from '../../lib/formatters';

function FlowerBloomIcon({ colorHex, accentHex }) {
  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-avelora-charcoal/10 shadow-inner"
      style={{ backgroundColor: accentHex }}
    >
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
        <path d="M20 21 L20 36" stroke="#4A5D4E" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M20 29 C16 26, 13 27, 13 30 C16 31, 19 30, 20 29 Z" fill="#6F8A75" />
        <circle cx="20" cy="11" r="5" fill={colorHex} opacity="0.9" />
        <circle cx="14" cy="15" r="5" fill={colorHex} opacity="0.85" />
        <circle cx="26" cy="15" r="5" fill={colorHex} opacity="0.85" />
        <circle cx="16" cy="20" r="4.6" fill={colorHex} opacity="0.95" />
        <circle cx="24" cy="20" r="4.6" fill={colorHex} opacity="0.95" />
        <circle cx="20" cy="16" r="3.8" fill="#FAF8F5" opacity="0.7" />
      </svg>
    </div>
  );
}

function BouquetVisualPreview({ selectedStems, paper }) {
  const bloomDots = useMemo(() => {
    const dots = [];
    selectedStems.forEach((stem) => {
      const count = Math.min(stem.qty, 6);
      for (let i = 0; i < count; i += 1) {
        dots.push({
          key: `${stem.id}-${i}`,
          colorHex: stem.colorHex,
          name: stem.name,
        });
      }
    });
    return dots.slice(0, 18);
  }, [selectedStems]);

  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#343B34]/10 bg-gradient-to-b from-[#FFFFFF] to-[#E8D6C5]/60 px-4 py-6">
      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-avelora-charcoal/55">
        Pratinjau Bouket &amp; Warna Kertas
      </div>

      <div className="relative flex h-44 w-44 items-center justify-center">
        {/* Back wrapping paper wing */}
        <div
          className="absolute bottom-5 h-32 w-28 rotate-[-12deg] rounded-t-3xl rounded-b-xl border shadow-sm transition-colors duration-300"
          style={{
            backgroundColor: paper.innerHex,
            borderColor: paper.borderHex,
          }}
        />
        <div
          className="absolute bottom-5 h-32 w-28 rotate-[12deg] rounded-t-3xl rounded-b-xl border shadow-sm transition-colors duration-300"
          style={{
            backgroundColor: paper.innerHex,
            borderColor: paper.borderHex,
          }}
        />

        {/* Flower blooms cluster */}
        <div className="relative z-10 -mt-10 flex max-w-[116px] flex-wrap items-center justify-center gap-1.5">
          {bloomDots.length > 0 ? (
            bloomDots.map((dot) => (
              <span
                key={dot.key}
                title={dot.name}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-black/15 shadow-sm transition-transform duration-200 hover:scale-110"
                style={{ backgroundColor: dot.colorHex }}
              >
                <span className="h-2 w-2 rounded-full bg-white/60" />
              </span>
            ))
          ) : (
            <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-avelora-charcoal/60 shadow-sm">
              Pilih bunga dulu
            </span>
          )}
        </div>

        {/* Front cone wrap */}
        <div
          className="absolute bottom-2 z-20 flex h-24 w-24 items-end justify-center rounded-b-3xl border shadow-md transition-colors duration-300"
          style={{
            backgroundColor: paper.colorHex,
            borderColor: paper.borderHex,
            clipPath: 'polygon(0% 0%, 100% 0%, 72% 100%, 28% 100%)',
          }}
        >
          <div className="mb-3 h-2 w-12 rounded-full bg-white/40" />
        </div>

        {/* Satin ribbon bow */}
        <div className="absolute bottom-7 z-30 flex items-center gap-0.5">
          <span className="h-2.5 w-3.5 rounded-full bg-avelora-rose shadow-sm" />
          <span className="h-2.5 w-2.5 rounded-full bg-avelora-charcoal" />
          <span className="h-2.5 w-3.5 rounded-full bg-avelora-rose shadow-sm" />
        </div>
      </div>

      <div className="mt-2 text-center">
        <p className="text-xs font-bold text-avelora-charcoal">
          Kertas: {paper.name}
        </p>
        <p className="text-[11px] text-avelora-charcoal/65">{paper.material}</p>
      </div>
    </div>
  );
}

export default function BouquetBuilder({
  onAddToCart,
  onGoToKasir,
  onBackStudio,
  onOpenSpecialRoom,
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [stemCounts, setStemCounts] = useState({
    'rose-pink': 3,
    'babys-breath': 1,
    eucalyptus: 1,
  });
  const [selectedPaperId, setSelectedPaperId] = useState('dusty-rose');
  const [includeCard, setIncludeCard] = useState(true);
  const [cardStyleId, setCardStyleId] = useState('botanical-cream');
  const [cardTo, setCardTo] = useState('');
  const [cardFrom, setCardFrom] = useState('');
  const [cardMessage, setCardMessage] = useState(GREETING_PRESETS[0].message);
  const [justAdded, setJustAdded] = useState(false);

  const visibleFlowers = useMemo(() => {
    if (activeCategory === 'all') return FLOWERS;
    return FLOWERS.filter((f) => f.category === activeCategory);
  }, [activeCategory]);

  const selectedStems = useMemo(() => {
    return FLOWERS.filter((f) => (stemCounts[f.id] || 0) > 0).map((f) => ({
      ...f,
      qty: stemCounts[f.id],
      lineTotal: f.pricePerStem * stemCounts[f.id],
    }));
  }, [stemCounts]);

  const totalStemsCount = useMemo(
    () => selectedStems.reduce((sum, item) => sum + item.qty, 0),
    [selectedStems]
  );

  const stemsSubtotal = useMemo(
    () => selectedStems.reduce((sum, item) => sum + item.lineTotal, 0),
    [selectedStems]
  );

  const selectedPaper = useMemo(
    () => WRAPPING_PAPERS.find((p) => p.id === selectedPaperId) || WRAPPING_PAPERS[0],
    [selectedPaperId]
  );

  const selectedCardStyle = useMemo(
    () => GREETING_CARD_STYLES.find((c) => c.id === cardStyleId) || GREETING_CARD_STYLES[0],
    [cardStyleId]
  );

  const cardFee = includeCard ? selectedCardStyle.fee : 0;
  const bouquetTotal = totalStemsCount > 0 ? stemsSubtotal + selectedPaper.fee + cardFee : 0;

  const updateStem = (flowerId, delta, maxStock) => {
    setStemCounts((prev) => {
      const current = prev[flowerId] || 0;
      const next = Math.max(0, Math.min(maxStock, current + delta));
      if (next === 0) {
        const copy = { ...prev };
        delete copy[flowerId];
        return copy;
      }
      return { ...prev, [flowerId]: next };
    });
  };

  const applyRecommendedMix = () => {
    setStemCounts({
      'rose-red': 3,
      'tulip-peach': 2,
      'babys-breath': 1,
      eucalyptus: 1,
    });
    setSelectedPaperId('cream-linen');
  };

  const resetBuilder = () => {
    setStemCounts({});
    setCardTo('');
    setCardFrom('');
    setCardMessage('');
  };

  const handleAddCustomBouquet = () => {
    if (totalStemsCount === 0) return;

    onAddToCart({
      id: `custom-${Date.now()}`,
      type: 'custom',
      title: `Custom Bouquet (${totalStemsCount} Item)`,
      unitPrice: bouquetTotal,
      quantity: 1,
      stems: selectedStems.map((s) => ({
        id: s.id,
        name: s.name,
        qty: s.qty,
        pricePerStem: s.pricePerStem,
      })),
      paper: selectedPaper,
      greetingCard: includeCard
        ? {
            styleId: selectedCardStyle.id,
            styleName: selectedCardStyle.name,
            fee: selectedCardStyle.fee,
            to: cardTo.trim(),
            from: cardFrom.trim(),
            message: cardMessage.trim(),
          }
        : null,
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section id="builder" className="mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:px-8">
      <div className="-mt-2 flex flex-col justify-between gap-4 rounded-b-2xl rounded-t-xl border border-t-0 border-slate-200/80 bg-white/95 px-5 py-5 shadow-xs lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-start gap-3 text-left sm:items-center">
          {onBackStudio && (
            <button
              type="button"
              onClick={onBackStudio}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] shadow-xs transition hover:border-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Studio
            </button>
          )}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E3A8A]">
              Custom Bouquet Studio
            </p>
            <h1 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Rangkai Sendiri &amp; Cek Harga Per Item
            </h1>
            <p className="mt-0.5 max-w-2xl text-xs text-slate-600">
              Atur sendiri fresh flower, artificial flower, boneka, slot uang, kopi, atau bahan dapur,
              pilih warna kertas bouket Korean style, lalu tulis kartu ucapan personal.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
          {onOpenSpecialRoom && (
            <button
              type="button"
              onClick={onOpenSpecialRoom}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3A8A]/25 bg-blue-50/50 px-3.5 py-2 text-xs font-bold text-[#1E3A8A] transition hover:bg-[#1E3A8A] hover:text-white"
            >
              Inspirasi Momen Spesial
            </button>
          )}
          <button
            type="button"
            onClick={applyRecommendedMix}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3A8A]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] transition hover:bg-blue-50"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Isi Racikan Populer
          </button>
          <button
            type="button"
            onClick={resetBuilder}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-[#0F172A]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left column: Step 1 Flowers, Step 2 Paper Color, Step 3 Greeting Card */}
        <div className="space-y-8 lg:col-span-8">
          {/* Step 1: Flower selection & price per stem */}
          <div className="rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-left">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-avelora-sage text-xs font-bold text-white">
                  1
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-avelora-charcoal">
                    Pilih Jenis Bunga &amp; Jumlah Tangkai
                  </h3>
                  <p className="text-xs text-avelora-charcoal/65">
                    Harga tertera adalah harga satuan per tangkai segar
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {FLOWER_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      activeCategory === cat.id
                        ? 'bg-avelora-charcoal text-avelora-cream'
                        : 'bg-avelora-cream text-avelora-charcoal/70 hover:bg-avelora-rose/20'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {visibleFlowers.map((flower) => {
                const qty = stemCounts[flower.id] || 0;
                return (
                  <div
                    key={flower.id}
                    className={`flex min-h-[120px] items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                      qty > 0
                        ? 'border-avelora-sage bg-avelora-sage/[0.06] shadow-sm'
                        : 'border-avelora-charcoal/10 bg-avelora-cream/40 hover:border-avelora-rose/60 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3 text-left">
                      <FlowerBloomIcon colorHex={flower.colorHex} accentHex={flower.accentHex} />
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className="text-sm font-bold text-avelora-charcoal">{flower.name}</h4>
                          {flower.tag && (
                            <span className="rounded-full bg-avelora-rose/25 px-2 py-0.5 text-[10px] font-semibold text-avelora-charcoal">
                              {flower.tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-avelora-charcoal/65">{flower.meaning}</p>
                        <div className="mt-1.5 flex items-center gap-2 text-xs">
                          <span className="font-bold text-avelora-sage">
                            {formatIDR(flower.pricePerStem)}
                            <span className="font-normal text-avelora-charcoal/60"> / tangkai</span>
                          </span>
                          <span className="text-avelora-charcoal/30">•</span>
                          <span className="text-[11px] text-avelora-charcoal/55">
                            Stok {flower.stock}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-avelora-charcoal/15 bg-white p-1 shadow-sm">
                      <button
                        type="button"
                        aria-label={`Kurangi ${flower.name}`}
                        onClick={() => updateStem(flower.id, -1, flower.stock)}
                        disabled={qty === 0}
                        className="flex h-7 w-7 items-center justify-center rounded-full text-avelora-charcoal transition hover:bg-avelora-cream disabled:opacity-30"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[22px] text-center text-sm font-bold text-avelora-charcoal">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Tambah ${flower.name}`}
                        onClick={() => updateStem(flower.id, 1, flower.stock)}
                        disabled={qty >= flower.stock}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-avelora-sage text-white transition hover:bg-avelora-charcoal disabled:opacity-30"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Wrapping paper color */}
          <div className="rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2.5 text-left">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-avelora-sage text-xs font-bold text-white">
                2
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-avelora-charcoal">
                  Pilih Warna Kertas Bouket
                </h3>
                <p className="text-xs text-avelora-charcoal/65">
                  Sudah termasuk pita satin senada &amp; teknik wrapping Korean bouquet
                </p>
              </div>
              <Palette className="ml-auto h-5 w-5 text-avelora-rose" />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {WRAPPING_PAPERS.map((paper) => {
                const active = paper.id === selectedPaperId;
                return (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => setSelectedPaperId(paper.id)}
                    className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-avelora-sage bg-avelora-sage/[0.08] ring-1 ring-avelora-sage'
                        : 'border-avelora-charcoal/10 bg-avelora-cream/40 hover:border-avelora-rose/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-8 w-8 shrink-0 rounded-full border shadow-inner"
                          style={{
                            backgroundColor: paper.colorHex,
                            borderColor: paper.borderHex,
                          }}
                        />
                        <div>
                          <p className="text-sm font-bold text-avelora-charcoal">{paper.name}</p>
                          <p className="text-[11px] text-avelora-charcoal/60">{paper.material}</p>
                        </div>
                      </div>
                      {active && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-avelora-sage text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-xs text-avelora-charcoal/70">{paper.description}</p>
                    <p className="mt-2 text-xs font-bold text-avelora-sage">
                      +{formatIDR(paper.fee)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Greeting card */}
          <div className="rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-left">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-avelora-sage text-xs font-bold text-white">
                  3
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-avelora-charcoal">
                    Kartu Ucapan Personal
                  </h3>
                  <p className="text-xs text-avelora-charcoal/65">
                    Tulis pesan spesialmu, dicetak rapi atau tulisan tangan kaligrafi
                  </p>
                </div>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-avelora-charcoal/15 bg-avelora-cream px-3.5 py-1.5 text-xs font-semibold text-avelora-charcoal">
                <input
                  type="checkbox"
                  checked={includeCard}
                  onChange={(e) => setIncludeCard(e.target.checked)}
                  className="h-4 w-4 accent-avelora-sage"
                />
                Sertakan Kartu Ucapan
              </label>
            </div>

            {includeCard && (
              <div className="mt-5 grid gap-5 lg:grid-cols-12">
                <div className="space-y-4 text-left lg:col-span-7">
                  <div>
                    <p className="mb-2 text-xs font-semibold text-avelora-charcoal/75">
                      Desain Kartu Ucapan
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {GREETING_CARD_STYLES.map((style) => {
                        const isSelected = style.id === cardStyleId;
                        return (
                          <button
                            key={style.id}
                            type="button"
                            onClick={() => setCardStyleId(style.id)}
                            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                              isSelected
                                ? 'border-avelora-sage bg-avelora-sage/10 font-bold'
                                : 'border-avelora-charcoal/10 hover:border-avelora-rose'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="h-4 w-4 rounded-full border"
                                style={{
                                  backgroundColor: style.bgHex,
                                  borderColor: style.borderHex,
                                }}
                              />
                              {style.name}
                            </span>
                            <span className="text-[11px] font-semibold text-avelora-sage">
                              {style.badge}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                        Untuk (Penerima)
                      </label>
                      <input
                        type="text"
                        value={cardTo}
                        onChange={(e) => setCardTo(e.target.value)}
                        placeholder="Contoh: Nadya Putri"
                        className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm text-avelora-charcoal outline-none transition focus:border-avelora-sage focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-avelora-charcoal/75">
                        Dari (Pengirim)
                      </label>
                      <input
                        type="text"
                        value={cardFrom}
                        onChange={(e) => setCardFrom(e.target.value)}
                        placeholder="Contoh: Raka / Sahabatmu"
                        className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2 text-sm text-avelora-charcoal outline-none transition focus:border-avelora-sage focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <label className="text-xs font-semibold text-avelora-charcoal/75">
                        Isi Pesan Ucapan
                      </label>
                      <div className="flex flex-wrap gap-1">
                        {GREETING_PRESETS.map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => setCardMessage(preset.message)}
                            className="rounded-full bg-avelora-cream px-2.5 py-0.5 text-[11px] font-medium text-avelora-sage transition hover:bg-avelora-sage hover:text-white"
                          >
                            + {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      rows={3}
                      maxLength={240}
                      value={cardMessage}
                      onChange={(e) => setCardMessage(e.target.value)}
                      placeholder="Tulis pesan manis untuk penerima..."
                      className="w-full rounded-xl border border-avelora-charcoal/15 bg-avelora-cream/50 px-3.5 py-2.5 text-sm text-avelora-charcoal outline-none transition focus:border-avelora-sage focus:bg-white"
                    />
                    <p className="mt-1 text-right text-[11px] text-avelora-charcoal/50">
                      {cardMessage.length}/240 karakter
                    </p>
                  </div>
                </div>

                {/* Live Greeting Card Preview */}
                <div className="flex flex-col justify-center lg:col-span-5">
                  <div
                    className="relative flex min-h-[210px] flex-col justify-between rounded-2xl border-2 p-5 text-left shadow-md transition-colors duration-300"
                    style={{
                      backgroundColor: selectedCardStyle.bgHex,
                      borderColor: selectedCardStyle.borderHex,
                      color: selectedCardStyle.textHex,
                    }}
                  >
                    <div className="flex items-center justify-between border-b border-current/15 pb-2">
                      <span
                        className="text-[10px] font-bold uppercase tracking-[0.2em]"
                        style={{ color: selectedCardStyle.accentHex }}
                      >
                        AVELORA CARD
                      </span>
                      <MailOpen className="h-4 w-4 opacity-70" />
                    </div>

                    <div className="my-3 space-y-2">
                      <p className="text-xs font-semibold opacity-80">
                        Dear {cardTo.trim() || 'Penerima Spesial'},
                      </p>
                      <p className="font-display text-lg italic leading-snug">
                        “{cardMessage.trim() || 'Tulis ucapanmu di samping untuk melihat pratinjau.'}”
                      </p>
                    </div>

                    <div className="border-t border-current/15 pt-2 text-right text-xs font-semibold opacity-85">
                      With love, {cardFrom.trim() || 'Pengirim'}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right sticky column: Live Bouquet Summary & Add to Cart */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-4 rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-lg sm:p-6">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-avelora-sage">
                  Ringkasan Bouket
                </p>
                <h3 className="font-display text-2xl font-bold text-avelora-charcoal">
                  Racikanmu
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-avelora-cream px-3 py-1 text-xs font-bold text-avelora-charcoal">
                <Flower className="h-3.5 w-3.5 text-avelora-sage" />
                {totalStemsCount} Tangkai
              </span>
            </div>

            <BouquetVisualPreview selectedStems={selectedStems} paper={selectedPaper} />

            {/* Itemized list */}
            <div className="space-y-2 border-t border-avelora-charcoal/10 pt-4 text-left text-xs">
              {selectedStems.length === 0 ? (
                <p className="rounded-xl bg-avelora-cream px-3 py-3 text-center text-avelora-charcoal/60">
                  Belum ada bunga dipilih. Tambahkan minimal 1 tangkai bunga di sebelah kiri.
                </p>
              ) : (
                <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
                  {selectedStems.map((stem) => (
                    <div key={stem.id} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-avelora-charcoal">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: stem.colorHex }}
                        />
                        <span>
                          <strong>{stem.qty}x</strong> {stem.name}
                        </span>
                      </span>
                      <span className="font-semibold text-avelora-charcoal">
                        {formatIDR(stem.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between border-t border-dashed border-avelora-charcoal/15 pt-2.5">
                <span className="text-avelora-charcoal/75">
                  Kertas Bouket ({selectedPaper.name})
                </span>
                <span className="font-semibold text-avelora-charcoal">
                  {totalStemsCount > 0 ? formatIDR(selectedPaper.fee) : formatIDR(0)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-avelora-charcoal/75">
                  Kartu Ucapan ({includeCard ? selectedCardStyle.name : 'Tidak pakai'})
                </span>
                <span className="font-semibold text-avelora-charcoal">
                  {totalStemsCount > 0 ? formatIDR(cardFee) : formatIDR(0)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-avelora-charcoal/15 pt-4">
              <span className="text-sm font-semibold text-avelora-charcoal">Estimasi Harga</span>
              <span className="font-display text-3xl font-bold text-avelora-sage">
                {formatIDR(bouquetTotal)}
              </span>
            </div>

            <button
              type="button"
              disabled={totalStemsCount === 0}
              onClick={handleAddCustomBouquet}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-avelora-sage px-5 py-3.5 text-sm font-bold text-avelora-cream shadow-md transition hover:bg-avelora-charcoal disabled:cursor-not-allowed disabled:opacity-40"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  Ditambahkan ke Keranjang!
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Tambah ke Keranjang
                </>
              )}
            </button>

            {onGoToKasir && (
              <button
                type="button"
                onClick={onGoToKasir}
                className="w-full rounded-full border border-avelora-charcoal/15 bg-[#F8FAFC] px-4 py-2.5 text-xs font-bold text-avelora-charcoal transition hover:border-avelora-sage hover:text-avelora-sage"
              >
                Lanjut ke Halaman Kasir &amp; QRIS →
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
