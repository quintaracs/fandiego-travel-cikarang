import { ArrowRight, MapPin } from 'lucide-react';
import {
  IMAGES,
  LAYANAN_UNGGULAN,
  LEGAL_RECORDS,
  OFFICE_ADDRESS,
  PageId,
  TEAM_MEMBERS,
} from '../data/travelData';
import { ResilientImage } from '../components/ResilientImage';

interface TentangKamiPageProps {
  onNavigate: (page: PageId) => void;
}

export function TentangKamiPage({ onNavigate }: TentangKamiPageProps) {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#dfe3e7] bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Tentang Kami · PT Wisata Hati Universal
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#1e2226]">
                Fandiego Travel Cabang Cikarang
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#495057] sm:text-base">
                Fandiego Travel Cabang Cikarang adalah bagian dari PT Wisata Hati
                Universal, biro perjalanan ibadah Umrah, Haji Plus, dan wisata halal
                resmi yang telah berpengalaman mendampingi jemaah sejak tahun 2015.
                Hadir lebih dekat di kawasan Cikarang Selatan, Kab. Bekasi, kami siap
                menjadi mitra tepercaya bagi masyarakat Cikarang dan sekitarnya dalam
                merencanakan perjalanan spiritual ke Tanah Suci dengan tenang dan nyaman.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#495057] sm:text-base">
                Mengusung prinsip &ldquo;Hikmat &amp; Harga Hemat&rdquo; serta pedoman 5
                Pasti Umrah, kami memadukan bimbingan ibadah yang sesuai sunnah dengan
                manajemen perjalanan yang profesional dan transparan. Seluruh layanan
                kami didukung oleh legalitas resmi dari Kementerian Agama RI (Izin PPIU
                U.27 Tahun 2023 dan PIHK 91200071725830002) serta keanggotaan IATA,
                sehingga keamanan dan kepastian keberangkatan jemaah selalu terjaga.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#dfe3e7] bg-[#e7eaee]">
                <ResilientImage
                  src={IMAGES.umrohNabawi}
                  alt="Pelataran Masjid Nabawi di Madinah"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[#596169]">
                Melayani perjalanan ibadah Umrah, Haji Plus &amp; Wisata Halal sejak 2015.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Legalitas Resmi */}
      <section className="border-b border-[#dfe3e7] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Legalitas Resmi
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226] sm:text-4xl">
                Berizin Resmi Penyelenggara Umrah &amp; Haji Khusus
              </h2>
            </div>
            <p className="text-xs text-[#596169]">PT Wisata Hati Universal</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LEGAL_RECORDS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[#dfe3e7] bg-[#f4f5f6] p-6"
              >
                <p className="text-xs font-semibold text-[#8a6200]">{item.label}</p>
                <p className="mt-3 font-sans text-xl font-bold text-[#1e2226] tabular-nums sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#596169]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Layanan Unggulan */}
      <section className="border-b border-[#dfe3e7] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
              Layanan Unggulan Kami
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226] sm:text-4xl">
              Pendampingan Terstruktur dari Niat Hingga Kembali ke Tanah Air
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#dfe3e7] border-t border-b border-[#dfe3e7]">
            {LAYANAN_UNGGULAN.map((service) => (
              <div
                key={service.number}
                className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <span className="text-sm font-semibold text-[#8a6200] tabular-nums md:col-span-1">
                  {service.number}.
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#1e2226] md:col-span-4">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#596169] md:col-span-7 sm:text-base">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="border-b border-[#dfe3e7] bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Tim Cabang Cikarang
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226] sm:text-4xl">
                Tim Pendamping Jamaah
              </h2>
            </div>
            <p className="text-xs text-[#596169]">
              Siap melayani konsultasi langsung maupun daring
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="flex flex-col rounded-lg border border-[#dfe3e7] bg-white p-6"
              >
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fcf6e4] font-display text-xl font-semibold text-[#8a6200]"
                >
                  {member.initials}
                </div>
                <h3 className="mt-5 font-sans text-base font-semibold text-[#1e2226]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#596169]">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Office */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-8 rounded-lg border border-[#dfe3e7] bg-[#f4f5f6] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Kunjungi Kantor Cabang Cikarang
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226]">
                Nyaman Perjalanannya, Tenang Ibadahnya
              </h2>
              <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#495057] sm:text-base">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#d49b12]"
                  aria-hidden="true"
                />
                <span>{OFFICE_ADDRESS}</span>
              </p>
              <p className="mt-4 text-sm text-[#596169]">
                Mari wujudkan langkah menuju Baitullah bersama Fandiego Travel Cikarang.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="inline-flex items-center gap-2 rounded-md bg-[#eab308] px-6 py-3 text-sm font-semibold text-[#1e2226] transition-colors hover:bg-[#d49b12] whitespace-nowrap shrink-0"
              >
                <span>Hubungi Kantor &amp; Agen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
