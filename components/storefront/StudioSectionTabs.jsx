'use client';

import React, { useState } from 'react';
import { Sparkles, MapPin, Clock, ArrowRight, Gift, MessageCircle } from 'lucide-react';

const TABS = [
  { id: 'signature', label: 'Koleksi Signature' },
  { id: 'custom', label: 'Cara Pesan Custom' },
  { id: 'location', label: 'Lokasi & Jam Buka' },
];

export default function StudioSectionTabs({
  onOpenCatalog,
  onOpenCustomBuilder,
  defaultTab = 'custom',
}) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);

    if (tabId === 'location') {
      const el = document.getElementById('lokasi-jam-buka');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (tabId === 'custom') {
      const el = document.getElementById('cara-pesan-custom');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Tab Pills */}
      <div className="flex items-center justify-center gap-2 bg-white/95 backdrop-blur border border-slate-200 rounded-full p-1.5 shadow-sm w-fit mx-auto">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition ${
                isActive
                  ? 'bg-[#1d4ed8] text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Konten Aktif */}
      <div
        id={activeTab === 'location' ? 'lokasi-jam-buka' : 'cara-pesan-custom'}
        className="mt-4 rounded-2xl bg-white/95 backdrop-blur border border-slate-200 p-5 shadow-lg text-slate-800"
      >
        {activeTab === 'signature' && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                <Gift className="w-4 h-4" />
                Koleksi Signature
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-1">
                Buket siap pilih dari etalase AVELORA
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Flower Bouquet, Money Bouquet, Snack &amp; Choco, sampai Doll &amp; Beauty.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (onOpenCatalog) return onOpenCatalog();
                window.location.hash = '#/katalog';
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-semibold shrink-0"
            >
              Buka Katalog
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {activeTab === 'custom' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                  <Sparkles className="w-4 h-4" />
                  Cara Pesan Custom
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  Rangkai buket sesuai budget &amp; request kamu
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onOpenCustomBuilder) return onOpenCustomBuilder();
                  window.location.hash = '#/custom';
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-semibold shrink-0"
              >
                Mulai Rangkai Custom
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                <div className="text-xs font-bold text-[#1d4ed8]">1. Pilih Konsep</div>
                <p className="text-slate-700 mt-1">
                  Tentukan jenis buket, warna wrapping, dan target budget (mulai 85K).
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                <div className="text-xs font-bold text-[#1d4ed8]">2. Konfirmasi Detail</div>
                <p className="text-slate-700 mt-1">
                  Isi kartu ucapan, catatan request, lalu cek preview sebelum checkout.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                <div className="text-xs font-bold text-[#1d4ed8]">3. Kirim / Ambil</div>
                <p className="text-slate-700 mt-1">
                  Pilih ambil langsung di studio atau pengiriman instan/same-day.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'location' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#1d4ed8] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Lokasi Studio
                </div>
                <div className="text-sm font-bold text-slate-900 mt-1">
                  Studio AVELORA — Jl. Pandanaran, Semarang
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Tersedia area jemput kurir &amp; pickup pesanan.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#1d4ed8] shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Jam Buka
                </div>
                <div className="text-sm font-bold text-slate-900 mt-1">
                  Senin – Minggu: 08.00 – 21.00 WIB
                </div>
                <a
                  href="#/studio"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.hash = '#/katalog';
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] hover:underline mt-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Cek ketersediaan slot hari ini
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}