import { Flower2, Heart, Sparkles } from 'lucide-react';

const PROCESS_STEPS = [
  {
    no: '01',
    title: 'Pilih Bahan',
    desc: 'Bunga segar harian, uang pelindung rapi, snack, cokelat, boneka, hingga skincare pilihan.',
    img: '/images/bouquets/flower-bouquet.jpg',
  },
  {
    no: '02',
    title: 'Rangkai & Padukan',
    desc: 'Dirangkai langsung oleh florist berpengalaman dengan komposisi warna harmonis.',
    img: '/images/bouquets/money-bouquet.jpg',
  },
  {
    no: '03',
    title: 'Wrap & Pita',
    desc: 'Dibalut Korean matte wrap premium dengan pita satin serta kartu ucapan personal.',
    img: '/images/bouquets/graduation-bouquet.jpg',
  },
  {
    no: '04',
    title: 'Kirim Hangat',
    desc: 'Dikemas aman dan dikirim cepat via GoSend Instant / Same-Day ke tangan penerima.',
    img: '/images/bouquets/birthday-bouquet.jpg',
  },
];

export default function StoryAndProcessSections({ onNavigatePage }) {
  return (
    <>
      {/* SECTION 2: Full-Bleed Brand Story Banner + 4 Stats */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white">
        <img
          src="/images/bouquets/flower-bouquet.jpg"
          alt="AVELORA Studio"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
          <p className="font-display text-xl italic text-[#E2E8F0]">Avelora</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold leading-tight sm:text-5xl">
            Setiap Rangkaian Merajut Cerita Istimewa
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            Dari studio kami di Kemang, Jakarta Selatan, kami memadukan bunga segar pilihan dengan
            beragam gift kreatif—mulai dari uang, snack, boneka, hingga skincare.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePage('catalog')}
              className="rounded-full bg-[#F8FAFC] px-6 py-2.5 text-xs font-extrabold text-[#0F172A] shadow-md transition hover:bg-[#F43F5E]"
            >
              Lihat Katalog
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('builder')}
              className="rounded-full bg-[#1E3A8A] px-6 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:bg-[#2563EB]"
            >
              Rangkai Custom 3D
            </button>
          </div>
        </div>

        {/* 4 Stats Strip */}
        <div className="relative border-t border-white/15 bg-[#F8FAFC] text-[#0F172A]">
          <div className="mx-auto grid max-w-5xl grid-cols-2 divide-x divide-[#E2E8F0] py-8 text-center sm:grid-cols-4">
            {[
              { val: '10+', label: 'Kategori Buket' },
              { val: '100%', label: 'Bunga & Bahan Segar' },
              { val: '12K+', label: 'Buket Terkirim', highlight: true },
              { val: '2022', label: 'Berdiri di Jakarta' },
            ].map((st) => (
              <div key={st.label} className="px-4 py-2">
                <p
                  className={`font-display text-3xl font-extrabold ${
                    st.highlight ? 'text-[#1E3A8A]' : 'text-[#0F172A]'
                  }`}
                >
                  {st.val}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#0F172A]/70">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Cerita Kami Collage + Value Cards */}
      <section className="bg-[#F8FAFC] py-16 text-center text-[#0F172A]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#1E3A8A]">
            KISAH STUDIO AVELORA
          </p>
          <h2 className="font-display mt-1 text-3xl font-extrabold sm:text-4xl">
            Selamat Datang di <span className="italic text-[#1E3A8A]">Cerita Kami</span>
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              '/images/bouquets/flower-bouquet.jpg',
              '/images/bouquets/beauty-bouquet.jpg',
              '/images/bouquets/chocolate-bouquet.jpg',
            ].map((img, idx) => (
              <img
                key={img}
                src={img}
                alt={`Studio AVELORA ${idx + 1}`}
                className={`h-52 w-full rounded-2xl border-4 border-white object-cover shadow-lg ${
                  idx === 0 ? 'sm:-rotate-2' : idx === 2 ? 'sm:rotate-2' : ''
                }`}
              />
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-[#0F172A]/85">
            Lahir dari keyakinan bahwa <strong>“Semua Bisa Dibuketkan”</strong>, AVELORA
            menghadirkan hadiah personal yang memadukan estetika floral modern dengan item favorit
            penerima.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            {[
              { icon: Flower2, title: '100% Bahan Segar', desc: 'Sortir harian untuk bunga segar dan material wrap premium.' },
              { icon: Sparkles, title: 'Dirangkai Tiap Hari', desc: 'Setiap buket dirangkai sesuai pesanan agar tiba dalam kondisi terbaik.' },
              { icon: Heart, title: 'Pelayanan Hangat', desc: 'Tersedia konsultasi desain custom & pengiriman GoSend Same-Day.' },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-3xl border border-[#E2E8F0] bg-[#F1F5F9]/70 p-6"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-[#0F172A]">{v.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A]/70">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: PROSES KAMI (Warm Cream #F7F3EE) */}
      <section
        className="bg-[#F7F3EE] py-16 text-center text-[#1B2432]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(180, 155, 130, 0.12) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-wide text-[#1B2432] sm:text-4xl">
            PROSES KAMI
          </h2>
          <p className="mt-2 text-xs text-[#5C5650]">
            Dari bahan pilihan hingga buket istimewa di tangan orang tersayang.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((st) => (
              <div key={st.no} className="flex flex-col items-center">
                <div className="relative">
                  <img
                    src={st.img}
                    alt={st.title}
                    className="h-32 w-32 rounded-full border-4 border-[#C87D7B] object-cover shadow-md"
                  />
                  <span className="absolute -bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#C87D7B] text-xs font-extrabold text-white ring-2 ring-[#F7F3EE]">
                    {st.no}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-[#1B2432]">{st.title}</h3>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#5C5650]">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}