import { STUDIO_INFO } from './data/floristData';

export function createOrderCode() {
  return `AVL-${String(Date.now()).slice(-6)}`;
}

export function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function calculateGojekFee(service, distanceKm) {
  if (!service) return 0;
  const km = Math.max(1, Number(distanceKm) || 1);
  if (km <= 3) return service.baseFee;
  return service.baseFee + (km - 3) * service.perKmFee;
}

export function getGoogleMapsStudioUrl() {
  const { lat, lng } = STUDIO_INFO.coordinates;
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

export function getGoogleMapsRouteUrl(destinationAddress) {
  const { lat, lng } = STUDIO_INFO.coordinates;
  const origin = `${lat},${lng}`;
  const destination = encodeURIComponent(destinationAddress || 'Semarang, Jawa Tengah');
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
}

export function buildWhatsAppOrderUrl(order) {
  const lines = [
    `*OPEN ORDER — ${STUDIO_INFO.name}*`,
    `Kode Order: *${order.orderCode}*`,
    `Nama Pemesan: ${order.customerName}`,
    `No. WhatsApp: ${order.customerPhone}`,
    `Jadwal / Slot: ${order.slotLabel}${order.customDate ? ` (${order.customDate})` : ''}`,
    '',
    '*Detail Pesanan:*',
  ];

  order.items.forEach((item, index) => {
    lines.push(`${index + 1}. *${item.title}* (${item.quantity}x) — ${formatIDR(item.unitPrice * item.quantity)}`);
    if (item.stems && item.stems.length > 0) {
      const stemText = item.stems.map((s) => `${s.qty}x ${s.name}`).join(', ');
      lines.push(`   • Bunga: ${stemText}`);
    }
    if (item.paper) {
      lines.push(`   • Kertas Bouket: ${item.paper.name} (${item.paper.material})`);
    }
    if (item.greetingCard && (item.greetingCard.message || item.greetingCard.to || item.greetingCard.from)) {
      lines.push(
        `   • Kartu Ucapan (${item.greetingCard.styleName}): Untuk "${item.greetingCard.to || '-'}" | Dari "${item.greetingCard.from || '-'}" — "${item.greetingCard.message || '-'}"`
      );
    }
  });

  lines.push('');
  lines.push(`*Pengiriman:* ${order.deliveryLabel}`);
  if (order.deliveryType === 'gojek') {
    lines.push(`Area/Jarak: ${order.zoneLabel}`);
    lines.push(`Alamat Tujuan: ${order.address}`);
    if (order.pinNote) {
      lines.push(`Patokan / Link Maps: ${order.pinNote}`);
    }
    lines.push(`Estimasi Ongkir Gojek: ${formatIDR(order.shippingFee)}`);
  }

  lines.push('');
  lines.push(`*Metode Pembayaran:* ${order.paymentMethodLabel}`);
  lines.push(`*Total Pembayaran:* *${formatIDR(order.grandTotal)}*`);
  lines.push('');
  lines.push('Mohon konfirmasi ketersediaan bunga & proses pesanannya ya kak. Terima kasih!');

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${text}`;
}
