import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HeroSlide, PageId } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface HeroCarouselProps {
  slides: HeroSlide[];
  onNavigate: (page: PageId, flyerId?: string) => void;
}

export function HeroCarousel({ slides, onNavigate }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const total = slides.length;

  const goToSlide = (index: number) => {
    const normalized = ((index % total) + total) % total;
    setActiveIndex(normalized);
  };

  const handlePrev = () => goToSlide(activeIndex - 1);
  const handleNext = () => goToSlide(activeIndex + 1);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  const formatIndex = (num: number) => String(num + 1).padStart(2, '0');

  return (
    <section
      aria-label="Sorotan Program Umroh dan Wisata Halal"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full overflow-hidden bg-[#1e2226] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eab308]"
    >
      {/* Horizontal sliding track */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative aspect-[4/5] max-h-[780px] min-h-[520px] w-full select-none sm:aspect-[16/10] lg:aspect-[16/8.2]"
      >
        <div
          className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="relative h-full w-full shrink-0"
              aria-hidden={index !== activeIndex}
            >
              <ResilientImage
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover object-center"
              />
              {/* Measured scrim for crisp WCAG AA contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/40 to-black/15"
              />

              {/* Slide copy anchored cleanly */}
              <div className="absolute inset-0 mx-auto flex max-w-6xl flex-col justify-end px-6 pb-24 sm:pb-28 md:pb-32">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-wider text-[#f3ca52] sm:text-sm">
                    {slide.kicker} · Fandiego Travel Cikarang
                  </p>
                  <h1 className="mt-3 font-display text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.06] font-semibold tracking-tight text-white">
                    {slide.title}
                  </h1>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#e6eaee] sm:text-base">
                    {slide.subtitle}
                  </p>
                  <p className="mt-4 text-xs font-medium text-[#d2d7dc] tabular-nums sm:text-sm">
                    {slide.meta}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      tabIndex={index === activeIndex ? 0 : -1}
                      onClick={() => onNavigate(slide.targetPage, slide.targetFlyerId)}
                      className="inline-flex items-center gap-2 rounded-md bg-[#eab308] px-6 py-3 text-sm font-semibold text-[#1e2226] transition-colors duration-200 hover:bg-[#facc15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom control bar inside carousel */}
        <div className="absolute right-0 bottom-0 left-0 border-t border-white/15 bg-black/35 backdrop-blur-[2px]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 sm:py-4">
            {/* Numeric counter + clickable segment indicators */}
            <div className="flex items-center gap-4 sm:gap-6">
              <span className="text-xs font-semibold tracking-wider text-white tabular-nums sm:text-sm">
                {formatIndex(activeIndex)}{' '}
                <span className="text-white/50">/ {formatIndex(total - 1)}</span>
              </span>

              <div className="hidden items-center gap-2 sm:flex" role="tablist" aria-label="Pilih slide">
                {slides.map((slide, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Slide ${idx + 1}: ${slide.kicker}`}
                      onClick={() => goToSlide(idx)}
                      className="group flex h-8 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-[#eab308]"
                    >
                      <span
                        className={`block h-[2px] transition-all duration-300 ${
                          active
                            ? 'w-10 bg-[#eab308]'
                            : 'w-5 bg-white/40 group-hover:bg-white/75'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <span className="hidden truncate text-xs text-white/75 lg:inline">
                {slides[activeIndex].kicker}
              </span>
            </div>

            {/* Playback & Prev/Next buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Putar transisi otomatis' : 'Jeda transisi otomatis'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                {isPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Slide sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Slide berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
