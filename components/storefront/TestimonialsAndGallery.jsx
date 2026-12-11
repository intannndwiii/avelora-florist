import { useState } from 'react';
import { Flower2, Quote, Sparkles, Star, X } from 'lucide-react';
import RevealOnScroll from '../common/RevealOnScroll';

const TESTIMONIALS = [
  {
    initials: 'NS',
    name: 'Nadia Salsabila',
    meta: 'Kemang • Custom 7 Tangkai',
    quote:
      'Suka banget bisa atur sendiri harga per tangkainya! Aku padukan Mawar Pink sama Tulip Peach pakai kertas Dusty Rose, hasilnya rapi banget.',
  },
  {
    initials: 'RP',
    name: 'Raka Pratama',
    meta: 'SCBD • GoSend Instant',
    quote:
      'Bayarnya tinggal scan QRIS, terus Gojek jemput dari Kemang ke kantor dalam 45 menit. Bunganya masih segar dan kartu ucapannya cantik.',
  },
  {
    initials: 'AM',
    name: 'Alya Maharani',
    meta: 'Senopati • Hadiah Wisuda',
    quote:
      'Fitur cek rute Maps & estimasi ongkir Gojek sebelum checkout ngebantu banget, jadi langsung tau total biayanya dari awal.',
  },
  {
    initials: 'CW',
    name: 'Clara Wijaya',
    meta: 'Dharmawangsa • Buket Sayuran',
    quote:
      'Unik banget pesen buket bahan dapur & sayuran pakai Kraft Vintage wrap, dikemas rapi dan langsung jadi pusat perhatian pas housewarming.',
  },
  {
    initials: 'BS',
    name: 'Bimo Santoso',
    meta: 'Kemang Timur • Buket Uang',
    quote:
      'Slot rangkai uangnya rapi banget tanpa melipat uang kertasnya, dipadukan Sage Olive wrap kelihatan mewah untuk hadiah ulang tahun Mama.',
  },
  {
    initials: 'TL',
    name: 'Tania Larasati',
    meta: 'Depok • Buket Kopi & Boneka',
    quote:
      'Kartu ucapan wax seal-nya elegan banget! Pilihan 7 warna kertas Korean wrap-nya bikin gampang menyesuaikan sama tema acara.',
  },
];

const STUDIO_HIGHLIGHTS = [
  {
    id: 'hl-stems',
    title: 'Etalase Tangkai Segar',
    caption: 'Bunga dipilah setiap pagi di chiller agar mekar tahan lama hingga 5–7 hari.',
    badge: 'Fresh Chiller',
    palette: ['#B83344', '#F2A382', '#8FB3D9'],
  },
  {
    id: 'hl-paper',
    title: '7 Warna Kertas Korea',
    caption: 'Cellophane matte, linen, hingga kraft artisan dipadukan pita satin senada.',
    badge: 'Korean Wrap',
    palette: ['#D4A39B', '#2C2C2C', '#C5B4D9'],
  },
  {
    id: 'hl-card',
    title: 'Kartu Ucapan Wax Seal',
    caption: 'Pesan personal Anda dicetak rapi di kertas bertekstur atau tulis tangan.',
    badge: 'Free Card',
    palette: ['#FAF7F0', '#C8A878', '#1E3A8A'],
  },
  {
    id: 'hl-delivery',
    title: 'QRIS & Pengiriman GoSend',
    caption: 'Pembayaran instan QRIS terverifikasi cepat dan siap meluncur lewat Gojek.',
    badge: 'Same-Day',
    palette: ['#1E3A8A', '#E8A825', '#FAF6EE'],
  },
];

