'use client';

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Bike,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  QrCode,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { DELIVERY_ZONES, GOJEK_DELIVERY_OPTIONS, STUDIO_INFO } from '../../lib/data/floristData';
import { calculateGojekFee, formatIDR, getGoogleMapsStudioUrl } from '../../lib/formatters';
import RevealOnScroll from '../common/RevealOnScroll';

export default function StudioLocationSection({ onGoToKasir }) {
  const [previewZoneId, setPreviewZoneId] = useState(DELIVERY_ZONES[0].id);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === previewZoneId) || DELIVERY_ZONES[0];

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return undefined;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const lat = STUDIO_INFO?.coordinates?.lat ?? -6.2607;
    const lng = STUDIO_INFO?.coordinates?.lng ?? 106.8136;

    const map = L.map(container, {
      center: [lat, lng],
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    mapInstanceRef.current = map;

    const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    });

    tileLayer.on('tileerror', () => {
      // Fallback ke server tile Carto jika OSM sedang lambat/terblokir
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19,
      }).addTo(map);
    });

    tileLayer.addTo(map);

    const studioPin = L.divIcon({
      className: 'avelora-osm-pin',
      html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:9999px;background:linear-gradient(135deg,#2563EB,#15284B);border:3px solid #FFFFFF;box-shadow:0 10px 22px rgba(29,78,216,0.45);color:#FFFFFF;font-weight:800;font-size:15px;">A</div>`,
      iconSize: [44, 44],
      iconAnchor: [22, 44],
      popupAnchor: [0, -40],
    });

    const marker = L.marker([lat, lng], { icon: studioPin }).addTo(map);
    marker
      .bindPopup(
        `<div style="font-family:sans-serif;font-size:12px;line-height:1.45;min-width:170px;">
          <strong style="color:#1D4ED8;font-size:13px;">${STUDIO_INFO.name}</strong><br/>
          <span style="color:#15284B;">${STUDIO_INFO.address}</span><br/>
          <span style="color:#2563EB;font-weight:600;font-size:11px;">Titik Jemput GoSend &amp; Pick-up</span>
        </div>`
      )
      .openPopup();

    // Lingkaran radius area dekat studio (<= 3 km)
    L.circle([lat, lng], {
      radius: 900,
      color: '#2563EB',
      weight: 1.5,
      fillColor: '#3B82F6',
      fillOpacity: 0.1,
    }).addTo(map);

    const invalidate = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize({ animate: false });
      }
    };

    const rafId = requestAnimationFrame(invalidate);
    const t1 = setTimeout(invalidate, 150);
    const t2 = setTimeout(invalidate, 500);
    const t3 = setTimeout(invalidate, 1100);

    let observer = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(invalidate);
      observer.observe(container);
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      observer?.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const handleFocusStudio = () => {
    const lat = STUDIO_INFO?.coordinates?.lat ?? -6.2607;
    const lng = STUDIO_INFO?.coordinates?.lng ?? 106.8136;
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([lat, lng], 16, { animate: true });
      mapInstanceRef.current.invalidateSize();
    }
  };

  return (
    <section
      id="lokasi-maps"
      className="w-full border-t border-sky-200/80 bg-gradient-to-b from-[#EBF4FF] via-[#F4F9FF] to-[#E1EEFF] py-14 text-[#13264A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* KARTU KIRI: PETA LOKASI STUDIO */}
          <RevealOnScroll className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#7FB3FF]/80 bg-gradient-to-b from-white via-[#F9FCFF] to-[#EEF6FF] p-5 shadow-[0_12px_32px_-12px_rgba(37,99,235,0.2)] transition-all duration-300 hover:border-[#2563EB] hover:shadow-[0_18px_38px_-12px_rgba(29,78,216,0.28)] sm:p-6">
              <div className="text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1D4ED8]">
                  <MapPin className="h-3 w-3 text-[#2563EB]" />
                  <span>Maps &amp; Titik Penjemputan</span>
                </div>
                <h2 className="font-display mt-2 text-2xl font-bold text-[#15284B] sm:text-3xl">
                  Lokasi Studio AVELORA
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {STUDIO_INFO.address} — Titik penjemputan resmi kurir Gojek / GoSend dan self
                  pick-up.
                </p>
              </div>

              <div className="relative mt-4 overflow-hidden rounded-2xl border-2 border-sky-200/90 bg-sky-50 shadow-inner">
                <div className="flex items-center justify-between border-b border-sky-200/80 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] px-3.5 py-2 text-[11px] font-semibold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-sky-200" />
                    <span>Titik Jemput Resmi Studio</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleFocusStudio}
                    className="cursor-pointer rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-sky-100 transition hover:bg-white/25"
                  >
                    Pusatkan Pin A
                  </button>
                </div>

                <div
                  ref={mapContainerRef}
                  style={{ minHeight: '288px' }}
                  className="relative z-10 h-72 w-full bg-sky-100/60"
                  aria-label="Peta Lokasi Studio AVELORA"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-200/80 bg-white/95 px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#15284B]">
                    <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                    {STUDIO_INFO.operatingHours}
                  </span>
                  <a
                    href={getGoogleMapsStudioUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-4 py-1.5 font-bold text-white shadow-sm transition hover:brightness-110"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* KARTU KANAN: PENGIRIMAN GOSEND & PEMBAYARAN QRIS BIRU */}
          <RevealOnScroll delayMs={100} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#7FB3FF]/80 bg-gradient-to-b from-white via-[#F9FCFF] to-[#EEF6FF] p-5 text-left shadow-[0_12px_32px_-12px_rgba(37,99,235,0.2)] transition-all duration-300 hover:border-[#2563EB] hover:shadow-[0_18px_38px_-12px_rgba(29,78,216,0.28)] sm:p-6">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                      Pengiriman &amp; Pembayaran
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-bold text-[#15284B] sm:text-3xl">
                      Bisa Gojek &amp; Bayar QRIS
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                      <Bike className="h-3.5 w-3.5 text-[#2563EB]" />
                      GoSend
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-[#2563EB] px-3 py-1 text-xs font-bold text-white shadow-2xs">
                      <QrCode className="h-3.5 w-3.5 text-sky-100" />
                      QRIS
                    </span>
                  </div>
                </div>

                {/* PILIH AREA ONGKIR */}
                <div className="mt-4">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#15284B]">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>Cek Estimasi Ongkir Gojek ke Area Tujuan:</span>
                  </label>
                  <select
                    value={previewZoneId}
                    onChange={(e) => setPreviewZoneId(e.target.value)}
                    className="w-full cursor-pointer rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#15284B] shadow-2xs outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-sky-200"
                  >
                    {DELIVERY_ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DAFTAR LAYANAN GOSEND */}
                <div className="mt-4 space-y-2.5">
                  {GOJEK_DELIVERY_OPTIONS.map((service) => (
                    <div
                      key={service.id}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-white/90 p-3.5 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-sky-50/70 hover:shadow-md"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-[#15284B]">{service.name}</p>
                          <span className="rounded-full border border-sky-200 bg-sky-100/80 px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                            {service.badge}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">{service.eta}</p>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Est. Ongkir
                        </span>
                        <span className="text-sm font-extrabold text-[#1D4ED8]">
                          {formatIDR(calculateGojekFee(service, selectedZone.distanceKm))}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* KOTAK PEMBAYARAN QRIS INSTAN BIRU */}
              <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#7FB3FF]/80 bg-gradient-to-r from-[#EFF6FF] via-[#E5F0FF] to-[#DBEAFE] p-4 text-xs text-[#15284B] shadow-xs sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-xs">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <p className="leading-relaxed">
                    <strong className="text-[#15284B]">Pembayaran QRIS Instan:</strong> Scan sekali
                    lewat GoPay, OVO, DANA, ShopeePay, BCA, atau m-Banking.
                  </p>
                </div>
                {onGoToKasir && (
                  <button
                    type="button"
                    onClick={onGoToKasir}
                    className="shrink-0 cursor-pointer rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
                  >
                    Buka Kasir →
                  </button>
                )}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}