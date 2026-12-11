import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Bike, Clock, ExternalLink, MapPin, Navigation, QrCode } from 'lucide-react';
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
    if (!container || mapInstanceRef.current) return undefined;

    const { lat, lng } = STUDIO_INFO.coordinates;

    const map = L.map(container, {
      center: [lat, lng],
      zoom: 16,
      scrollWheelZoom: false,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const studioPin = L.divIcon({
      className: 'avelora-osm-pin',
      html: `<div style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:9999px;background:#1E3A8A;border:3px solid #F43F5E;box-shadow:0 6px 14px rgba(55,59,53,0.28);color:#FFFFFF;font-weight:700;font-size:13px;">A</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -34],
    });

    const marker = L.marker([lat, lng], { icon: studioPin }).addTo(map);
    marker.bindPopup(
      `<div style="font-family:sans-serif;font-size:12px;line-height:1.4;">
        <strong style="color:#1E3A8A;">${STUDIO_INFO.name}</strong><br/>
        <span>${STUDIO_INFO.address}</span>
      </div>`
    );

    // Ensure Leaflet recalculates container bounds after mount & layout transitions
    const invalidate = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    };
    const rafId = requestAnimationFrame(invalidate);
    const t1 = setTimeout(invalidate, 220);
    const t2 = setTimeout(invalidate, 600);

    let observer = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(invalidate);
      observer.observe(container);
    }

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      observer?.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <section id="lokasi-maps" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive Leaflet OpenStreetMap */}
        <RevealOnScroll className="lg:col-span-6">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-avelora-charcoal/10 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md sm:p-6">
            <div className="text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                Maps &amp; Titik Penjemputan
              </p>
              <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A]">
                Lokasi Studio AVELORA
              </h2>
              <p className="mt-1.5 text-sm text-[#0F172A]/70">
                {STUDIO_INFO.address} — Titik penjemputan resmi kurir Gojek / GoSend dan self pick-up.
              </p>
            </div>

            <div className="relative mt-4 overflow-hidden rounded-2xl border border-[#0F172A]/15 bg-[#FFFFFF]">
              <div
                ref={mapContainerRef}
                className="z-10 h-72 w-full"
                aria-label="Peta OpenStreetMap Lokasi Studio AVELORA"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0F172A]/10 bg-white px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]/80">
                  <Clock className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  {STUDIO_INFO.operatingHours}
                </span>
                <a
                  href={getGoogleMapsStudioUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A8A] px-3.5 py-1.5 font-semibold text-white transition hover:bg-[#0F172A]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Buka di Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Gojek / GoSend & QRIS Info */}
        <RevealOnScroll delayMs={100} className="lg:col-span-6">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#0F172A]/10 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:shadow-md sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                    Pengiriman &amp; Pembayaran
                  </p>
                  <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A]">
                    Bisa Gojek &amp; Bayar QRIS
                  </h2>
                </div>
                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#93C5FD]/20 px-3 py-1 text-xs font-bold text-[#1E3A8A]">
                    <Bike className="h-3.5 w-3.5" />
                    GoSend
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F43F5E]/25 px-3 py-1 text-xs font-bold text-[#0F172A]">
                    <QrCode className="h-3.5 w-3.5 text-[#1E3A8A]" />
                    QRIS
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]/75">
                  <MapPin className="h-3.5 w-3.5 text-[#F43F5E]" />
                  Cek Estimasi Ongkir Gojek ke Area Tujuan:
                </label>
                <select
                  value={previewZoneId}
                  onChange={(e) => setPreviewZoneId(e.target.value)}
                  className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FFFFFF]/65 px-3.5 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
                >
                  {DELIVERY_ZONES.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4 space-y-2.5">
                {GOJEK_DELIVERY_OPTIONS.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#0F172A]/10 bg-[#FFFFFF]/50 p-3.5 transition duration-300 hover:border-[#93C5FD] hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-[#0F172A]">{service.name}</p>
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#1E3A8A] shadow-sm">
                          {service.badge}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#0F172A]/65">{service.eta}</p>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-[#0F172A]/50">
                        Est. Ongkir
                      </span>
                      <span className="text-sm font-bold text-[#1E3A8A]">
                        {formatIDR(calculateGojekFee(service, selectedZone.distanceKm))}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#93C5FD]/35 bg-[#FFFFFF] p-3.5 text-xs text-[#0F172A]/80">
              <p>
                <strong>Pembayaran QRIS Instan:</strong> Scan sekali lewat GoPay, OVO, DANA,
                ShopeePay, BCA, atau m-Banking.
              </p>
              {onGoToKasir && (
                <button
                  type="button"
                  onClick={onGoToKasir}
                  className="shrink-0 rounded-full bg-[#F43F5E] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#E11D48]"
                >
                  Buka Kasir →
                </button>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