export default function TestimonialsAndGallery() {
  const [activeCard, setActiveCard] = useState(null);
  const dynamicReviews = (() => {
    try {
      const raw = localStorage.getItem('avelora_admin_store_v2');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return (parsed.reviews || [])
        .filter((r) => r.status === 'Ditampilkan')
        .map((r) => ({
          id: r.id,
          name: r.customerName,
          role: r.productName,
          quote: r.reply ? `${r.comment} — Balasan AVELORA: "${r.reply}"` : r.comment,
          rating: r.rating || 5,
        }));
    } catch {
      return [];
    }
  })();
  const combined = [...dynamicReviews, ...TESTIMONIALS];
  const marqueeItems = [...combined, ...combined];

  return (
    <>
      {/* SECTION 1: Warm Cream Boutique Showcase */}
      <section className="relative overflow-hidden bg-[#EFE7DC] py-16 text-[#1B2432]">
        <div
          className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#C87D7B]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C8A96A]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div className="text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C87D7B]">
                  Atelier Showcase
                </p>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#1B2432] sm:text-4xl">
                  Detail Kualitas Studio AVELORA
                </h2>
              </div>
              <p className="text-xs text-[#5C5650]">
                Klik kartu untuk melihat standar pengerjaan &amp; layanan studio kami
              </p>
            </div>
          </RevealOnScroll>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_HIGHLIGHTS.map((card, idx) => (
              <RevealOnScroll key={card.id} delayMs={idx * 90}>
                <button
                  type="button"
                  onClick={() => setActiveCard(card)}
                  className="group flex h-full w-full flex-col justify-between rounded-2xl border border-[#D8CBB8] bg-[#FFFDF9] p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C87D7B] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {card.palette.map((hex, i) => (
                        <span
                          key={`${card.id}-${i}`}
                          className="h-4 w-4 rounded-full border border-slate-200 shadow-xs"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F3EE] px-2.5 py-0.5 text-[10px] font-semibold text-[#C87D7B]">
                      <Sparkles className="h-3 w-3" />
                      {card.badge}
                    </span>
                  </div>

                  <div className="mt-7">
                    <h3 className="font-display text-2xl font-bold text-[#1B2432] transition-colors group-hover:text-[#C87D7B]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C5650]">
                      {card.caption}
                    </p>
                  </div>
                </button>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Horizontal Marquee Customer Testimonials */}
      <section className="overflow-hidden border-y border-[#0F172A]/10 bg-[#FFFFFF] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-2 text-left sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                  Cerita Pelanggan AVELORA
                </p>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                  Testimoni Pelanggan
                </h2>
              </div>
              <p className="text-xs text-[#0F172A]/65">
                Arahkan kursor pada kartu ulasan untuk menjeda aliran testimoni
              </p>
            </div>
          </RevealOnScroll>
        </div>

        <div className="marquee-wrapper mt-7 overflow-hidden">
          <div className="animate-marquee gap-5 px-4">
            {marqueeItems.map((item, idx) => (
              <article
                key={`${item.name}-${idx}`}
                className="flex w-[310px] shrink-0 flex-col justify-between rounded-2xl border border-[#0F172A]/10 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-lg sm:w-[350px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-5 w-5 text-[#F43F5E]" />
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#0F172A]/80">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-[#0F172A]/10 pt-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#93C5FD]/25 text-xs font-bold text-[#1E3A8A]">
                    {item.initials}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-[#0F172A]">{item.name}</h4>
                    <p className="text-[11px] text-[#0F172A]/60">{item.meta}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveCard(null)}
              aria-label="Tutup pratinjau"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0F172A] shadow-md hover:bg-[#FFFFFF]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-52 flex-col items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#93C5FD] p-6">
              <div className="flex items-center gap-3">
                {activeCard.palette.map((hex, idx) => (
                  <span
                    key={`modal-${idx}`}
                    className="h-10 w-10 rounded-full border-2 border-white shadow-md"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <Flower2 className="mt-4 h-10 w-10 text-[#FFFFFF]" />
            </div>

            <div className="p-6 text-left">
              <span className="inline-block rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1E3A8A]">
                {activeCard.badge}
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#0F172A]">
                {activeCard.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#0F172A]/75">{activeCard.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
