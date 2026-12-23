import { useEffect, useMemo, useState } from 'react';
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

function FlowerArtwork({ flower }) {
  const { id, colorHex } = flower;
  const isTulip = id.includes('tulip');
  const isSunflower = id.includes('sunflower');
  const isHydrangea = id.includes('hydrangea');
  const isRose = id.includes('rose');
  const isBabyBreath = id === 'babys-breath';
  const isEucalyptus = id === 'eucalyptus';

  if (id === 'addon-plushie') {
    return (
      <g>
        <circle cx="19" cy="21" r="9" fill="#A87962" />
        <circle cx="45" cy="21" r="9" fill="#A87962" />
        <circle cx="32" cy="35" r="20" fill="#C99A7D" />
        <ellipse cx="32" cy="41" rx="12" ry="9" fill="#F4E3D5" />
        <circle cx="26" cy="33" r="2" fill="#49352F" />
        <circle cx="38" cy="33" r="2" fill="#49352F" />
        <ellipse cx="32" cy="39" rx="3" ry="2" fill="#74514A" />
        <path d="M29 44 Q32 47 35 44" fill="none" stroke="#74514A" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    );
  }

  if (id === 'addon-money-slot') {
    return (
      <g>
        <rect x="9" y="17" width="46" height="30" rx="4" fill="#6E9E78" stroke="#477253" strokeWidth="2" />
        <rect x="14" y="22" width="36" height="20" rx="2" fill="none" stroke="#D8E9CC" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="8" fill="#D8E9CC" />
        <path d="M32 25 V39 M35 28 Q32 25 29 28 Q27 31 32 32 Q37 33 35 37 Q32 40 29 37" fill="none" stroke="#477253" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    );
  }

  if (id === 'addon-coffee') {
    return (
      <g>
        <path d="M15 27 H45 L42 49 Q30 55 18 49 Z" fill="#C9875D" stroke="#80523A" strokeWidth="2" />
        <path d="M45 31 H50 Q58 31 54 40 Q52 44 43 43" fill="none" stroke="#80523A" strokeWidth="3" />
        <path d="M23 18 C19 13 27 12 23 7 M33 18 C29 13 37 12 33 7 M41 18 C37 13 45 12 41 7" fill="none" stroke="#A9A19A" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 29 H43" stroke="#F0D8B8" strokeWidth="2" />
      </g>
    );
  }

  if (id === 'addon-kitchen') {
    return (
      <g>
        <path d="M31 19 C22 15 20 9 22 6 C28 8 31 12 32 17 C34 10 40 7 45 8 C44 15 39 19 33 21" fill="#6F946B" stroke="#4F7656" strokeWidth="1.5" />
        <path d="M28 20 Q20 25 23 34 L32 53 L41 34 Q44 25 36 20 Z" fill="#E99257" stroke="#B7663E" strokeWidth="2" />
        <path d="M29 29 L34 31 M27 37 L35 39 M30 45 L34 46" stroke="#F8C08A" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    );
  }

  if (isTulip) {
    return (
      <g>
        <path d="M32 50 C19 43 18 29 22 17 C27 18 31 24 32 32 C34 23 39 17 44 16 C51 31 45 44 32 50 Z" fill={colorHex} stroke="#9D5F55" strokeWidth="1" />
        <path d="M32 43 C28 33 25 24 22 18 M32 43 C38 31 41 23 44 17" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.6" />
        <path d="M32 48 C30 54 30 58 31 62" fill="none" stroke="#55785D" strokeWidth="2" />
      </g>
    );
  }

  if (isSunflower) {
    return (
      <g>
        {Array.from({ length: 12 }).map((_, index) => (
          <ellipse key={index} cx="32" cy="14" rx="5.5" ry="13" fill={colorHex} transform={`rotate(${index * 30} 32 32)`} />
        ))}
        <circle cx="32" cy="32" r="12" fill="#79582F" />
        <circle cx="27" cy="28" r="1.7" fill="#D2AC67" />
        <circle cx="36" cy="29" r="1.6" fill="#D2AC67" />
        <circle cx="31" cy="35" r="1.7" fill="#D2AC67" />
        <circle cx="38" cy="36" r="1.4" fill="#D2AC67" />
      </g>
    );
  }

  if (isHydrangea) {
    return (
      <g>
        {[
          [22, 21], [32, 16], [42, 21], [17, 31], [27, 29], [38, 29], [48, 32],
          [22, 41], [33, 40], [43, 42],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="7" fill={colorHex} />
            <circle cx={cx - 1} cy={cy - 2} r="2" fill="#FFFFFF" opacity="0.55" />
          </g>
        ))}
      </g>
    );
  }

  if (isBabyBreath) {
    return (
      <g>
        <path d="M32 60 C31 45 20 33 15 18 M31 45 C39 35 44 25 47 14 M30 51 C22 46 19 42 17 36 M36 39 C43 37 48 33 52 28" fill="none" stroke="#6F8A75" strokeWidth="1.5" strokeLinecap="round" />
        {[
          [15, 17], [20, 29], [16, 36], [24, 42], [47, 13], [43, 25], [51, 28],
          [45, 35], [31, 31], [34, 20],
        ].map(([cx, cy], index) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={index % 3 === 0 ? 4.5 : 3.5} fill="#FFFDF8" stroke="#D6D6C9" strokeWidth="0.8" />
            <circle cx={cx} cy={cy} r="1.2" fill="#E6D69B" />
          </g>
        ))}
      </g>
    );
  }

  if (isEucalyptus) {
    return (
      <g>
        <path d="M31 59 C32 44 28 31 32 12 M31 44 C23 39 18 33 15 25 M31 35 C39 31 43 25 47 18 M32 52 C39 49 44 44 48 38" fill="none" stroke="#5C765F" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="20" cy="31" rx="8" ry="5" transform="rotate(35 20 31)" fill={colorHex} />
        <ellipse cx="27" cy="42" rx="8" ry="5" transform="rotate(30 27 42)" fill={colorHex} />
        <ellipse cx="41" cy="27" rx="8" ry="5" transform="rotate(-35 41 27)" fill={colorHex} />
        <ellipse cx="42" cy="45" rx="8" ry="5" transform="rotate(-30 42 45)" fill={colorHex} />
        <ellipse cx="31" cy="19" rx="7" ry="4.5" fill={colorHex} />
      </g>
    );
  }

  if (isRose) {
    return (
      <g>
        <path d="M32 51 C16 49 11 36 17 25 C20 18 27 17 32 22 C30 11 42 8 49 18 C58 31 49 47 32 51 Z" fill={colorHex} />
        <path d="M32 44 C23 42 21 34 26 29 C29 26 34 28 35 32 C40 24 48 30 44 37 C42 42 37 44 32 44 Z" fill={flower.accentHex} opacity="0.82" />
        <path d="M31 37 C28 33 32 29 36 32 C40 35 36 40 32 40" fill="none" stroke="#A94C56" strokeWidth="2" strokeLinecap="round" />
      </g>
    );
  }

  return (
    <g>
      <path d="M32 60 C31 49 31 43 32 36" fill="none" stroke="#55785D" strokeWidth="2" strokeLinecap="round" />
      <path d="M31 50 C25 45 20 47 20 51 C24 54 28 53 31 50 Z" fill="#78947A" />
      <ellipse cx="32" cy="20" rx="7" ry="12" fill={colorHex} />
      <ellipse cx="22" cy="27" rx="7" ry="11" transform="rotate(-50 22 27)" fill={colorHex} />
      <ellipse cx="42" cy="27" rx="7" ry="11" transform="rotate(50 42 27)" fill={colorHex} />
      <ellipse cx="26" cy="37" rx="7" ry="10" transform="rotate(-28 26 37)" fill={colorHex} />
      <ellipse cx="38" cy="37" rx="7" ry="10" transform="rotate(28 38 37)" fill={colorHex} />
      <circle cx="32" cy="30" r="5" fill={flower.accentHex} />
    </g>
  );
}

