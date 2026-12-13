import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';

interface HeroProps {
  onBookConsultation: () => void;
}

const HEADLINE_LINES = [
  ['Finish', 'that'],
  ['outlasts', 'the', 'road.'],
];

export function Hero({ onBookConsultation }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 720));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-[#0a0b0d]"
    >
      {/* Full-bleed architectural Guards Red 911 GT3 studio photography from y = 0 */}
      <div
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.12}px, 0) scale(1.04)`,
        }}
      >
        <img
          src={STUDIO_IMAGES.hero}
          alt="Guards Red 2024 Porsche 911 GT3 gleaming inside the dark honed-concrete Medford detailing bay"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[72%_58%] sm:object-[64%_55%]"
        />
      </div>

      {/* Targeted directional contrast gradients leaving the GT3 bright and unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0b0d]/88 via-[#0a0b0d]/42 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0b0d]/95 via-[#0a0b0d]/48 to-[#0a0b0d]/24 sm:via-transparent"
      />

      {/* Monumental Display Composition anchored cleanly in the open left clearing */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
        <div className="max-w-xl lg:max-w-[33rem]">
          <h1 className="font-display text-[clamp(2.9rem,5.2vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[#f4f5f3]">
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.map((word, wordIdx) => {
                  const delayMs = (lineIdx * 2 + wordIdx) * 65;
                  return (
                    <span
                      key={`${lineIdx}-${wordIdx}`}
                      className="hero-word mr-[0.22em] last:mr-0"
                      style={{ animationDelay: `${delayMs}ms` }}
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="hero-sub-enter mt-6 max-w-[40ch] type-body text-[#e2e5eb]">
            Custom-patterned paint protection film, ultrasonic clearcoat correction, and
            infrared-cured ceramic coating inside climate-controlled Medford bays.
          </p>

          <div className="hero-cta-enter mt-9">
            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#c81e2b] px-7 py-3 type-body font-semibold text-white hover:bg-[#a81722] t-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <span>Request an estimate</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
