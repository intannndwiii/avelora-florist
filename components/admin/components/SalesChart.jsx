import { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { formatIDR } from '../../../lib/formatters';

const PERIOD_LABELS = [
  { id: 'harian', label: 'Harian' },
  { id: 'mingguan', label: 'Mingguan' },
  { id: 'bulanan', label: 'Bulanan' },
];

export default function SalesChart({ seriesByPeriod }) {
  const [period, setPeriod] = useState('mingguan');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const items = seriesByPeriod?.[period] || [];
  const maxRevenue = Math.max(...items.map((item) => item.revenue), 1);
  const totalPeriodRevenue = items.reduce((acc, item) => acc + item.revenue, 0);
  const totalPeriodOrders = items.reduce((acc, item) => acc + item.orders, 0);

  return (
    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-left">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E3A8A]">
              <BarChart3 className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
                Grafik Penjualan Studio
              </h2>
              <p className="text-xs text-[#64748B]">
                Total periode: <strong className="text-[#1E3A8A]">{totalPeriodOrders} order</strong>{' '}
                • <strong className="text-[#F43F5E]">{formatIDR(totalPeriodRevenue)}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Period Switch */}
        <div className="inline-flex self-start rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
          {PERIOD_LABELS.map((tab) => {
            const active = period === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPeriod(tab.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-gradient-to-r from-[#1E3A8A] to-[#172554] text-white shadow-xs'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="mt-6 grid h-56 grid-cols-6 gap-2.5 border-b border-dashed border-[#E2E8F0] pb-3 pt-6 sm:grid-cols-7 sm:gap-4">
        {items.map((item, index) => {
          const heightPct = Math.max(14, Math.round((item.revenue / maxRevenue) * 100));
          const isPeak = item.revenue === maxRevenue;
          const isHovered = hoveredIdx === index;

          return (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredIdx(index)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group relative flex h-full cursor-pointer flex-col items-center justify-end"
            >
              {/* Tooltip */}
              <div
                className={`pointer-events-none absolute -top-9 z-10 whitespace-nowrap rounded-xl px-2.5 py-1 text-[10px] font-extrabold text-white shadow-md transition ${
                  isHovered
                    ? 'bg-[#0F172A] opacity-100 -translate-y-1'
                    : 'opacity-0'
                }`}
              >
                {formatIDR(item.revenue)} • {item.orders} order
              </div>

              <div className="flex h-full w-full max-w-[44px] items-end rounded-t-2xl bg-[#F1F5F9] p-1">
                <div
                  style={{ height: `${heightPct}%` }}
                  className={`w-full rounded-t-xl transition-all duration-500 ${
                    isPeak
                      ? 'bg-gradient-to-t from-[#F43F5E] to-[#F43F5E] shadow-[0_6px_16px_rgba(236,72,153,0.3)]'
                      : 'bg-gradient-to-t from-[#1E3A8A] to-[#172554] group-hover:from-[#F43F5E] group-hover:to-[#F43F5E]'
                  }`}
                />
              </div>

              <span className="mt-2 text-[11px] font-bold text-[#334155]">{item.label}</span>
              <span className="text-[10px] font-medium text-[#94A3B8]">{item.orders} ord</span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="h-2.5 w-2.5 rounded-full bg-[#172554]" />
            Penjualan Harian
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F43F5E]" />
            Puncak Tertinggi
          </span>
        </div>
        <span>Arahkan kursor pada batang grafik untuk detail nominal</span>
      </div>
    </div>
  );
}
