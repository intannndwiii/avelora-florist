import { ArrowLeft, Sparkles } from 'lucide-react';

export default function BackToStudioBar({
  onBackStudio,
  badgeText,
  title,
  subtitle,
  rightSlot = null,
}) {
  return (
    <div className="border-b border-[#C8A98E]/30 bg-[#FFFDF9]/95 pt-24 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3 text-left">
          <button
            type="button"
            onClick={onBackStudio}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#343B34]/15 bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#343B34] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#52664F] hover:bg-[#52664F] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Studio
          </button>

          <div>
            {badgeText && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#52664F]">
                <Sparkles className="h-3 w-3 text-[#D6A0A8]" />
                {badgeText}
              </span>
            )}
            {title && (
              <h1 className="font-display text-2xl font-bold text-avelora-charcoal sm:text-3xl leading-tight">
                {title}
              </h1>
            )}
            {subtitle && <p className="text-xs text-avelora-charcoal/65">{subtitle}</p>}
          </div>
        </div>

        {rightSlot && <div className="flex items-center gap-2">{rightSlot}</div>}
      </div>
    </div>
  );
}
