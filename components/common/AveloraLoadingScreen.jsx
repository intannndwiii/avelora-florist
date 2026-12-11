import React, { useEffect, useState } from 'react';

const STATUS_MESSAGES = [
  'Sedang merangkai buket spesialmu...',
  'Menyiapkan pita pink & wrapping sky blue...',
  'Membuka pintu studio AVELORA...',
];

export default function AveloraLoadingScreen({
  message,
  subMessage = 'Semua Bisa Dibuketkan — Florist & Gift Studio',
  fullscreen = true,
}) {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (message) return undefined;
    const timer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 1100);
    return () => window.clearInterval(timer);
  }, [message]);

  const activeText = message || STATUS_MESSAGES[msgIndex];

  return (
    <div
      className={`${
        fullscreen ? 'fixed inset-0 z-[9999] min-h-screen' : 'min-h-[380px] rounded-3xl'
      } flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F0F9FF] to-[#FDF2F8] px-6 py-10 text-center`}
      role="status"
      aria-live="polite"
    >
      <style>{`
        @keyframes aveloraItemHop1 {
          0%, 100% { transform: translateY(0px) rotate(-6deg) scale(1); opacity: 0.92; }
          35% { transform: translateY(-20px) rotate(8deg) scale(1.08); opacity: 1; }
          65% { transform: translateY(4px) rotate(-3deg) scale(0.98); opacity: 1; }
        }
        @keyframes aveloraItemHop2 {
          0%, 100% { transform: translateY(-4px) rotate(4deg) scale(0.98); opacity: 0.9; }
          45% { transform: translateY(-24px) rotate(-8deg) scale(1.1); opacity: 1; }
          75% { transform: translateY(3px) rotate(2deg) scale(1); opacity: 1; }
        }
        @keyframes aveloraItemHop3 {
          0%, 100% { transform: translateY(2px) rotate(-4deg) scale(1); opacity: 0.92; }
          55% { transform: translateY(-22px) rotate(10deg) scale(1.08); opacity: 1; }
          85% { transform: translateY(2px) rotate(-2deg) scale(1); opacity: 1; }
        }
        @keyframes aveloraRibbonPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes aveloraBarSlide {
          0% { transform: translateX(-65%); }
          50% { transform: translateX(35%); }
          100% { transform: translateX(125%); }
        }
      `}</style>

      {/* Soft Ambient Orbs */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#38BDF8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#F472B6]/15 blur-3xl" />

      {/* Animated Bouquet Wrapping SVG */}
      <div className="relative mb-6 flex h-44 w-44 items-center justify-center rounded-full bg-white/85 shadow-[0_20px_50px_rgba(56,189,248,0.16)] ring-4 ring-[#E0F2FE]">
        <svg viewBox="0 0 180 180" className="h-36 w-36 overflow-visible" aria-hidden="true">
          {/* Bouncing Items entering the cone: Flower, Banknote, Chocolate/Snack, Mini Doll */}
          <g style={{ transformOrigin: '56px 58px', animation: 'aveloraItemHop1 1.6s ease-in-out infinite' }}>
            {/* Flower */}
            <circle cx="54" cy="48" r="10" fill="#F472B6" />
            <circle cx="45" cy="54" r="8" fill="#F9A8D4" />
            <circle cx="63" cy="54" r="8" fill="#FB7185" />
            <circle cx="54" cy="58" r="7" fill="#EC4899" />
            <circle cx="54" cy="53" r="4.5" fill="#FEF08A" />
            <path d="M54 64 L64 90" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          </g>

          <g style={{ transformOrigin: '92px 48px', animation: 'aveloraItemHop2 1.75s ease-in-out infinite' }}>
            {/* Banknote (Uang) */}
            <rect x="78" y="32" width="28" height="18" rx="4" transform="rotate(-12 92 41)" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
            <circle cx="92" cy="41" r="4.2" fill="#FFFFFF" />
            <text x="90" y="43.5" fontSize="6" fontWeight="800" fill="#0284C7">Rp</text>
            <path d="M90 51 L90 88" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          <g style={{ transformOrigin: '124px 54px', animation: 'aveloraItemHop3 1.5s ease-in-out infinite' }}>
            {/* Snack / Chocolate Bar */}
            <rect x="112" y="42" width="22" height="24" rx="4" transform="rotate(14 123 54)" fill="#FB7185" stroke="#EC4899" strokeWidth="2" />
            <rect x="115" y="46" width="16" height="8" rx="2" transform="rotate(14 123 50)" fill="#FFFFFF" />
            <path d="M120 66 L108 92" stroke="#F472B6" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          <g style={{ transformOrigin: '88px 66px', animation: 'aveloraItemHop1 1.9s ease-in-out infinite' }}>
            {/* Mini Bear Doll */}
            <circle cx="80" cy="60" r="5" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.5" />
            <circle cx="98" cy="60" r="5" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1.5" />
            <circle cx="89" cy="67" r="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
            <circle cx="85.5" cy="65.5" r="1.5" fill="#1E293B" />
            <circle cx="92.5" cy="65.5" r="1.5" fill="#1E293B" />
            <ellipse cx="89" cy="69.5" rx="3.2" ry="2.2" fill="#FFFFFF" />
            <circle cx="89" cy="69" r="1.2" fill="#EC4899" />
          </g>

          {/* Back Layer of Sky Blue Wrapping Cone */}
          <path d="M44 82 L136 82 L90 156 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Inner Cream Collar */}
          <path d="M53 82 L127 82 L90 144 Z" fill="#FFFFFF" opacity="0.92" />
          {/* Front Pink Overlapping Wrap Fold */}
          <path d="M48 86 L95 112 L90 156 Z" fill="#F472B6" stroke="#EC4899" strokeWidth="2" strokeLinejoin="round" />
          <path d="M132 86 L85 112 L90 156 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />

          {/* Cute Pink Ribbon Tied at Center */}
          <g style={{ transformOrigin: '90px 124px', animation: 'aveloraRibbonPulse 1.3s ease-in-out infinite' }}>
            <path d="M90 124 C74 114, 68 128, 86 128 Z" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M90 124 C106 114, 112 128, 94 128 Z" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M88 126 L80 142" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M92 126 L100 142" stroke="#EC4899" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="90" cy="125" r="4.5" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>

          {/* Sparkles */}
          <circle cx="32" cy="40" r="3" fill="#38BDF8" />
          <circle cx="146" cy="44" r="3.5" fill="#F472B6" />
          <circle cx="142" cy="108" r="2.5" fill="#38BDF8" />
          <circle cx="38" cy="112" r="2.5" fill="#FB7185" />
        </svg>
      </div>

      {/* Brand Badge */}
      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0284C7] shadow-sm">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#F472B6]" />
        AVELORA STUDIO
      </span>

      {/* Friendly Status Text */}
      <h2 className="mt-1 text-lg font-extrabold tracking-tight text-[#0F172A] sm:text-xl">
        {activeText}
      </h2>
      <p className="mt-1 text-xs font-medium text-[#64748B] sm:text-sm">{subMessage}</p>

      {/* Sky-Blue to Pink Progress Bar */}
      <div className="mt-5 h-2.5 w-60 overflow-hidden rounded-full bg-[#E0F2FE] p-0.5 shadow-inner sm:w-72">
        <div
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#EC4899] to-[#F472B6]"
          style={{ animation: 'aveloraBarSlide 1.35s ease-in-out infinite' }}
        />
      </div>
    </div>
  );
}
