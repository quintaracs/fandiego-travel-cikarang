import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { PackageFlyer, PageId } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface PackageFlyerModalProps {
  flyer: PackageFlyer | null;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function PackageFlyerModal({
  flyer,
  onClose,
  onNavigate,
}: PackageFlyerModalProps) {
  useEffect(() => {
    if (!flyer) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [flyer, onClose]);

  if (!flyer) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="flyer-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#dfe3e7] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#dfe3e7] bg-white px-6 py-4">
          <div className="text-xs font-medium text-[#596169]">
            {flyer.edition} · Fandiego Travel Cikarang
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tampilan flyer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dfe3e7] text-[#1e2226] transition-colors hover:bg-[#f4f5f6]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Poster header */}
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#1e2226]">
          <ResilientImage
            src={flyer.image}
            alt={flyer.alt}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1e2226]/92 via-[#1e2226]/45 to-transparent"
          />
          <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-[#f3ca52] uppercase">
              PT Wisata Hati Universal · PPIU U.27 Tahun 2023
            </p>
            <h2
              id="flyer-modal-title"
              className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl"
            >
              {flyer.title}
            </h2>
            <p className="mt-1 text-sm text-[#e2e6ea]">{flyer.subtitle}</p>
          </div>
        </div>

        {/* Key pricing strip */}
        <div className="grid grid-cols-2 divide-y divide-[#dfe3e7] border-b border-[#dfe3e7] bg-[#f4f5f6] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="text-xs text-[#596169]">Harga Mulai</p>
            <p className="mt-1 text-lg font-bold text-[#1e2226] tabular-nums">
              {flyer.priceLabel}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#596169]">Durasi</p>
            <p className="mt-1 text-sm font-semibold text-[#1e2226]">
              {flyer.duration}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#596169]">Maskapai</p>
            <p className="mt-1 text-sm font-semibold text-[#1e2226]">
              {flyer.airline}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs text-[#596169]">Jadwal</p>
            <p className="mt-1 text-sm font-semibold text-[#1e2226]">
              {flyer.departureWindow}
            </p>
          </div>
        </div>

        {/* Poster details */}
        <div className="grid gap-8 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#1e2226]">
              Fasilitas Termasuk Paket
            </h3>
            <ul className="mt-4 space-y-2.5">
              {flyer.includes.map((inc) => (
                <li
                  key={inc}
                  className="flex items-start gap-2.5 text-sm text-[#495057]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#d49b12]"
                    aria-hidden="true"
                  />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-[#1e2226]">
              Gambaran Perjalanan
            </h3>
            <ol className="mt-4 space-y-3 border-t border-[#dfe3e7] pt-3">
              {flyer.itineraryBrief.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-3 border-b border-[#eef0f2] pb-3 text-sm text-[#495057] last:border-b-0"
                >
                  <span className="text-xs font-semibold text-[#8a6200] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#dfe3e7] bg-[#f4f5f6] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <p className="text-xs text-[#596169]">{flyer.priceNote}</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#cfd5db] bg-white px-4 py-2.5 text-sm font-medium text-[#1e2226] transition-colors hover:bg-[#eef0f2]"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('kontak');
              }}
              className="inline-flex items-center gap-2 rounded-md bg-[#eab308] px-5 py-2.5 text-sm font-semibold text-[#1e2226] transition-colors hover:bg-[#d49b12]"
            >
              <span>Daftar / Tanya Agen</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
