import { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  HERO_SLIDES,
  PASTI_UMRAH,
  PROGRAM_SHOWCASE,
  PageId,
} from '../data/travelData';
import { HeroCarousel } from '../components/HeroCarousel';
import { ResilientImage } from '../components/ResilientImage';
import { TestimonialShowcase } from '../components/TestimonialShowcase';

interface BerandaPageProps {
  onNavigate: (page: PageId, flyerId?: string) => void;
}

export function BerandaPage({ onNavigate }: BerandaPageProps) {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollPrograms = (direction: 'left' | 'right') => {
    const el = sliderRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 300);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      {/* 1. Full-bleed horizontal sliding hero showcase */}
      <HeroCarousel slides={HERO_SLIDES} onNavigate={onNavigate} />

      {/* 2. Brand Proposition & 5 Pasti Umrah */}
      <section className="border-b border-[#dfe3e7] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Fandiego Travel Cabang Cikarang · Sejak 2015
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-[#1e2226]">
                Hikmat &amp; Harga Hemat dalam Setiap Langkah Menuju Baitullah
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#596169] sm:text-base">
                Bagian dari PT Wisata Hati Universal, kami mendampingi jamaah Cikarang
                dan sekitarnya dengan bimbingan ibadah sesuai sunnah, manajemen transparan,
                serta izin resmi Kementerian Agama RI.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#596169] tabular-nums">
                <span>PPIU U.27 Tahun 2023</span>
                <span aria-hidden="true">·</span>
                <span>PIHK 91200071725830002</span>
                <span aria-hidden="true">·</span>
                <span>IATA 1533520</span>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-8 border-t border-[#dfe3e7] pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {PASTI_UMRAH.map((item) => (
              <div key={item.number}>
                <p className="text-xs font-semibold text-[#8a6200] tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-2 font-sans text-sm font-semibold text-[#1e2226]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#596169]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Horizontal sliding program gallery */}
      <section className="border-b border-[#dfe3e7] bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Program Pilihan
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-tight text-[#1e2226]">
                Umroh &amp; Wisata Halal Terkurasi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#596169]">
                Geser ke samping untuk menelusuri pilihan perjalanan ibadah reguler,
                Umroh Plus Turki, Umroh Plus Dubai, hingga wisata ramah muslim dunia.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollPrograms('left')}
                aria-label="Geser program ke kiri"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#cfd5db] bg-white text-[#1e2226] transition-colors hover:border-[#1e2226]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollPrograms('right')}
                aria-label="Geser program ke kanan"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#cfd5db] bg-white text-[#1e2226] transition-colors hover:border-[#1e2226]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Side-scrolling snap track */}
          <div
            ref={sliderRef}
            className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-color:#cfd5db_transparent] [scrollbar-width:thin]"
          >
            {PROGRAM_SHOWCASE.map((program) => (
              <article
                key={program.id}
                className="group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[#dfe3e7] bg-white transition-colors duration-200 hover:border-[#c3cad1] sm:w-[48%] lg:w-[37%]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e7eaee]">
                  <ResilientImage
                    src={program.image}
                    alt={program.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#596169]">
                    <span>{program.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{program.duration}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#1e2226]">
                    {program.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#596169]">
                    {program.summary}
                  </p>
                  <div className="mt-6 flex items-end justify-between border-t border-[#eef0f2] pt-4">
                    <div>
                      <p className="text-xs text-[#788088]">Mulai dari</p>
                      <p className="text-base font-bold text-[#1e2226] tabular-nums">
                        {program.startingPrice}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('biaya-paket', program.flyerId)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e2226] transition-colors hover:text-[#8a6200] whitespace-nowrap shrink-0"
                    >
                      <span>Lihat Flyer</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Jamaah Testimonials */}
      <TestimonialShowcase />

      {/* 5. Serene Tabungan Umroh Invitation */}
      <section className="bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid gap-10 rounded-lg border border-[#dfe3e7] bg-white p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Program Tabungan Umroh
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-semibold text-[#1e2226]">
                Mulai Menabung dari Rp 500.000 per Bulan Hingga Keberangkatan Tiba
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#596169] sm:text-base">
                Tidak harus menunggu dana terkumpul sekaligus. Persiapkan niat suci
                secara bertahap dengan rencana tabungan yang ringan dan terarah—mari
                sama sama memperjuangkan Ibadah kita lillahi ta&apos;ala.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={() => onNavigate('biaya-paket')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#eab308] px-6 py-3.5 text-sm font-semibold text-[#1e2226] transition-colors hover:bg-[#d49b12] whitespace-nowrap shrink-0"
              >
                <span>Simulasi Tabungan &amp; Biaya</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex items-center justify-center gap-2 px-2 py-2 text-sm font-medium text-[#596169] transition-colors hover:text-[#1e2226] whitespace-nowrap shrink-0"
              >
                Atau hubungi sub agen Cikarang
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
