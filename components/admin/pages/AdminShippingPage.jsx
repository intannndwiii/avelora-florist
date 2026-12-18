import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bike,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  PackageCheck,
  Radio,
  Search,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { OrderStatusBadge } from '../components/StatusBadge';
import { COURIER_OPTIONS } from '../data/adminMockData';

const GOFOOD_STEPS = [
  {
    id: 'Mencari Driver',
    label: 'Mencari Driver',
    short: 'Cari Driver',
    eta: 'Menunggu Driver',
    locationText: 'Mencari mitra kurir terdekat di area Semarang Selatan...',
    icon: Search,
  },
  {
    id: 'Driver Menuju Studio',
    label: 'Driver Menuju Studio',
    short: 'Ke Studio',
    eta: 'Estimasi 8 mnt',
    locationText: 'Driver sedang menuju Studio AVELORA (Jl. Pandanaran, Semarang)',
    icon: Store,
  },
  {
    id: 'Buket Diambil',
    label: 'Buket Diambil',
    short: 'Diambil',
    eta: 'Estimasi 18 mnt',
    locationText: 'Buket sudah diterima driver dari Studio AVELORA Semarang',
    icon: PackageCheck,
  },
  {
    id: 'Dalam Perjalanan',
    label: 'Dalam Perjalanan',
    short: 'Di Jalan',
    eta: 'Estimasi 10 mnt',
    locationText: 'Driver sedang meluncur mengantar buket ke alamat penerima',
    icon: Bike,
  },
  {
    id: 'Tiba di Tujuan',
    label: 'Tiba di Tujuan',
    short: 'Tiba',
    eta: 'Selesai',
    locationText: 'Pesanan buket telah tiba & diterima pelanggan',
    icon: CheckCircle2,
  },
];

const DEMO_DRIVERS = [
  { name: 'Budi Santoso', plate: 'H 4829 XY', vehicle: 'Honda Vario 125', phone: '081228114401', rating: '4.9' },
  { name: 'Rizky Pratama', plate: 'H 6190 AB', vehicle: 'Yamaha NMAX', phone: '081390227718', rating: '5.0' },
  { name: 'Agus Setiawan', plate: 'H 3312 KA', vehicle: 'Honda Beat', phone: '085741009923', rating: '4.8' },
  { name: 'Dimas Saputra', plate: 'H 1745 RQ', vehicle: 'Toyota Avanza (Car)', phone: '081225668810', rating: '4.9' },
];

function formatTitleCase(str = '') {
  return String(str)
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\b\w+/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}

