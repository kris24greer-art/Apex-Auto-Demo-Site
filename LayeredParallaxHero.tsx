import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../../data/studioData';
import { ResilientImage } from '../ResilientImage';

interface LayeredParallaxHeroProps {
  onRequestQuote: () => void;
  onViewTransformations: () => void;
}

export function LayeredParallaxHero({
  onRequestQuote,
  onViewTransformations,
}: LayeredParallaxHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [allowDepth, setAllowDepth] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAllowDepth(fine && !reduced);

    if (reduced) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 760));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!allowDepth || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const carTranslateY = allowDepth ? scrollY * 0.14 : 0;
  const carShiftX = allowDepth ? -tilt.x * 16 : 0;
  const carShiftY = allowDepth ? -tilt.y * 9 : 0;

  const headlineShiftY = allowDepth ? scrollY * 0.05 : 0;
  const specShiftX = allowDepth ? tilt.x * 11 : 0;
  const specShiftY = allowDepth ? tilt.y * 7 - scrollY * 0.05 : 0;

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[82vh] w-full flex-col justify-end overflow-hidden border-b border-white/[0.12] bg-[#101319] lg:min-h-[89vh]"
    >
      {/* Subtle architectural overhead studio light-bar hairline */}
      <div
        aria-hidden="true"
        className="studio-lightbar pointer-events-none absolute top-0 inset-x-0 z-20 h-px opacity-95"
      />

      {/* LAYER 1: Full-Bleed Guards Red 2024 Porsche 911 GT3 */}
      <div
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(${carShiftX}px, ${carTranslateY + carShiftY}px, 0) scale(1.06)`,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <ResilientImage
          src={STUDIO_IMAGES.heroBackdrop}
          alt="Guards Red 2024 Porsche 911 GT3 inside Apex Motorworks dark architectural protection bay"
          className="h-full w-full object-cover object-center brightness-[1.16] contrast-[1.03]"
          fallbackTitle="Apex Motorworks & Protection"
        />
      </div>

      {/* LAYER 2: Lightened Contrast Scrims — keeps the studio bay bright and open */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101319]/74 via-[#101319]/18 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101319]/90 via-transparent to-[#101319]/16"
      />

      {/* LAYER 3: Editorial Content Plane + Elevated Floating Commission Dossier */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-8 lg:pb-20 lg:pt-36">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div
            className="lg:col-span-7 will-change-transform"
            style={{
              transform: `translate3d(0, ${headlineShiftY}px, 0)`,
              transition: 'transform 160ms ease-out',
            }}
          >
            <p className="font-display text-xs font-semibold tracking-[0.26em] text-[#E6EBF2] uppercase">
              {STUDIO_INFO.locationLine}
            </p>

            <h1 className="mt-4 max-w-2xl font-display text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.85rem] lg:leading-[1.04] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
              Paint Protection &amp; Restoration, Perfected.
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#DCE2EC] sm:text-base drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)]">
              Bespoke Paint Protection Film, ultrasonic-mapped paint correction, and 9H SiO2
              ceramic architecture executed inside climate-controlled Medford studio bays.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#D42230] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E53240] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onViewTransformations}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/28 bg-[#181D27]/72 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors duration-150 hover:border-white/55 hover:bg-[#222836]/85 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2E8F0]"
              >
                View Before &amp; After
              </button>
            </div>
          </div>

          {/* Floating Frosted-Glass Commission Dossier */}
          <div
            className="lg:col-span-5 lg:justify-self-end will-change-transform"
            style={{
              transform: `translate3d(${specShiftX}px, ${specShiftY}px, 0)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="w-full max-w-sm rounded-xl border border-white/[0.2] bg-[#161B24]/82 p-5 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.48)]">
              <div className="flex items-center justify-between border-b border-white/[0.12] pb-3">
                <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#FF5C69] uppercase">
                  Studio Commission
                </span>
                <span className="font-mono-num text-[11px] text-[#C4CCD8]">Bay 01 · Guards Red</span>
              </div>

              <p className="mt-3.5 font-display text-base font-semibold text-white">
                2024 Porsche 911 GT3
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#C4CCD8]">
                2-Stage Paint Correction · Full-Body 8.5-Mil PPF · 9H Ceramic Architecture
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.12] pt-3.5 text-left">
                <div>
                  <p className="font-mono-num text-sm font-semibold text-white">128 µm</p>
                  <p className="text-[10px] text-[#A8B1C0]">OEM Clear</p>
                </div>
                <div>
                  <p className="font-mono-num text-sm font-semibold text-white">98 GU</p>
                  <p className="text-[10px] text-[#A8B1C0]">Mirror Gloss</p>
                </div>
                <div>
                  <p className="font-mono-num text-sm font-semibold text-white">10-Yr</p>
                  <p className="text-[10px] text-[#A8B1C0]">PPF Warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
