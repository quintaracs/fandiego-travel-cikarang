import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Eye } from 'lucide-react';
import {
  DEPARTURE_SCHEDULES,
  PACKAGE_FLYERS,
  PackageFlyer,
  PageId,
} from '../data/travelData';
import { ResilientImage } from '../components/ResilientImage';
import { PackageFlyerModal } from '../components/PackageFlyerModal';

interface BiayaPaketPageProps {
  onNavigate: (page: PageId) => void;
  initialFlyerId?: string;
  onClearInitialFlyer?: () => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export function BiayaPaketPage({
  onNavigate,
  initialFlyerId,
  onClearInitialFlyer,
}: BiayaPaketPageProps) {
  const [selectedFlyer, setSelectedFlyer] = useState<PackageFlyer | null>(null);
  const [monthFilter, setMonthFilter] = useState<string>('Semua');
  const [airlineFilter, setAirlineFilter] = useState<string>('Semua');

  // Interactive Tabungan Umroh calculator state
  const [monthlySaving, setMonthlySaving] = useState<number>(1000000);
  const [targetPackageId, setTargetPackageId] = useState<string>('flyer-reguler');

  useEffect(() => {
    if (initialFlyerId) {
      const matched = PACKAGE_FLYERS.find((f) => f.id === initialFlyerId);
      if (matched) {
        setSelectedFlyer(matched);
      }
      onClearInitialFlyer?.();
    }
  }, [initialFlyerId, onClearInitialFlyer]);

  const months = useMemo(
    () => ['Semua', ...Array.from(new Set(DEPARTURE_SCHEDULES.map((d) => d.month)))],
    []
  );

  const airlines = useMemo(
    () => ['Semua', ...Array.from(new Set(DEPARTURE_SCHEDULES.map((d) => d.airline)))],
    []
  );

  const filteredDepartures = useMemo(() => {
    return DEPARTURE_SCHEDULES.filter((item) => {
      const matchesMonth = monthFilter === 'Semua' || item.month === monthFilter;
      const matchesAirline = airlineFilter === 'Semua' || item.airline === airlineFilter;
      return matchesMonth && matchesAirline;
    });
  }, [monthFilter, airlineFilter]);

  const targetPackage = useMemo(
    () =>
      PACKAGE_FLYERS.find((f) => f.id === targetPackageId) ?? PACKAGE_FLYERS[0],
    [targetPackageId]
  );

  const dpAmount = 3000000;
  const monthsToDp = Math.ceil(dpAmount / monthlySaving);
  const monthsToFull = Math.ceil(targetPackage.priceValue / monthlySaving);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#dfe3e7] bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
            Biaya Paket &amp; Jadwal Keberangkatan
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] font-semibold tracking-tight text-[#1e2226]">
            Transparansi Harga untuk Perjalanan Tenang &amp; Berkesan
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#596169] sm:text-base">
            Temukan flyer resmi untuk Paket Umroh Reguler, Paket Umroh Plus, dan
            Paket Wisata Halal. Tersedia jadwal keberangkatan berdasarkan bulan serta
            maskapai, lengkap dengan program Tabungan Umroh mulai Rp 500.000/bulan.
          </p>
        </div>
      </section>

      {/* 3 Package Flyers */}
      <section className="border-b border-[#dfe3e7] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Flyer Resmi 3 Program Utama
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226] sm:text-4xl">
                Pilih Paket Sesuai Rencana Ibadah
              </h2>
            </div>
            <p className="text-xs text-[#596169]">
              Klik &ldquo;Lihat Detail Flyer&rdquo; untuk membaca rincian fasilitas &amp; jadwal.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {PACKAGE_FLYERS.map((flyer) => (
              <article
                key={flyer.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#dfe3e7] bg-white transition-colors duration-200 hover:border-[#b9c1c9]"
              >
                {/* Flyer Poster Masthead */}
                <div className="flex items-center justify-between border-b border-[#dfe3e7] bg-[#1e2226] px-5 py-3 text-white">
                  <span className="text-xs font-semibold tracking-wider text-[#f3ca52]">
                    {flyer.edition}
                  </span>
                  <span className="text-xs text-[#c7cdd3]">Fandiego Travel</span>
                </div>

                {/* Flyer Visual Banner */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e7eaee]">
                  <ResilientImage
                    src={flyer.image}
                    alt={flyer.alt}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  />
                  <div className="absolute right-0 bottom-0 left-0 p-5">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {flyer.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#e2e6ea]">{flyer.subtitle}</p>
                  </div>
                </div>

                {/* Flyer Price Band */}
                <div className="border-b border-[#dfe3e7] bg-[#fcf6e4] px-5 py-4">
                  <p className="text-xs font-medium text-[#8a6200]">Harga Mulai</p>
                  <p className="mt-0.5 font-sans text-2xl font-bold text-[#1e2226] tabular-nums">
                    {flyer.priceLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#596169] tabular-nums">
                    {flyer.priceNote}
                  </p>
                </div>

                {/* Flyer Specs */}
                <div className="flex flex-1 flex-col p-5">
                  <dl className="space-y-2 border-b border-[#eef0f2] pb-4 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#596169]">Durasi</dt>
                      <dd className="font-medium text-[#1e2226]">{flyer.duration}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#596169]">Maskapai</dt>
                      <dd className="text-right font-medium text-[#1e2226]">
                        {flyer.airline}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#596169]">Keberangkatan</dt>
                      <dd className="text-right font-medium text-[#1e2226]">
                        {flyer.departureWindow}
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-4 flex-1 space-y-2.5">
                    {flyer.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#495057]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d49b12]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedFlyer(flyer)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1e2226] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#343a40]"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>Lihat Detail Flyer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('kontak')}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#dfe3e7] px-4 py-2.5 text-xs font-semibold text-[#1e2226] transition-colors hover:bg-[#f4f5f6]"
                    >
                      <span>Tanya Ketersediaan Kursi</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs leading-relaxed text-[#596169]">
            *Harga, jadwal, dan maskapai dapat menyesuaikan kurs valuta asing USD serta
            kebijakan penyedia layanan. Ketentuan lengkap tercantum pada halaman{' '}
            <button
              type="button"
              onClick={() => onNavigate('syarat-ketentuan')}
              className="font-semibold text-[#1e2226] underline underline-offset-4 hover:text-[#8a6200]"
            >
              Syarat &amp; Ketentuan
            </button>
            .
          </p>
        </div>
      </section>

      {/* Filterable Departures by Month & Airline */}
      <section className="border-b border-[#dfe3e7] bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
              Jadwal Keberangkatan Lainnya
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226] sm:text-4xl">
              Pilihan Berdasarkan Bulan &amp; Maskapai
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#596169]">
              Saring daftar keberangkatan dari Jakarta (CGK) sesuai bulan rencana
              cuti maupun maskapai favorit Anda.
            </p>
          </div>

          {/* Interactive Filters */}
          <div className="mt-8 flex flex-col gap-5 rounded-lg border border-[#dfe3e7] bg-white p-5 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-[#596169]">Filter Bulan</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {months.map((month) => {
                  const active = monthFilter === month;
                  return (
                    <button
                      key={month}
                      type="button"
                      onClick={() => setMonthFilter(month)}
                      className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#eab308] font-semibold text-[#1e2226]'
                          : 'bg-[#f4f5f6] text-[#495057] hover:bg-[#e5e8eb]'
                      }`}
                    >
                      {month}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#eef0f2] pt-4">
              <p className="text-xs font-semibold text-[#596169]">Filter Maskapai</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {airlines.map((airline) => {
                  const active = airlineFilter === airline;
                  return (
                    <button
                      key={airline}
                      type="button"
                      onClick={() => setAirlineFilter(airline)}
                      className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1e2226] text-white'
                          : 'bg-[#f4f5f6] text-[#495057] hover:bg-[#e5e8eb]'
                      }`}
                    >
                      {airline}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tabular schedule */}
          <div className="mt-6 overflow-x-auto rounded-lg border border-[#dfe3e7] bg-white">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-[#dfe3e7] bg-[#f4f5f6] text-xs font-semibold text-[#596169]">
                <tr>
                  <th className="px-5 py-3.5">Tanggal</th>
                  <th className="px-5 py-3.5">Program</th>
                  <th className="px-5 py-3.5">Maskapai</th>
                  <th className="px-5 py-3.5">Durasi</th>
                  <th className="px-5 py-3.5">Harga Mulai</th>
                  <th className="px-5 py-3.5">Ketersediaan</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef0f2]">
                {filteredDepartures.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-sm text-[#596169]">
                      Tidak ada jadwal untuk kombinasi bulan dan maskapai ini.{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setMonthFilter('Semua');
                          setAirlineFilter('Semua');
                        }}
                        className="font-semibold text-[#1e2226] underline underline-offset-4"
                      >
                        Reset filter
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredDepartures.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-[#f9fafb]"
                    >
                      <td className="px-5 py-4 text-xs font-medium text-[#1e2226] tabular-nums whitespace-nowrap">
                        {row.dateRange}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-[#1e2226]">{row.program}</p>
                        <p className="text-xs text-[#788088]">{row.category}</p>
                      </td>
                      <td className="px-5 py-4 text-xs text-[#495057] whitespace-nowrap">
                        {row.airline}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#495057] tabular-nums whitespace-nowrap">
                        {row.duration}
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-[#1e2226] tabular-nums whitespace-nowrap">
                        {row.price}
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-[#495057] whitespace-nowrap">
                        {row.seatStatus}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onNavigate('kontak')}
                          className="text-xs font-semibold text-[#8a6200] transition-colors hover:text-[#1e2226]"
                        >
                          Pesan / Tanya
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Program Tabungan Umroh */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                Program Tabungan Umroh
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226] sm:text-4xl">
                Wujudkan Niat Ibadah Mulai Rp 500.000 per Bulan
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#495057] sm:text-base">
                Bagi calon jamaah yang ingin menabung terlebih dahulu sebelum
                keberangkatan tiba, Fandiego Travel Cabang Cikarang menyediakan
                pendampingan rencana tabungan umroh yang ringan, fleksibel, dan
                tercatat rapi.
              </p>
              <p className="mt-4 font-display text-2xl font-medium italic text-[#1e2226]">
                &ldquo;Mari sama sama memperjuangkan Ibadah kita lillahi ta&apos;ala.&rdquo;
              </p>

              <ul className="mt-8 space-y-3 border-t border-[#dfe3e7] pt-6 text-sm text-[#495057]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d49b12]" aria-hidden="true" />
                  <span>Setoran ringan mulai dari Rp 500.000/bulan tanpa denda keterlambatan.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d49b12]" aria-hidden="true" />
                  <span>Saldo tercatat jelas dan dapat langsung dikonversi ke DP Rp 3.000.000 untuk mengunci jadwal.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d49b12]" aria-hidden="true" />
                  <span>Bebas memilih program Umroh Reguler, Umroh Plus, maupun keberangkatan keluarga.</span>
                </li>
              </ul>
            </div>

            {/* Interactive Tabungan Simulator */}
            <div className="rounded-lg border border-[#dfe3e7] bg-[#f4f5f6] p-6 sm:p-8 lg:col-span-6">
              <h3 className="font-sans text-base font-semibold text-[#1e2226]">
                Simulasi Rencana Tabungan Umroh
              </h3>
              <p className="mt-1 text-xs text-[#596169]">
                Perkiraan durasi tabungan menuju DP dan pelunasan paket.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="target-package"
                    className="block text-xs font-semibold text-[#1e2226]"
                  >
                    Pilih Target Paket
                  </label>
                  <select
                    id="target-package"
                    value={targetPackageId}
                    onChange={(e) => setTargetPackageId(e.target.value)}
                    className="mt-2 w-full rounded-md border border-[#cfd5db] bg-white px-3.5 py-2.5 text-sm text-[#1e2226] focus:border-[#d49b12] focus:outline-none"
                  >
                    {PACKAGE_FLYERS.map((flyer) => (
                      <option key={flyer.id} value={flyer.id}>
                        {flyer.title} — {flyer.priceLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="monthly-saving"
                      className="text-xs font-semibold text-[#1e2226]"
                    >
                      Setoran per Bulan
                    </label>
                    <span className="text-base font-bold text-[#1e2226] tabular-nums">
                      {formatRupiah(monthlySaving)}
                    </span>
                  </div>
                  <input
                    id="monthly-saving"
                    type="range"
                    min={500000}
                    max={5000000}
                    step={250000}
                    value={monthlySaving}
                    onChange={(e) => setMonthlySaving(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#cfd5db] accent-[#d49b12]"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-[#596169] tabular-nums">
                    <span>Rp 500.000</span>
                    <span>Rp 2.500.000</span>
                    <span>Rp 5.000.000</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-[#dfe3e7] pt-5">
                  <div className="rounded-md border border-[#dfe3e7] bg-white p-4">
                    <p className="text-xs text-[#596169]">Estimasi Capai DP</p>
                    <p className="mt-1 font-sans text-xl font-bold text-[#1e2226] tabular-nums">
                      {monthsToDp} Bulan
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#788088] tabular-nums">
                      Target DP Rp 3.000.000
                    </p>
                  </div>
                  <div className="rounded-md border border-[#dfe3e7] bg-white p-4">
                    <p className="text-xs text-[#596169]">Estimasi Lunas</p>
                    <p className="mt-1 font-sans text-xl font-bold text-[#1e2226] tabular-nums">
                      {monthsToFull} Bulan
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#788088] tabular-nums">
                      {targetPackage.priceLabel}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#eab308] px-5 py-3 text-sm font-semibold text-[#1e2226] transition-colors hover:bg-[#d49b12]"
                >
                  <span>Mulai Daftar Tabungan Umroh</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PackageFlyerModal
        flyer={selectedFlyer}
        onClose={() => setSelectedFlyer(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
