const ORDER_STYLE_MAP = {
  'Menunggu Pembayaran': 'border-[#FDE68A] bg-[#FEF9C3] text-[#854D0E]',
  'Pembayaran Berhasil': 'border-[#BAE6FD] bg-[#EFF6FF] text-[#0369A1]',
  'Pesanan Dikonfirmasi': 'border-[#7DD3FC] bg-[#F0F9FF] text-[#1E3A8A]',
  'Sedang Diproses': 'border-[#FBCFE8] bg-[#FFF1F2] text-[#BE185D]',
  'Sedang Dikemas': 'border-[#F9A8D4] bg-[#FCE7F3] text-[#9D174D]',
  'Siap Dikirim': 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
  'Dalam Pengiriman': 'border-[#172554] bg-[#EFF6FF] text-[#0369A1]',
  'Telah Sampai': 'border-[#6EE7B7] bg-[#D1FAE5] text-[#065F46]',
  'Pesanan Selesai': 'border-[#86EFAC] bg-[#DCFCE7] text-[#166534]',
  Dibatalkan: 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]',
};

const PAYMENT_STYLE_MAP = {
  Lunas: 'border-[#86EFAC] bg-[#DCFCE7] text-[#166534]',
  'Menunggu Verifikasi': 'border-[#FDE68A] bg-[#FEF9C3] text-[#854D0E]',
  Ditolak: 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]',
};

const RETURN_STYLE_MAP = {
  'Menunggu Review': 'border-[#FDE68A] bg-[#FEF9C3] text-[#854D0E]',
  Disetujui: 'border-[#BAE6FD] bg-[#EFF6FF] text-[#0369A1]',
  Ditolak: 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]',
  'Barang Dikirim Balik': 'border-[#FBCFE8] bg-[#FFF1F2] text-[#BE185D]',
  'Pengganti Dikirim': 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
  'Refund Selesai': 'border-[#86EFAC] bg-[#DCFCE7] text-[#166534]',
};

export function OrderStatusBadge({ status }) {
  const cls =
    ORDER_STYLE_MAP[status] || 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]';
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none ${cls}`}
    >
      {status}
    </span>
  );
}

export function PaymentStatusBadge({ status }) {
  const cls =
    PAYMENT_STYLE_MAP[status] || 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]';
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none ${cls}`}
    >
      {status}
    </span>
  );
}

export function ReturnStatusBadge({ status }) {
  const cls =
    RETURN_STYLE_MAP[status] || 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]';
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none ${cls}`}
    >
      {status}
    </span>
  );
}
