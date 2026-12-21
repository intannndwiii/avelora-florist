import { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  FileWarning,
  RotateCcw,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { useAdminData } from '../context/useAdminData';
import { ReturnStatusBadge } from '../components/StatusBadge';
import { RETURN_STATUS_FLOW } from '../data/adminMockData';
import { onBouquetImageError } from '../../../lib/bouquetImages';

export default function AdminReturnsPage() {
  const { returns = [], updateReturnStatus } = useAdminData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [decisionNote, setDecisionNote] = useState('');
  const [nextStatus, setNextStatus] = useState('Disetujui');
  const [resolutionType, setResolutionType] = useState('Penggantian Buket / Komponen');

  const filtered = returns.filter((ret) => {
    const matchesStatus = statusFilter === 'Semua' || ret.status === statusFilter;
    const q = searchTerm.toLowerCase();
    const matchesQuery =
      !q ||
      ret.returnCode.toLowerCase().includes(q) ||
      ret.orderCode.toLowerCase().includes(q) ||
      ret.customerName.toLowerCase().includes(q) ||
      ret.reason.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const openInspectModal = (ret) => {
    setSelectedReturn(ret);
    setNextStatus(ret.status === 'Menunggu Review' ? 'Disetujui' : ret.status);
    setResolutionType(ret.resolutionType || 'Penggantian Buket / Komponen');
    setDecisionNote(ret.decisionNote || '');
  };

  const handleSaveDecision = (overrideStatus) => {
    if (!selectedReturn) return;
    const finalStatus = overrideStatus || nextStatus;
    updateReturnStatus(selectedReturn.id, {
      status: finalStatus,
      resolutionType,
      decisionNote,
    });
    setSelectedReturn(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#FBCFE8] bg-gradient-to-r from-[#FFFFFF] via-[#FFF1F2] to-[#F0F9FF] p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F43F5E] to-[#F43F5E] text-white shadow-sm">
            <RotateCcw className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0F172A]">
              Manajemen Komplain &amp; Retur Pelanggan
            </h2>
            <p className="text-xs text-[#64748B]">
              Periksa bukti foto kerusakan dari “Butuh Bantuan?”, setujui/tolak, dan catat solusi
              pengganti atau refund.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-extrabold">
          <span className="whitespace-nowrap rounded-full bg-[#FEF9C3] px-3 py-1.5 text-[#854D0E]">
            {returns.filter((r) => r.status === 'Menunggu Review').length} Menunggu Review
          </span>
          <span className="whitespace-nowrap rounded-full bg-[#EFF6FF] px-3 py-1.5 text-[#1E3A8A]">
            Total {returns.length} Tiket
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari kode retur, order, atau nama pelanggan..."
            className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-xs font-medium text-[#0F172A] outline-none focus:border-[#172554] focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['Semua', ...RETURN_STATUS_FLOW].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                statusFilter === st
                  ? 'bg-gradient-to-r from-[#F43F5E] to-[#F43F5E] text-white shadow-xs'
                  : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#F43F5E]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-5 py-3.5">Tiket &amp; Bukti</th>
                <th className="px-4 py-3.5">Pesanan &amp; Pelanggan</th>
                <th className="px-4 py-3.5">Alasan &amp; Kronologi</th>
                <th className="px-4 py-3.5">Status Retur</th>
                <th className="px-5 py-3.5 text-right">Aksi Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-[#94A3B8]">
                    Belum ada tiket komplain/retur yang cocok dengan filter ini.
                  </td>
                </tr>
              ) : (
                filtered.map((ret) => (
                  <tr key={ret.id} className="hover:bg-[#F8FAFC]/80">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={ret.photoDataUrl || '/images/bouquets/placeholder.svg'}
                          alt={ret.returnCode}
                          onError={onBouquetImageError}
                          className="h-14 w-14 shrink-0 rounded-2xl border border-[#FBCFE8] object-cover"
                        />
                        <div>
                          <p className="font-extrabold text-[#F43F5E]">{ret.returnCode}</p>
                          <p className="text-[11px] font-medium text-[#64748B]">{ret.createdAt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-extrabold text-[#1E3A8A]">{ret.orderCode}</p>
                      <p className="font-bold text-[#0F172A]">{ret.customerName}</p>
                      <p className="text-[11px] text-[#64748B]">{ret.productName}</p>
                    </td>
                    <td className="max-w-xs px-4 py-4">
                      <p className="inline-flex items-center gap-1 font-bold text-[#0F172A]">
                        <FileWarning className="h-3.5 w-3.5 text-[#F43F5E]" />
                        {ret.reason}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] text-[#475569]">
                        {ret.chronology}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <ReturnStatusBadge status={ret.status} />
                      {ret.decisionNote && (
                        <p className="mt-1.5 max-w-[180px] truncate text-[10px] text-[#64748B]">
                          Catatan: {ret.decisionNote}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => openInspectModal(ret)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-2xl bg-gradient-to-r from-[#1E3A8A] to-[#172554] px-3.5 py-2 text-[11px] font-bold text-white shadow-xs transition hover:brightness-105"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Periksa &amp; Proses
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspection & Decision Modal */}
      {selectedReturn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedReturn(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#FBCFE8] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#F1F5F9] pb-4">
              <div>
                <span className="text-xs font-extrabold text-[#F43F5E]">
                  {selectedReturn.returnCode} • {selectedReturn.orderCode}
                </span>
                <h3 className="font-display text-xl font-extrabold text-[#0F172A]">
                  Pemeriksaan Komplain &amp; Retur
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReturn(null)}
                className="rounded-xl bg-[#F1F5F9] p-2 text-[#64748B] hover:text-[#F43F5E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
                <img
                  src={selectedReturn.photoDataUrl || '/images/bouquets/placeholder.svg'}
                  alt="Bukti kerusakan"
                  onError={onBouquetImageError}
                  className="max-h-64 w-full object-contain"
                />
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] p-4 space-y-1.5">
                <p>
                  <strong>Pelanggan:</strong> {selectedReturn.customerName} (
                  {selectedReturn.whatsapp})
                </p>
                <p>
                  <strong>Produk Bermasalah:</strong> {selectedReturn.productName}
                </p>
                <p>
                  <strong>Alasan:</strong>{' '}
                  <span className="font-bold text-[#F43F5E]">{selectedReturn.reason}</span>
                </p>
                <p>
                  <strong>Kronologi Pelanggan:</strong> {selectedReturn.chronology}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#334155]">
                    Ubah Status Pengembalian
                  </label>
                  <select
                    value={nextStatus}
                    onChange={(e) => setNextStatus(e.target.value)}
                    className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-bold text-[#0F172A]"
                  >
                    {RETURN_STATUS_FLOW.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#334155]">
                    Skema Penyelesaian
                  </label>
                  <select
                    value={resolutionType}
                    onChange={(e) => setResolutionType(e.target.value)}
                    className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-bold text-[#0F172A]"
                  >
                    <option value="Penggantian Buket / Komponen">
                      Penggantian Buket / Komponen
                    </option>
                    <option value="Perbaikan Wrap / Rangkaian Ulang">
                      Perbaikan Wrap / Rangkaian Ulang
                    </option>
                    <option value="Refund Dana Penuh">Refund Dana Penuh</option>
                    <option value="Refund Sebagian / Voucher">Refund Sebagian / Voucher</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#334155]">
                  Catatan Keputusan Admin (Ditampilkan ke Pelanggan)
                </label>
                <textarea
                  rows={3}
                  value={decisionNote}
                  onChange={(e) => setDecisionNote(e.target.value)}
                  placeholder="Contoh: Kami setujui penggantian wrapping & bunga baru. Kurir segera dikirim pukul 14:00 WIB."
                  className="w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-xs text-[#0F172A] outline-none focus:border-[#172554] focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleSaveDecision('Ditolak')}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-xs font-bold text-[#B91C1C] hover:bg-[#FEE2E2]"
                >
                  <XCircle className="h-4 w-4" />
                  Tolak Klaim
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveDecision()}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#172554] to-[#F43F5E] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:brightness-105"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Simpan Keputusan Retur
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
