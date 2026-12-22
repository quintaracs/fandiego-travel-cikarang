import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../data/travelData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfe3e7] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:h-20">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('beranda');
          }}
          className="font-display text-2xl font-semibold tracking-tight text-[#1e2226] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d49b12]"
        >
          Fandiego Travel
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d49b12] ${
                  isActive
                    ? 'text-[#1e2226]'
                    : 'text-[#596169] hover:text-[#1e2226]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[#eab308] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('kontak')}
            className="hidden rounded-md bg-[#1e2226] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#343a40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d49b12] whitespace-nowrap shrink-0 lg:inline-flex"
          >
            Konsultasi
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#dfe3e7] text-[#1e2226] transition-colors hover:bg-[#f4f5f6] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#dfe3e7] bg-white px-6 py-5 lg:hidden">
          <nav aria-label="Navigasi Seluler" className="flex flex-col divide-y divide-[#eef0f2]">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between py-2 text-sm font-medium ${
                    isActive ? 'text-[#1e2226]' : 'text-[#596169]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[#8a6200]">Aktif</span>
                  )}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => handleSelect('kontak')}
            className="mt-4 w-full rounded-md bg-[#eab308] px-5 py-3 text-sm font-semibold text-[#1e2226] transition-colors hover:bg-[#d49b12]"
          >
            Konsultasi Ibadah
          </button>
        </div>
      )}
    </header>
  );
}
