import { LEGAL_RECORDS, NAV_ITEMS, OFFICE_ADDRESS, PageId } from '../data/travelData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#dfe3e7] bg-[#1e2226] text-[#d6dbe0]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold tracking-tight text-white">
              Fandiego Travel
            </p>
            <p className="mt-2 text-sm text-[#b4bcc4]">
              Cabang Cikarang · Bagian dari PT Wisata Hati Universal
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#b4bcc4]">
              Nyaman Perjalanannya, Tenang Ibadahnya. Mengusung prinsip Hikmat &amp;
              Harga Hemat serta pedoman 5 Pasti Umrah sejak tahun 2015.
            </p>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#9aa3ac]">
              {OFFICE_ADDRESS}
            </p>
          </div>

          {/* Navigation mirror */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#eab308] uppercase">
              Navigasi
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#c7cdd3] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legalities */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#eab308] uppercase">
              Legalitas Resmi
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              {LEGAL_RECORDS.map((record) => (
                <div
                  key={record.label}
                  className="border-b border-white/10 pb-3 last:border-b-0"
                >
                  <dt className="text-xs text-[#9aa3ac]">{record.label}</dt>
                  <dd className="mt-0.5 font-medium text-white tabular-nums">
                    {record.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9aa3ac] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Fandiego Travel Cabang Cikarang — PT Wisata Hati Universal.
          </p>
          <p>Kementerian Agama RI · PPIU U.27 Tahun 2023</p>
        </div>
      </div>
    </footer>
  );
}