function FlowerBloomIcon({ flower }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-avelora-charcoal/10 shadow-inner"
      style={{ backgroundColor: flower.accentHex }}
    >
      {flower.image && !imgError ? (
        <img
          src={flower.image}
          alt={flower.name}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
          <FlowerArtwork flower={flower} />
        </svg>
      )}
    </div>
  );
}

function LiveBouquetFlower({ stem, position }) {
  return (
    <div
      className="absolute z-10 transition-all duration-500"
      title={stem.name}
      style={{
        left: `${position.left}%`,
        top: `${position.top}%`,
        transform: `translate(-50%, -50%) rotate(${position.rotate}deg) scale(${position.scale})`,
      }}
    >
      <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-md sm:h-14 sm:w-14" aria-hidden="true">
        <FlowerArtwork flower={stem} />
      </svg>
    </div>
  );
}

function BouquetVisualPreview({ selectedStems, paper }) {
  const bouquetBlooms = useMemo(() => {
    const blooms = [];
    selectedStems.forEach((stem) => {
      const count = Math.min(stem.qty, 6);
      for (let i = 0; i < count; i += 1) {
        blooms.push({
          key: `${stem.id}-${i}`,
          stem,
        });
      }
    });
    return blooms.slice(0, 18);
  }, [selectedStems]);

  const bloomPositions = [
    { left: 27, top: 17, rotate: -20, scale: 0.92 },
    { left: 42, top: 12, rotate: -8, scale: 1.04 },
    { left: 58, top: 12, rotate: 8, scale: 1.02 },
    { left: 73, top: 18, rotate: 18, scale: 0.94 },
    { left: 20, top: 31, rotate: -28, scale: 0.86 },
    { left: 36, top: 27, rotate: -12, scale: 1.08 },
    { left: 51, top: 25, rotate: 0, scale: 1.12 },
    { left: 65, top: 28, rotate: 12, scale: 1.05 },
    { left: 82, top: 33, rotate: 25, scale: 0.86 },
    { left: 31, top: 41, rotate: -18, scale: 0.9 },
    { left: 46, top: 39, rotate: -5, scale: 1 },
    { left: 61, top: 41, rotate: 8, scale: 0.98 },
    { left: 75, top: 41, rotate: 20, scale: 0.82 },
    { left: 23, top: 42, rotate: -22, scale: 0.78 },
    { left: 40, top: 43, rotate: -10, scale: 0.82 },
    { left: 55, top: 42, rotate: 5, scale: 0.88 },
    { left: 68, top: 43, rotate: 15, scale: 0.78 },
    { left: 50, top: 44, rotate: 0, scale: 0.72 },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#343B34]/10 bg-gradient-to-b from-[#FFFFFF] to-[#E8D6C5]/60 px-4 py-6">
      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-avelora-charcoal/55">
        Pratinjau Bouket &amp; Warna Kertas
      </div>

      <div className="relative flex h-44 w-44 items-center justify-center">
        {/* Live assembled flower cluster */}
        {bouquetBlooms.length > 0 ? (
          <div className="absolute left-1/2 top-[18px] z-10 h-[142px] w-[170px] -translate-x-1/2">
            <svg
              viewBox="0 0 170 142"
              className="absolute inset-0 z-[5] h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M 14 5 Q 85 25 156 5 L 111 88 Q 101 108 85 136 Q 69 108 59 88 Z"
                fill={paper.innerHex}
                fillOpacity="0.22"
                stroke="white"
                strokeOpacity="0.9"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M 14 5 Q 39 52 59 88 M 156 5 Q 131 52 111 88"
                fill="none"
                stroke="white"
                strokeOpacity="0.85"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 14 5 Q 85 25 156 5"
                fill="none"
                stroke="white"
                strokeOpacity="0.95"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {bouquetBlooms.map((bloom, index) => {
                const position = bloomPositions[index];
                const x = (position.left / 100) * 170;
                const y = (position.top / 100) * 142 + 12;
                const tieX = 85 + (index % 3 - 1) * 3;
                return (
                  <path
                    key={`stem-${bloom.key}`}
                    d={`M ${x} ${y} C ${x + (tieX - x) * 0.15} ${y + 22}, ${tieX} 93, ${tieX} 123`}
                    fill="none"
                    stroke={bloom.stem.category === 'filler' ? '#78947A' : '#55785D'}
                    strokeWidth={bloom.stem.category === 'filler' ? 1.4 : 2}
                    strokeLinecap="round"
                  />
                );
              })}
              <path
                d="M 84 119 C 70 108 64 116 75 122 C 65 127 72 133 84 125 C 97 133 105 127 95 122 C 106 116 99 108 86 119 Z"
                fill="#D87991"
                stroke="white"
                strokeOpacity="0.8"
                strokeWidth="1.2"
              />
              <path
                d="M 79 124 L 77 136 L 85 131 L 92 137 L 90 124"
                fill="#C96F88"
                stroke="#B85E78"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
              <circle cx="85" cy="122" r="3.2" fill="#B85E78" />
              <path
                d="M 17 30 Q 85 45 153 30 L 111 88 Q 101 108 85 136 Q 69 108 59 88 Z"
                fill={paper.colorHex}
                fillOpacity="0.09"
                stroke="white"
                strokeOpacity="0.58"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            {bouquetBlooms.map((bloom, index) => (
              <LiveBouquetFlower
                key={bloom.key}
                stem={bloom.stem}
                position={bloomPositions[index]}
              />
            ))}
          </div>
        ) : (
          <span className="absolute z-10 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-avelora-charcoal/60 shadow-sm">
            Pilih bunga dulu
          </span>
        )}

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

  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const s2 = document.getElementById('builder-step-2')?.getBoundingClientRect().top ?? Infinity;
      const s3 = document.getElementById('builder-step-3')?.getBoundingClientRect().top ?? Infinity;
      if (s3 <= 180) setActiveStep(3);
      else if (s2 <= 180) setActiveStep(2);
      else setActiveStep(1);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStep = (step) => {
    setActiveStep(step);
    const el = document.getElementById(`builder-step-${step}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 136;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const mainStemsCount = selectedStems
    .filter((s) => s.category !== 'filler' && s.category !== 'greenery' && s.category !== 'addon')
    .reduce((acc, s) => acc + s.qty, 0);
  const fillerStemsCount = totalStemsCount - mainStemsCount;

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

      {/* Sticky Stepper Bar */}
      <div className="sticky top-16 z-20 mt-6 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-sm backdrop-blur">
        {[
          { step: 1, label: '1. Pilih Jenis Buket' },
          { step: 2, label: '2. Warna Kertas Wrap' },
          { step: 3, label: '3. Kartu Ucapan' },
        ].map((item) => (
          <button
            key={item.step}
            type="button"
            onClick={() => scrollToStep(item.step)}
            className={`flex-1 rounded-xl px-3 py-2 text-xs font-bold transition ${
              activeStep === item.step
                ? 'bg-[#1E3A8A] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left column: Step 1 Flowers, Step 2 Paper Color, Step 3 Greeting Card */}
        <div className="space-y-8 lg:col-span-8">
          {/* Step 1: Flower selection & price per stem */}
          <div id="builder-step-1" className="scroll-mt-32 rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm sm:p-6">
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
                      <FlowerBloomIcon flower={flower} />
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
          <div id="builder-step-2" className="scroll-mt-32 rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm sm:p-6">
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
          <div id="builder-step-3" className="scroll-mt-32 rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm sm:p-6">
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

              <div className="flex items-center justify-between border-t border-dashed border-avelora-charcoal/15 pt-2.5 text-[11px] text-avelora-charcoal/75">
                <span>Bunga Utama ({mainStemsCount} tangkai)</span>
                <span>Filler / Daun / Isian ({fillerStemsCount} item)</span>
              </div>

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
