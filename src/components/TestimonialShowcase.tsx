import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';

const FILTERS = ['Semua', 'Umroh Reguler', 'Umroh Plus', 'Tabungan', 'Wisata Halal'] as const;
type FilterOption = (typeof FILTERS)[number];

export function TestimonialShowcase() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('Semua');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const visibleItems = useMemo(() => {
    if (selectedFilter === 'Semua') return TESTIMONIALS;
    return TESTIMONIALS.filter((item) =>
      item.program.toLowerCase().includes(selectedFilter.toLowerCase())
    );
  }, [selectedFilter]);

  const safeIndex = activeIndex < visibleItems.length ? activeIndex : 0;
  const activeItem = visibleItems[safeIndex] ?? TESTIMONIALS[0];

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedFilter]);

  useEffect(() => {
    if (isPaused || visibleItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleItems.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, visibleItems.length, safeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % visibleItems.length);
  };

  return (
    <section className="border-b border-[#dfe3e7] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-22">
        {/* Heading + interactive filter tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
              Testimoni Jamaah
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.12] font-semibold tracking-tight text-[#1e2226]">
              Cerita Ketenangan dari Jamaah Cikarang
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#f4f5f6] p-1"
            role="tablist"
            aria-label="Filter testimoni berdasarkan program"
          >
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white font-semibold text-[#1e2226] shadow-xs'
                      : 'text-[#596169] hover:text-[#1e2226]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive showcase: spotlight card + clickable selector list */}
        <div
          className="mt-10 grid gap-6 lg:grid-cols-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Active animated spotlight */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#dfe3e7] bg-[#f4f5f6] p-6 sm:p-8 lg:col-span-7">
            <div key={activeItem.id} className="animate-testimonial-enter">
              <div className="flex items-center justify-between gap-4">
                <Quote
                  className="h-6 w-6 stroke-[1.5] text-[#d49b12]"
                  aria-hidden="true"
                />
                <span className="text-xs text-[#596169] tabular-nums">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </span>
              </div>

              <blockquote className="mt-5 text-[15px] leading-[1.75] text-[#1e2226] sm:text-base">
                &ldquo;{activeItem.quote}&rdquo;
              </blockquote>

              <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-[#dfe3e7] pt-5">
                <div>
                  <p className="text-sm font-semibold text-[#1e2226]">
                    {activeItem.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#596169]">
                    {activeItem.origin} · {activeItem.program} · {activeItem.year}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {visibleItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setIsPaused((prev) => !prev)}
                      aria-label={isPaused ? 'Lanjutkan rotasi otomatis' : 'Jeda rotasi otomatis'}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#cfd5db] bg-white text-[#1e2226] transition-colors hover:border-[#1e2226]"
                    >
                      {isPaused ? (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={visibleItems.length <= 1}
                    aria-label="Testimoni sebelumnya"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#cfd5db] bg-white text-[#1e2226] transition-colors hover:border-[#1e2226] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={visibleItems.length <= 1}
                    aria-label="Testimoni berikutnya"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#cfd5db] bg-white text-[#1e2226] transition-colors hover:border-[#1e2226] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Subtle auto-advance hairline bar */}
            {visibleItems.length > 1 && (
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#dfe3e7]"
              >
                {!isPaused && (
                  <div
                    key={`${selectedFilter}-${safeIndex}`}
                    className="animate-testimonial-progress h-full w-full bg-[#eab308]"
                  />
                )}
              </div>
            )}
          </div>

          {/* Clickable jamaah selector list */}
          <div className="flex flex-col divide-y divide-[#dfe3e7] overflow-hidden rounded-lg border border-[#dfe3e7] bg-white lg:col-span-5">
            {visibleItems.map((item, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex flex-1 flex-col justify-center px-5 py-4 text-left transition-all duration-200 ${
                    isActive
                      ? 'bg-[#fcf6e4]'
                      : 'bg-white hover:translate-x-0.5 hover:bg-[#f9fafb]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#1e2226]">
                      {item.name}
                    </span>
                    <span
                      className={`text-[11px] font-medium tabular-nums transition-colors ${
                        isActive ? 'text-[#8a6200]' : 'text-[#788088]'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#596169]">
                    {item.origin} · {item.program}
                  </p>
                  <p className="mt-1.5 line-clamp-1 text-xs text-[#788088]">
                    {item.quote}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