function formatAddress(addr = '') {
  if (!addr) return 'Alamat tujuan area Semarang';
  return String(addr)
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\b(jl|jln)\.?/gi, 'Jl.')
    .replace(/\bno\.?\s*/gi, 'No. ')
    .replace(/\b([a-z])\.([a-z])\b/gi, (_, a, b) => `${a.toUpperCase()}.${b.toUpperCase()}.`)
    .replace(/\b\w+/g, (word) => {
      if (/^[A-Z]\.[A-Z]\.?$/.test(word)) return word.toUpperCase();
      if (/^(jl\.|no\.)$/i.test(word)) return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
}

function getDriverForOrder(orderCode = '') {
  const num = String(orderCode).replace(/\D/g, '');
  const idx = num ? parseInt(num.slice(-2), 10) % DEMO_DRIVERS.length : 0;
  return DEMO_DRIVERS[idx];
}

function getStepIndex(shippingStatus, orderStatus) {
  const directIdx = GOFOOD_STEPS.findIndex((s) => s.id === shippingStatus);
  if (directIdx !== -1) return directIdx;

  if (orderStatus === 'Pesanan Selesai' || orderStatus === 'Telah Sampai') return 4;
  if (orderStatus === 'Dalam Pengiriman') return 3;
  if (orderStatus === 'Siap Dikirim') return 1;
  return 0;
}

export default function AdminShippingPage() {
  const { orders, updateShipping } = useAdminData();
  const [searchTerm, setSearchTerm] = useState('');
  const [courierFilter, setCourierFilter] = useState('Semua');
  const [editingOrder, setEditingOrder] = useState(null);
  const [searchingOrderId, setSearchingOrderId] = useState(null);
  const [autoRunningIds, setAutoRunningIds] = useState({});
  const [mounted, setMounted] = useState(false);

  const timersRef = useRef({});

  const [courier, setCourier] = useState('GoSend Instant');
  const [trackingCode, setTrackingCode] = useState('');
  const [trackingUrl, setTrackingUrl] = useState('');
  const [shippingStatus, setShippingStatus] = useState('Driver Menuju Studio');
  const [courierLocation, setCourierLocation] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    setMounted(true);
    return () => {
      Object.values(timersRef.current).forEach((list) => list.forEach(clearTimeout));
    };
  }, []);

  const filtered = orders.filter((ord) => {
    const matchCourier = courierFilter === 'Semua' || ord.courier === courierFilter;
    const q = searchTerm.toLowerCase();
    const matchQuery =
      !q ||
      ord.orderCode.toLowerCase().includes(q) ||
      ord.customerName.toLowerCase().includes(q) ||
      (ord.trackingCode || '').toLowerCase().includes(q);
    return matchCourier && matchQuery;
  });

  const clearOrderTimers = (orderId) => {
    if (timersRef.current[orderId]) {
      timersRef.current[orderId].forEach(clearTimeout);
      delete timersRef.current[orderId];
    }
  };

  // Simulasi otomatis jalan dari Cari Driver -> Ke Studio -> Diambil -> Di Jalan -> Tiba
  const handleSimulateLiveDelivery = (ord) => {
    clearOrderTimers(ord.id);
    setSearchingOrderId(ord.id);
    setAutoRunningIds((prev) => ({ ...prev, [ord.id]: true }));

    const driver = getDriverForOrder(ord.orderCode);
    const generatedCode = ord.trackingCode || `GS-SMG-${String(Date.now()).slice(-5)}`;
    const url = ord.trackingUrl || `https://gojek.com/tracking/${generatedCode}`;

    const t1 = window.setTimeout(() => {
      setSearchingOrderId((prev) => (prev === ord.id ? null : prev));
      updateShipping(ord.id, {
        courier: ord.courier || 'GoSend Instant',
        trackingCode: generatedCode,
        trackingUrl: url,
        shippingStatus: GOFOOD_STEPS[1].id,
        courierLocation: `Driver ${driver.name} (${driver.plate}) menuju Studio AVELORA Semarang`,
        address: ord.address,
      });
    }, 2000);

    const t2 = window.setTimeout(() => {
      updateShipping(ord.id, {
        courier: ord.courier || 'GoSend Instant',
        trackingCode: generatedCode,
        trackingUrl: url,
        shippingStatus: GOFOOD_STEPS[2].id,
        courierLocation: `Buket telah diambil ${driver.name} dari Jl. Pandanaran, Semarang`,
        address: ord.address,
      });
    }, 5500);

    const t3 = window.setTimeout(() => {
      updateShipping(ord.id, {
        courier: ord.courier || 'GoSend Instant',
        trackingCode: generatedCode,
        trackingUrl: url,
        shippingStatus: GOFOOD_STEPS[3].id,
        courierLocation: `${driver.name} sedang meluncur menuju ${ord.address || 'alamat tujuan'}`,
        address: ord.address,
      });
    }, 9000);

    const t4 = window.setTimeout(() => {
      updateShipping(ord.id, {
        courier: ord.courier || 'GoSend Instant',
        trackingCode: generatedCode,
        trackingUrl: url,
        shippingStatus: GOFOOD_STEPS[4].id,
        courierLocation: `Pesanan tiba & diterima oleh ${ord.customerName}`,
        address: ord.address,
      });
      setAutoRunningIds((prev) => {
        const copy = { ...prev };
        delete copy[ord.id];
        return copy;
      });
    }, 13000);

    timersRef.current[ord.id] = [t1, t2, t3, t4];
  };

  // Lompat manual 1 tahap jika admin ingin mempercepat
  const handleManualNextStep = (ord) => {
    clearOrderTimers(ord.id);
    setAutoRunningIds((prev) => {
      const copy = { ...prev };
      delete copy[ord.id];
      return copy;
    });

    const currentIdx = getStepIndex(ord.shippingStatus, ord.status);
    const nextIdx = Math.min(GOFOOD_STEPS.length - 1, currentIdx + 1);
    const nextStep = GOFOOD_STEPS[nextIdx];
    const driver = getDriverForOrder(ord.orderCode);
    const generatedCode = ord.trackingCode || `GS-SMG-${String(Date.now()).slice(-5)}`;

    updateShipping(ord.id, {
      courier: ord.courier || 'GoSend Instant',
      trackingCode: generatedCode,
      trackingUrl: ord.trackingUrl || `https://gojek.com/tracking/${generatedCode}`,
      shippingStatus: nextStep.id,
      courierLocation:
        nextIdx === 2
          ? `Buket telah diambil ${driver.name} dari Jl. Pandanaran, Semarang`
          : nextIdx === 3
            ? `${driver.name} sedang meluncur menuju ${ord.address || 'alamat tujuan'}`
            : nextIdx === 4
              ? `Pesanan tiba & diterima oleh ${ord.customerName}`
              : nextStep.locationText,
      address: ord.address,
    });
  };

  const openModal = (ord) => {
    const currentIdx = getStepIndex(ord.shippingStatus, ord.status);
    const currentStep = GOFOOD_STEPS[currentIdx];

    setEditingOrder(ord);
    setCourier(ord.courier || 'GoSend Instant');
    setTrackingCode(ord.trackingCode || `GS-SMG-${String(Date.now()).slice(-5)}`);
    setTrackingUrl(
      ord.trackingUrl || `https://gojek.com/tracking/${ord.trackingCode || ord.orderCode}`
    );
    setShippingStatus(currentStep.id);
    setCourierLocation(ord.courierLocation || currentStep.locationText);
    setAddress(ord.address || '');
  };

  const handleSelectStepInModal = (stepObj) => {
    setShippingStatus(stepObj.id);
    setCourierLocation(stepObj.locationText);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    clearOrderTimers(editingOrder.id);
    updateShipping(editingOrder.id, {
      courier,
      trackingCode,
      trackingUrl,
      shippingStatus,
      courierLocation,
      address,
    });
    setEditingOrder(null);
  };

  return (
    <div className="space-y-6">
      {/* Search & Courier Filter */}
      <div className="flex flex-col gap-3 rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E3A8A]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari kode order, pelanggan, atau nomor resi..."
            className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-xs font-medium text-[#0F172A] outline-none focus:border-[#1E3A8A] focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['Semua', ...COURIER_OPTIONS].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCourierFilter(c)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                courierFilter === c
                  ? 'bg-[#1E3A8A] text-white shadow-2xs'
                  : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#1E3A8A]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* GoFood-Style Live Tracking Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((ord) => {
          const stepIdx = getStepIndex(ord.shippingStatus, ord.status);
          const currentStep = GOFOOD_STEPS[stepIdx];
          const nextStep = GOFOOD_STEPS[stepIdx + 1];
          const driver = getDriverForOrder(ord.orderCode);
          const progressPercent = (stepIdx / (GOFOOD_STEPS.length - 1)) * 100;
          const isCompleted = stepIdx === GOFOOD_STEPS.length - 1;
          const isSearchingNow = searchingOrderId === ord.id;
          const isAutoRunning = Boolean(autoRunningIds[ord.id]);
          const hasDriverAssigned = stepIdx > 0;

          return (
            <div
              key={ord.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xs transition hover:border-[#1E3A8A]/40 hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E3A8A]">
                        {ord.orderCode}
                      </span>
                      <span className="text-[11px] font-bold text-[#64748B]">• {ord.courier}</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-[15px] sm:text-base font-extrabold leading-snug tracking-tight text-[#0F172A]">
                      {ord.bouquetType}
                    </h3>
                  </div>

                  <div className="flex shrink-0 flex-col items-end">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                        isCompleted
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                          : isSearchingNow
                            ? 'bg-amber-50 text-amber-700 border border-amber-200/70'
                            : 'bg-[#FFF1F2] text-[#F43F5E] border border-[#FECDD3]/70'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {isCompleted
                        ? 'Telah Sampai'
                        : isSearchingNow
                          ? 'Menghubungkan...'
                          : currentStep.eta}
                    </span>
                  </div>
                </div>

                {/* GoFood Visual Route & Stepper */}
                <div className="mt-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <div className="flex items-center justify-between text-xs font-extrabold text-[#0F172A]">
                    <span className="flex items-center gap-1.5 text-[#1E3A8A]">
                      <Sparkles className="h-3.5 w-3.5 text-[#F43F5E]" />
                      {isSearchingNow ? 'Mencari Mitra Kurir Semarang...' : currentStep.label}
                    </span>
                    <span className="text-[11px] font-semibold text-[#64748B]">
                      {isAutoRunning && !isCompleted
                        ? 'Simulasi Berjalan...'
                        : `Tahap ${stepIdx + 1} dari ${GOFOOD_STEPS.length}`}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#475569]">
                    {isSearchingNow
                      ? 'Mengirim permintaan pickup ke driver GoSend terdekat dari Jl. Pandanaran...'
                      : ord.courierLocation || currentStep.locationText}
                  </p>

                  {/* Progress Line & 5 Nodes */}
                  <div className="relative mt-4 px-2">
                    <div className="h-1.5 w-full rounded-full bg-[#E2E8F0]">
                      <div
                        className="h-1.5 rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#F43F5E] transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="mt-2.5 grid grid-cols-5 gap-1 text-center">
                      {GOFOOD_STEPS.map((st, idx) => {
                        const StepIcon = st.icon;
                        const active = idx <= stepIdx;
                        const isCurrent = idx === stepIdx;
                        return (
                          <div key={st.id} className="flex flex-col items-center">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] transition ${
                                isCurrent
                                  ? 'bg-[#F43F5E] text-white ring-4 ring-[#F43F5E]/20'
                                  : active
                                    ? 'bg-[#1E3A8A] text-white'
                                    : 'border border-[#CBD5E1] bg-white text-[#94A3B8]'
                              }`}
                            >
                              <StepIcon className="h-3 w-3" />
                            </span>
                            <span
                              className={`mt-1 text-[10px] font-bold leading-tight ${
                                isCurrent
                                  ? 'text-[#F43F5E]'
                                  : active
                                    ? 'text-[#0F172A]'
                                    : 'text-[#94A3B8]'
                              }`}
                            >
                              {st.short}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Route Pins: Studio Semarang -> Penerima */}
                <div className="mt-3.5 space-y-2 rounded-2xl border border-[#F1F5F9] bg-white px-3.5 py-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1E3A8A]">
                      <Store className="h-3 w-3" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                        Titik Jemput Studio
                      </p>
                      <p className="truncate font-bold text-[#0F172A]">
                        Studio AVELORA — Jl. Pandanaran, Semarang
                      </p>
                    </div>
                  </div>

                  <div className="ml-2.5 h-3 border-l-2 border-dashed border-[#CBD5E1]" />

                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF1F2] text-[#F43F5E]">
                      <MapPin className="h-3 w-3" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                        Penerima • {formatTitleCase(ord.customerName)}
                      </p>
                      <p className="truncate font-bold text-[#0F172A]">
                        {formatAddress(ord.address)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Driver Info & Simulasi Otomatis / Manual */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-3.5">
                {hasDriverAssigned ? (
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-extrabold text-white">
                      {driver.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-[#0F172A]">
                        {driver.name}{' '}
                        <span className="text-[11px] font-bold text-amber-500">★ {driver.rating}</span>
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {driver.plate} • {ord.trackingCode || 'GS-SMG'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        isSearchingNow
                          ? 'animate-ping bg-amber-100 text-amber-600'
                          : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      <Radio className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#0F172A]">
                        {isSearchingNow ? 'Radar Aktif...' : 'Belum Ada Driver'}
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {isSearchingNow ? 'Menunggu konfirmasi mitra' : 'Klik panggil driver'}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {ord.trackingUrl && hasDriverAssigned && (
                    <div className="group relative">
                      <a
                        href={ord.trackingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Lacak Live"
                        title="Lacak Live"
                        className="inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] p-2 text-[#64748B] transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0F172A] px-2 py-1 text-[10px] font-semibold text-white opacity-0 shadow-md transition group-hover:opacity-100">
                        Lacak Live
                      </span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => openModal(ord)}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[11px] font-bold text-[#334155] transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                  >
                    Ubah Detail
                  </button>

                  {!hasDriverAssigned ? (
                    <button
                      type="button"
                      disabled={isSearchingNow}
                      onClick={() => handleSimulateLiveDelivery(ord)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1E3A8A] to-[#F43F5E] px-3.5 py-2 text-[11px] font-extrabold text-white shadow-2xs transition hover:brightness-105 disabled:opacity-70"
                    >
                      {isSearchingNow ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Mencari Driver...
                        </>
                      ) : (
                        <>
                          <Radio className="h-3.5 w-3.5" />
                          Panggil Driver
                        </>
                      )}
                    </button>
                  ) : (
                    nextStep && (
                      <button
                        type="button"
                        onClick={() => handleManualNextStep(ord)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-3.5 py-2 text-[11px] font-bold text-white shadow-2xs transition hover:bg-[#172554]"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        {nextStep.short} →
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Ubah Detail Kurir & Tahapan via Portal */}
      {mounted &&
        editingOrder &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
            onClick={() => setEditingOrder(null)}
          >
            <div
              className="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#F1F5F9] px-6 py-4">
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#1E3A8A]">
                    Live Tracking • {editingOrder.orderCode}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                    {editingOrder.customerName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 text-[#64748B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="flex-1 space-y-4 overflow-y-auto px-6 py-5 text-xs">
                <div>
                  <label className="mb-2 block font-bold text-[#334155]">
                    Status Perjalanan Kurir (Klik Tahap)
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {GOFOOD_STEPS.map((st, idx) => {
                      const active = shippingStatus === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => handleSelectStepInModal(st)}
                          className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-[11px] font-bold transition ${
                            active
                              ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E3A8A]/50'
                          }`}
                        >
                          <span>
                            {idx + 1}. {st.label}
                          </span>
                          <span className={`text-[10px] ${active ? 'text-blue-200' : 'text-[#94A3B8]'}`}>
                            {st.eta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block font-bold text-[#334155]">Layanan Kurir</label>
                    <select
                      value={courier}
                      onChange={(e) => setCourier(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                    >
                      {COURIER_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-bold text-[#334155]">Nomor Resi / Order</label>
                    <input
                      type="text"
                      value={trackingCode}
                      onChange={(e) => setTrackingCode(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block font-bold text-[#334155]">
                    Status Lokasi Terkini (Tampil ke Pelanggan)
                  </label>
                  <input
                    type="text"
                    required
                    value={courierLocation}
                    onChange={(e) => setCourierLocation(e.target.value)}
                    placeholder="Contoh: Driver melintas Jl. Pemuda menuju Simpang Lima Semarang"
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-bold text-[#334155]">Alamat Tujuan</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-xs"
                  />
                </div>

                <div className="flex justify-end gap-2 border-t border-[#F1F5F9] pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingOrder(null)}
                    className="rounded-xl border border-[#CBD5E1] px-4 py-2 text-xs font-bold text-[#475569]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#1E3A8A] px-5 py-2 text-xs font-bold text-white hover:bg-[#172554]"
                  >
                    Simpan Status Kurir
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}