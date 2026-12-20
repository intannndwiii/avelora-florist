'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Flower2, Quote, Sparkles, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 'clara',
    name: 'Clara Wijaya',
    initials: 'CW',
    role: 'Buket Sayuran',
    place: 'Dharmawangsa',
    quote:
      'Unik banget pesan buket bahan dapur & sayuran pakai Kraft Vintage wrap, dikemas rapi dan langsung jadi pusat perhatian pas housewarming.',
  },
  {
    id: 'bimo',
    name: 'Bimo Santoso',
    initials: 'BS',
    role: 'Buket Uang',
    place: 'Candi Baru, Semarang',
    quote:
      'Slot rangkai uangnya rapi banget tanpa melipat uang kertasnya, dipadukan Sage Olive wrap kelihatan mewah untuk hadiah ulang tahun Mama.',
  },
  {
    id: 'tania',
    name: 'Tania Larasati',
    initials: 'TL',
    role: 'Buket Kopi & Boneka',
    place: 'Depok',
    quote:
      'Kartu ucapan wax seal-nya elegan banget! Pilihan 7 warna kertas korean wrap-nya bikin gampang menyesuaikan sama tema acara.',
  },
  {
    id: 'nadia',
    name: 'Nadia Salsabila',
    initials: 'NS',
    role: 'Custom 7 Tangkai',
    place: 'Gajahmungkur, Semarang',
    quote:
      'Suka banget bisa atur sendiri harga per tangkainya! Aku padukan Mawar Pink sama Tulip Peach pakai kertas Dusty Rose, hasilnya rapi banget.',
  },
  {
    id: 'raka',
    name: 'Raka Pratama',
    initials: 'RP',
    role: 'GoSend Instant',
    place: 'Simpang Lima, Semarang',
    quote:
      'Bayarnya tinggal scan QRIS, terus Gojek jemput dari Sultan Agung ke kantor dalam 45 menit. Bunganya masih segar dan kartu ucapannya cantik.',
  },
  {
    id: 'alya',
    name: 'Alya Maharani',
    initials: 'AM',
    role: 'Hadiah Spesial',
    place: 'Senopati',
    quote:
      'Fitur cek rute Maps & estimasi ongkir sebelum checkout ngebantu banget ngatur bujet dan waktu kirim biar pas sampai di hari istimewa.',
  },
];

const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Buket Bunga Nuansa Biru',
    category: 'Signature Fresh',
    img: '/images/bouquets/Buket Bunga Nuansa Biru.jpg',
  },
  {
    id: 'g2',
    title: 'Birthday Bouquet Edition',
    category: 'Celebration',
    img: '/images/bouquets/birthday-bouquet.jpg',
  },
  {
    id: 'g3',
    title: 'Beauty & Gift Bouquet',
    category: 'Gift Set',
    img: '/images/bouquets/beauty-bouquet.jpg',
  },
  {
    id: 'g4',
    title: 'Kitchen & Fresh Craft',
    category: 'Custom Unique',
    img: '/images/bouquets/Buket bumbu dapur.jpg',
  },
];

function TestimonialCharacterCard({ item }) {
  return (
    <div className="group relative flex w-[310px] shrink-0 flex-col justify-between rounded-tl-[38px] rounded-tr-[16px] rounded-bl-[16px] rounded-br-[38px] border border-[#7FB3FF]/80 bg-gradient-to-b from-white via-[#F8FBFF] to-[#EBF4FF] p-5 shadow-[0_10px_28px_-10px_rgba(37,99,235,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563EB] hover:shadow-[0_18px_36px_-10px_rgba(29,78,216,0.32)] sm:w-[340px]">
      {/* AKSEN PITA BIRU DI POJOK ATAS */}
      <div className="pointer-events-none absolute right-5 top-0 h-2.5 w-14 rounded-b-full bg-gradient-to-r from-[#3B82F6] via-[#2563EB] to-[#1E3A8A] opacity-85 transition-all duration-300 group-hover:w-20" />

      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white shadow-xs">
              <Quote className="h-3.5 w-3.5" />
            </span>
            <span className="rounded-full border border-sky-200 bg-sky-50/90 px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
              {item.role}
            </span>
          </div>

          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, sIdx) => (
              <Star key={sIdx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>

        <p className="mt-4 line-clamp-4 text-xs leading-relaxed text-slate-600">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      {/* KARAKTER BADGE NAMA & KOTA DI BAGIAN BAWAH */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-sky-200/70 pt-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl rounded-tr-lg rounded-bl-lg bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#15284B] text-xs font-extrabold text-white shadow-sm ring-2 ring-sky-200">
            {item.initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[#15284B]">{item.name}</p>
            <p className="truncate text-[11px] font-medium text-[#2563EB]">{item.place}</p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-100/80 px-2 py-1 text-[10px] font-semibold text-[#15284B]">
          <Flower2 className="h-3 w-3 text-[#2563EB]" />
          <span>Verified</span>
        </span>
      </div>
    </div>
  );
}

export default function TestimonialsAndGallery() {
  const [isPaused, setIsPaused] = useState(false);
  const loopedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div className="w-full overflow-hidden bg-gradient-to-b from-[#EBF4FF] via-[#F5FAFF] to-[#E2EEFF] text-[#13264A]">
      <style jsx>{`
        @keyframes aveloraMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .avelora-marquee-track {
          display: flex;
          width: max-content;
          animation: aveloraMarquee 34s linear infinite;
        }
        .avelora-marquee-track.is-paused {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION TESTIMONI BERJALAN */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563EB] shadow-2xs">
                <Sparkles className="h-3 w-3" />
                <span>CERITA PELANGGAN AVELORA</span>
              </div>
              <h2 className="mt-2.5 font-serif text-3xl font-bold text-[#15284B] sm:text-4xl">
                Testimoni Pelanggan
              </h2>
            </div>

            <p className="text-xs font-medium text-sky-900/75">
              Arahkan kursor ke kartu testimoni untuk menjeda aliran
            </p>
          </div>
        </div>

        {/* JALUR BERJALAN */}
        <div
          className="relative mt-8 w-full overflow-hidden py-3"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#EFF6FF] to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#EFF6FF] to-transparent sm:w-20" />

          <div className={`avelora-marquee-track gap-4 px-2 ${isPaused ? 'is-paused' : ''}`}>
            {loopedTestimonials.map((item, idx) => (
              <TestimonialCharacterCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION GALERI RANGKAIAN BIRU */}
      <section className="border-t border-sky-200/80 bg-gradient-to-b from-[#DCEBFF] to-[#CFE3FF] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1D4ED8]">
                <Award className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>GALERI STUDIO</span>
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#15284B]">
                Koleksi Pilihan Avelora
              </h3>
            </div>
            <p className="text-xs text-sky-900/75">
              Sentuhan wrap biru lembut &amp; komposisi rapi untuk setiap momen
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {GALLERY_ITEMS.map((gal) => (
              <motion.div
                key={gal.id}
                whileHover={{ y: -4 }}
                className="group overflow-hidden rounded-tl-[28px] rounded-tr-[14px] rounded-bl-[14px] rounded-br-[28px] border border-sky-200 bg-white shadow-sm transition hover:border-[#2563EB] hover:shadow-lg"
              >
                <div className="aspect-square w-full overflow-hidden bg-sky-50">
                  <img
                    src={gal.img}
                    alt={gal.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-bold text-[#1D4ED8]">
                    {gal.category}
                  </span>
                  <p className="mt-1.5 line-clamp-1 text-xs font-bold text-[#15284B]">
                    {gal.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}