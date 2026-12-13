import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface HeaderProps {
  onNavigateSection: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'coverage', label: 'Coverage' },
  { id: 'transformations', label: 'Work' },
  { id: 'guide', label: 'Compare & FAQ' },
  { id: 'estimator', label: 'Estimator' },
];

export function Header({ onNavigateSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 t-surface ${
        scrolled || mobileOpen
          ? 'bg-[#0a0b0d]/92 border-b border-white/[0.12] backdrop-blur-md'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        {/* Wordmark: noticeably stronger scale and weight than menu links */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-display text-[1.1875rem] font-bold tracking-[-0.025em] text-[#f4f5f3] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b] rounded-sm"
        >
          {STUDIO_INFO.wordmark}
        </a>

        {/* Single-line desktop navigation (sentence case) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="type-sm font-medium text-[#d5d8df] hover:text-[#f4f5f3] t-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b] rounded-sm py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Direct click-to-call phone + primary consultation button + mobile toggle */}
        <div className="flex items-center gap-4">
          <a
            href={STUDIO_INFO.phoneHref}
            className="hidden xl:inline-flex items-center gap-2 type-sm tabular font-medium text-[#d5d8df] hover:text-[#f4f5f3] t-surface whitespace-nowrap shrink-0"
          >
            <Phone className="h-3.5 w-3.5 text-[#e63946]" aria-hidden="true" />
            <span>{STUDIO_INFO.phone}</span>
          </a>

          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('quote');
            }}
            className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#c81e2b] px-5 py-2 type-sm font-semibold text-white hover:bg-[#a81722] t-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Book or quote
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-[#f4f5f3] hover:border-white/35 t-surface lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.1] bg-[#0a0b0d] px-5 pb-6 pt-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/[0.08]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="py-3.5 type-body font-medium text-[#f4f5f3]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={STUDIO_INFO.phoneHref}
              className="flex items-center gap-2.5 py-3.5 type-body tabular font-medium text-[#d5d8df]"
            >
              <Phone className="h-4 w-4 text-[#e63946]" aria-hidden="true" />
              <span>Call or text {STUDIO_INFO.phone}</span>
            </a>
          </nav>
          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('quote');
            }}
            className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#c81e2b] px-5 py-2.5 type-body font-semibold text-white"
          >
            Book or quote
          </a>
        </div>
      )}
    </header>
  );
}
