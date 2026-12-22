import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId, TERMS_SECTIONS } from '../data/travelData';

interface SyaratKetentuanPageProps {
  onNavigate: (page: PageId) => void;
}

export function SyaratKetentuanPage({ onNavigate }: SyaratKetentuanPageProps) {
  const [activeCode, setActiveCode] = useState<string>('A');

  const scrollToSection = (code: string) => {
    setActiveCode(code);
    const el = document.getElementById(`ketentuan-${code}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#dfe3e7] bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
            Ketentuan Resmi · PT Wisata Hati Universal
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] font-semibold tracking-tight text-[#1e2226]">
            Syarat &amp; Ketentuan
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#596169] sm:text-base">
            Mohon membaca dengan saksama seluruh ketentuan pendaftaran, pembayaran,
            pembatalan, paspor, serta visa sebelum melakukan pemesanan bersama Fandiego
            Travel Cabang Cikarang.
          </p>
        </div>
      </section>

      {/* Mobile horizontal jump links */}
      <div className="sticky top-16 z-20 border-b border-[#dfe3e7] bg-white/95 px-6 py-3 backdrop-blur-sm lg:hidden">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {TERMS_SECTIONS.map((section) => (
            <button
              key={section.code}
              type="button"
              onClick={() => scrollToSection(section.code)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                activeCode === section.code
                  ? 'bg-[#eab308] font-semibold text-[#1e2226]'
                  : 'bg-[#f4f5f6] text-[#495057]'
              }`}
            >
              {section.code}. {section.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main editorial layout */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 rounded-lg border border-[#dfe3e7] bg-[#f4f5f6] p-6">
                <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                  Daftar Bagian
                </p>
                <nav aria-label="Daftar Isi Syarat dan Ketentuan" className="mt-4">
                  <ul className="space-y-1.5">
                    {TERMS_SECTIONS.map((section) => {
                      const active = activeCode === section.code;
                      return (
                        <li key={section.code}>
                          <button
                            type="button"
                            onClick={() => scrollToSection(section.code)}
                            className={`flex w-full items-baseline gap-2.5 rounded-md px-3 py-2 text-left text-xs transition-colors ${
                              active
                                ? 'bg-white font-semibold text-[#1e2226]'
                                : 'text-[#596169] hover:bg-white/60 hover:text-[#1e2226]'
                            }`}
                          >
                            <span className="font-semibold text-[#8a6200]">
                              {section.code}.
                            </span>
                            <span>{section.title}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Clauses A through H */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#dfe3e7] border-t border-b border-[#dfe3e7]">
                {TERMS_SECTIONS.map((section) => (
                  <article
                    key={section.code}
                    id={`ketentuan-${section.code}`}
                    className="scroll-mt-32 py-10 first:pt-2"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-semibold text-[#8a6200]">
                        {section.code}.
                      </span>
                      <h2 className="font-display text-2xl font-semibold text-[#1e2226] sm:text-3xl">
                        {section.title}
                      </h2>
                    </div>

                    <ol className="mt-5 space-y-3.5 pl-1">
                      {section.items.map((item, idx) => (
                        <li
                          key={`${section.code}-${idx}`}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#495057] sm:text-[15px]"
                        >
                          <span className="mt-0.5 text-xs font-semibold text-[#788088] tabular-nums shrink-0">
                            {idx + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </article>
                ))}
              </div>

              {/* Footer confirmation callout */}
              <div className="mt-12 flex flex-col justify-between gap-6 rounded-lg border border-[#dfe3e7] bg-[#f4f5f6] p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1e2226]">
                    Ada pertanyaan mengenai ketentuan di atas?
                  </h3>
                  <p className="mt-1 text-sm text-[#596169]">
                    Tim admin dan sub agen Cikarang siap menjelaskan secara rinci sebelum
                    Anda melakukan pendaftaran.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#eab308] px-5 py-3 text-sm font-semibold text-[#1e2226] transition-colors hover:bg-[#d49b12] whitespace-nowrap shrink-0"
                >
                  <span>Hubungi Admin</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
