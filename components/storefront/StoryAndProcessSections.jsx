'use client';

import { motion } from 'framer-motion';
import { Award, Flower2, Gift, PackageCheck, ShieldCheck, Sparkles, Truck } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Pilih Bahan',
    desc: 'Bunga segar harian, uang pelindung rapi, snack, cokelat, boneka, hingga skincare pilihan.',
    img: '/images/bouquets/Buket Bunga Nuansa Biru.jpg',
    Icon: Flower2,
  },
  {
    step: '02',
    title: 'Rangkai & Padukan',
    desc: 'Dirangkai langsung oleh florist berpengalaman dengan komposisi warna harmonis.',
    img: '/images/bouquets/birthday-bouquet.jpg',
    Icon: Sparkles,
  },
  {
    step: '03',
    title: 'Wrap & Pita',
    desc: 'Dibalut Korean matte wrap premium dengan pita satin serta kartu ucapan personal.',
    img: '/images/bouquets/beauty-bouquet.jpg',
    Icon: Gift,
  },
  {
    step: '04',
    title: 'Kirim Hangat',
    desc: 'Dikemas aman dan dikirim cepat via GoSend Instant / Same-Day ke tangan penerima.',
    img: '/images/bouquets/Buket bumbu dapur.jpg',
    Icon: Truck,
  },
];

const QUALITY_CARDS = [
  {
    id: 'chiller',
    badge: 'Fresh Chiller',
    title: 'Etalase Tangkai Segar',
    desc: 'Bunga dipilah setiap pagi di chiller agar mekar tahan lama hingga 5–7 hari.',
    dots: ['bg-[#1E3A8A]', 'bg-[#2563EB]', 'bg-[#93C5FD]'],
    accent: 'from-[#2563EB] to-[#60A5FA]',
    targetPage: 'catalog',
    Icon: Flower2,
  },
  {
    id: 'wrap',
    badge: 'Korean Wrap',
    title: '7 Warna Kertas Korea',
    desc: 'Cellophane matte, linen, hingga kraft artisan dipadukan pita satin senada.',
    dots: ['bg-[#15284B]', 'bg-[#3B82F6]', 'bg-[#BAE6FD]'],
    accent: 'from-[#1D4ED8] to-[#38BDF8]',
    targetPage: 'builder',
    Icon: PackageCheck,
  },
  {
    id: 'card',
    badge: 'Free Card',
    title: 'Kartu Ucapan Wax Seal',
    desc: 'Pesan personal Anda dicetak rapi di kertas bertekstur atau tulis tangan.',
    dots: ['bg-[#60A5FA]', 'bg-[#1E40AF]', 'bg-[#E0F2FE]'],
    accent: 'from-[#3B82F6] to-[#1E3A8A]',
    targetPage: 'builder',
    Icon: Award,
  },
  {
    id: 'gosend',
    badge: 'Same-Day',
    title: 'QRIS & Pengiriman GoSend',
    desc: 'Pembayaran instan QRIS terverifikasi cepat dan siap meluncur lewat Gojek.',
    dots: ['bg-[#1E3A8A]', 'bg-[#0284C7]', 'bg-[#DBEAFE]'],
    accent: 'from-[#0284C7] to-[#2563EB]',
    targetPage: 'kasir-checkout',
    Icon: ShieldCheck,
  },
];

export default function StoryAndProcessSections({ onNavigatePage }) {
  return (
    <div className="w-full bg-gradient-to-b from-[#F4F9FF] via-[#EBF4FF] to-[#E0EEFF] text-[#13264A]">
      {/* BAGIAN 1: PROSES KAMI */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#1D4ED8] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
            <span>Standar Perangkaian</span>
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-wide text-[#15284B] sm:text-4xl">
            PROSES KAMI
          </h2>
          <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
            Dari bahan pilihan hingga buket istimewa di tangan orang tersayang.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => {
            const StepIcon = item.Icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col items-center rounded-3xl border border-sky-200/90 bg-white/90 p-5 text-center shadow-sm transition hover:border-[#2563EB]/60 hover:shadow-xl"
              >
                <div className="relative">
                  <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-[#93C5FD]/80 bg-sky-50 shadow-md transition duration-300 group-hover:scale-105 group-hover:border-[#2563EB]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#2563EB] to-[#15284B] text-[11px] font-extrabold text-white shadow">
                    {item.step}
                  </span>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-[#1D4ED8]">
                  <StepIcon className="h-4 w-4" />
                  <h3 className="text-sm font-bold text-[#15284B]">{item.title}</h3>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BAGIAN 2: DETAIL KUALITAS STUDIO AVELORA */}
      <section className="border-t border-sky-200/80 bg-gradient-to-br from-[#DCEBFF] via-[#EAF3FF] to-[#CFE3FF] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2563EB]">
                ATELIER SHOWCASE
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#15284B] sm:text-3xl">
                Detail Kualitas Studio AVELORA
              </h2>
            </div>
            <p className="text-xs font-medium text-sky-900/75">
              Klik kartu untuk melihat standar pengerjaan &amp; layanan studio kami
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_CARDS.map((card) => {
              const CardIcon = card.Icon;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigatePage?.(card.targetPage)}
                  className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-sky-200/90 bg-white/95 p-5 text-left shadow-sm transition hover:border-[#2563EB] hover:shadow-lg"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent}`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {card.dots.map((dotClass, i) => (
                          <span key={i} className={`h-2.5 w-2.5 rounded-full ${dotClass}`} />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8] transition group-hover:bg-[#2563EB] group-hover:text-white">
                        <CardIcon className="h-3 w-3" />
                        <span>{card.badge}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#15284B] transition group-hover:text-[#1D4ED8]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.desc}</p>
                  </div>

                  <span className="mt-4 inline-flex items-center text-[11px] font-bold text-[#2563EB] group-hover:underline">
                    Lihat detail →
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}