'use client';

import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Flower2,
  MapPin,
  Navigation,
  Phone,
  Truck,
} from 'lucide-react';

const STUDIO_INFO = {
  name: 'AVELORA Florist & Gift Studio',
  address: 'Jl. Kemang Raya No. 48, Jakarta Selatan, 12730',
  hours: 'Setiap Hari · 08.00 – 20.00 WIB',
  phone: '+62 812-3456-7890',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya+No.+48,+Jakarta+Selatan+12730',
  embedUrl:
    'https://www.google.com/maps?q=Jl.+Kemang+Raya+No.+48,+Jakarta+Selatan&output=embed',
};

export default function StudioLocationSection({ onNavigatePage, onOpenCatalog, onOpenBuilder }) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard?.writeText(STUDIO_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Abaikan jika clipboard ditolak browser
    }
  };

  const handleCatalog = () => {
    if (onOpenCatalog) return onOpenCatalog();
    if (onNavigatePage) return onNavigatePage('catalog');
    if (typeof window !== 'undefined') window.location.hash = '#/katalog';
  };

  const handleBuilder = () => {
    if (onOpenBuilder) return onOpenBuilder();
    if (onNavigatePage) return onNavigatePage('builder');
    if (typeof window !== 'undefined') window.location.hash = '#/custom';
  };

  return (
    <section
      id="lokasi-jam-buka"
      className="w-full bg-gradient-to-br from-[#eff6ff] via-[#f8fafc] to-[#fdf2f8] px-4 py-14 sm:px-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1d4ed8]">
            Lokasi &amp; Jam Buka
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
            {STUDIO_INFO.name}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Kunjungi studio kami langsung atau pesan pengiriman instan ke lokasi tujuan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="overflow-hidden rounded-3xl border border-blue-200/80 bg-white shadow-md lg:col-span-2">
            <iframe
              title="Peta Lokasi AVELORA Florist Studio"
              src={STUDIO_INFO.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 sm:h-96"
            />
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl border border-blue-200/80 bg-white p-5 shadow-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                  <MapPin className="h-4 w-4" />
                  Alamat Studio
                </span>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#1d4ed8] hover:bg-blue-100"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-800">
                {STUDIO_INFO.address}
              </p>

              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d4ed8] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1e40af]"
              >
                <Navigation className="h-4 w-4" />
                Buka di Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-3xl border border-blue-200/80 bg-white p-5 shadow-md">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                <Clock className="h-4 w-4" />
                Jam Buka
              </div>
              <p className="mt-2 text-sm font-bold text-slate-900">
                {STUDIO_INFO.hours}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Last order buket segar &amp; pengiriman instan disarankan maksimal pukul 18.30 WIB.
              </p>
            </div>

            <div className="space-y-2.5 rounded-3xl border border-blue-200/80 bg-white p-5 shadow-md">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Truck className="h-4 w-4 text-[#1d4ed8]" />
                <span>Pickup Studio, GoSend Instant &amp; Same-Day</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Phone className="h-4 w-4 text-[#1d4ed8]" />
                <span>{STUDIO_INFO.phone}</span>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleCatalog}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Flower2 className="h-3.5 w-3.5" />
                  Katalog
                </button>
                <button
                  type="button"
                  onClick={handleBuilder}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-[#1d4ed8] hover:bg-blue-100"
                >
                  Rangkai Custom
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}