import { STUDIO_INFO } from '../data/studioData';

interface FooterProps {
  onNavigateSection: (id: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.1] bg-[#0a0b0d] text-[#a6acb8]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center">
        <div>
          <p className="font-display text-base font-bold tracking-[-0.02em] text-[#f4f5f3]">
            {STUDIO_INFO.name}
          </p>
          <p className="mt-2 type-sm">
            {STUDIO_INFO.address}, {STUDIO_INFO.phone}, {STUDIO_INFO.email}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 type-sm">
          {[
            { id: 'coverage', label: 'Coverage' },
            { id: 'transformations', label: 'Work' },
            { id: 'guide', label: 'Compare & FAQ' },
            { id: 'estimator', label: 'Estimator' },
            { id: 'quote', label: 'Book or quote' },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(link.id);
              }}
              className="text-[#a6acb8] hover:text-[#f4f5f3] t-surface"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
