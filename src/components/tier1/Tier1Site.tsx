import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  APEX_PROCESS_STEPS,
  CLIENT_REVIEWS,
  HOME_PILLARS,
  SERVICE_PILLARS,
  STUDIO_IMAGES,
  STUDIO_INFO,
  TRANSFORMATION_CASES,
  type ServicePillarId,
  type Tier1Tab,
} from '../../data/studioData';
import { ResilientImage } from '../ResilientImage';

interface Tier1SiteProps {
  activeTab: Tier1Tab;
  onTabChange: (tab: Tier1Tab) => void;
  onPreviewTier2: () => void;
}

const NAV_ITEMS: { id: Tier1Tab; label: string; shortLabel: string }[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home' },
  { id: 'services', label: 'Services', shortLabel: 'Services' },
  { id: 'transformations', label: 'Transformations', shortLabel: 'Before & After' },
  { id: 'reviews', label: 'Reviews & Craft', shortLabel: 'Reviews' },
  { id: 'quote', label: 'Request a Quote', shortLabel: 'Quote' },
];

export function Tier1Site({ activeTab, onTabChange, onPreviewTier2 }: Tier1SiteProps) {
  const [activeServicePillar, setActiveServicePillar] =
    useState<ServicePillarId>('paint-correction');
  const [formState, setFormState] = useState({
    vehicle: '',
    service: 'Multi-Stage Paint Correction',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const navigate = (tab: Tier1Tab) => {
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestForService = (serviceTitle: string) => {
    setFormState((prev) => ({ ...prev, service: serviceTitle }));
    setSubmitted(false);
    navigate('quote');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.phone.trim()) {
      setFormError('Please provide your name, phone number, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const currentPillar =
    SERVICE_PILLARS.find((p) => p.id === activeServicePillar) ?? SERVICE_PILLARS[0];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0B0C10] pb-16">
      {/* Ultra-Minimal 3-Zone Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display text-sm font-bold tracking-[0.2em] text-[#0B0C10] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C26] rounded"
          >
            {STUDIO_INFO.wordmarkMain}
          </button>

          <nav aria-label="Tier 1 navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`min-h-[40px] border-b-2 text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C26] ${
                    active
                      ? 'border-[#B91C26] font-semibold text-[#0B0C10]'
                      : 'border-transparent font-medium text-slate-500 hover:text-[#0B0C10]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => navigate('quote')}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0B0C10] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 sm:px-5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C26]"
          >
            Book Consultation
          </button>
        </div>

        {/* Clean Mobile Horizontal Pill Nav (44px+ tap targets) */}
        <div className="border-t border-slate-100 bg-[#F4F5F7] px-4 py-2 lg:hidden">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`min-h-[44px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B0C10] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0B0C10]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main>
        {/* HOME */}
        {activeTab === 'home' && (
          <>
            {/* Refined 2D Studio Hero */}
            <section className="border-b border-slate-200/80 bg-white">
              <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
                <div className="flex flex-col justify-center lg:col-span-5">
                  <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#B91C26] uppercase">
                    {STUDIO_INFO.locationLine}
                  </p>
                  <h1 className="mt-4 font-display text-balance text-4xl font-semibold tracking-tight text-[#0B0C10] sm:text-5xl lg:leading-[1.08]">
                    Paint Protection &amp; Restoration, Perfected.
                  </h1>
                  <p className="mt-5 text-base leading-relaxed text-slate-600">
                    Apex Motorworks &amp; Protection delivers bespoke Paint Protection Film,
                    multi-stage paint correction, and ceramic preservation for Southern Oregon
                    collectors and daily drivers.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('quote')}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B0C10] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                    >
                      <span>Request a Quote</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('transformations')}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B0C10] transition-colors hover:bg-slate-50 whitespace-nowrap"
                    >
                      View Transformations
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-[#07080A]">
                    <ResilientImage
                      src={STUDIO_IMAGES.heroBackdrop}
                      alt="Guards Red 2024 Porsche 911 GT3 inside Apex Motorworks Medford detailing bay"
                      className="h-full w-full object-cover object-center"
                      fallbackTitle="Apex Motorworks & Protection"
                      darkSurface={false}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Minimal 3-Stat Trust Bar */}
            <section className="border-b border-slate-200/80 bg-[#F4F5F7]">
              <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-6 py-8">
                  <p className="font-mono-num text-3xl font-semibold text-[#0B0C10]">1,400+</p>
                  <p className="mt-1 text-sm text-slate-600">Vehicles Protected in Southern Oregon</p>
                </div>
                <div className="px-6 py-8">
                  <p className="font-mono-num text-3xl font-semibold text-[#0B0C10]">10-Year</p>
                  <p className="mt-1 text-sm text-slate-600">Custom-Patterned PPF Warranty</p>
                </div>
                <div className="px-6 py-8">
                  <p className="font-mono-num flex items-center gap-2 text-3xl font-semibold text-[#0B0C10]">
                    <span>{STUDIO_INFO.googleRating}★</span>
                    <Star className="h-5 w-5 fill-[#B91C26] text-[#B91C26]" />
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {STUDIO_INFO.reviewCount} Verified Google Reviews
                  </p>
                </div>
              </div>
            </section>

            {/* Clean 4-Pillar Horizontal Showcase */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#B91C26] uppercase">
                    Four Studio Disciplines
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B0C10]">
                    Engineered Around Lasting Clarity
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0C10] hover:text-[#B91C26] whitespace-nowrap"
                >
                  <span>Explore all services</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {HOME_PILLARS.map((pillar) => (
                  <article
                    key={pillar.index}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                        <ResilientImage
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          className={`h-full w-full object-cover ${pillar.imageClassName ?? 'object-center'}`}
                          fallbackTitle={pillar.title}
                          darkSurface={false}
                        />
                      </div>
                      <div className="p-5">
                        <p className="font-display text-xs font-semibold tracking-[0.18em] text-[#B91C26]">
                          {pillar.index}. {pillar.title}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0B0C10]">
                          {pillar.discipline}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4 text-xs">
                      <span className="font-mono-num font-semibold text-[#0B0C10]">
                        {pillar.startingPrice}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveServicePillar(pillar.serviceId);
                          navigate('services');
                        }}
                        className="font-semibold text-[#B91C26] hover:text-[#0B0C10]"
                      >
                        Details →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {/* SERVICES */}
        {activeTab === 'services' && (
          <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#B91C26] uppercase">
                Studio Services · Transparent Starting Pricing
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B0C10] sm:text-4xl">
                Precision Protection Tailored to Your Vehicle
              </h1>
            </div>

            {/* Clean Tabbed Breakdown */}
            <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
              {SERVICE_PILLARS.map((pillar) => {
                const active = pillar.id === currentPillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveServicePillar(pillar.id)}
                    className={`min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0B0C10] text-white'
                        : 'bg-[#F4F5F7] text-slate-600 border border-slate-200 hover:text-[#0B0C10]'
                    }`}
                  >
                    {pillar.number}. {pillar.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                  <ResilientImage
                    src={currentPillar.image}
                    alt={currentPillar.imageAlt}
                    className={`h-full w-full object-cover ${currentPillar.imageClassName ?? 'object-center'}`}
                    fallbackTitle={currentPillar.title}
                    darkSurface={false}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h2 className="font-display text-2xl font-semibold text-[#0B0C10] sm:text-3xl">
                      {currentPillar.title}
                    </h2>
                    <span className="font-mono-num text-lg font-semibold text-[#B91C26]">
                      {currentPillar.startingPrice}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {currentPillar.bayTime} · {currentPillar.warranty}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-slate-600">
                    {currentPillar.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                    {currentPillar.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C26]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => handleRequestForService(currentPillar.title)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B0C10] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    <span>Request Quote for This Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TRANSFORMATIONS (Tier 1 Clean Static Side-by-Side Gallery) */}
        {activeTab === 'transformations' && (
          <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#B91C26] uppercase">
                Studio Portfolio · Before &amp; After
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B0C10] sm:text-4xl">
                Documented Vehicle Transformations
              </h1>
              <p className="mt-3 text-base text-slate-600">
                Complete side-by-side studio documentation from a single Guards Red 2024 Porsche 911
                GT3 commission — full road-wear recovery, 992 cockpit restoration, and swirl &amp;
                rock-chip leveling.
              </p>
            </div>

            <div className="mt-12 space-y-12">
              {TRANSFORMATION_CASES.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-[#F4F5F7] p-5 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-2 pb-5 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs text-slate-500">
                        {item.location} · {item.bayDuration}
                      </p>
                      <h2 className="mt-1 font-display text-xl font-semibold text-[#0B0C10]">
                        {item.vehicle} — {item.packageTitle}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRequestForService(item.packageTitle)}
                      className="text-xs font-semibold text-[#B91C26] hover:text-[#0B0C10] self-start sm:self-auto"
                    >
                      Request Similar Quote →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                        <ResilientImage
                          src={item.beforeImage}
                          alt={item.beforeAlt}
                          className="h-full w-full object-cover"
                          fallbackTitle={item.beforeLabel}
                          darkSurface={false}
                        />
                      </div>
                      <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                        <span className="font-semibold text-slate-700">{item.beforeLabel}</span>
                        <span className="font-mono-num text-slate-500">{item.beforeMetric}</span>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                        <ResilientImage
                          src={item.afterImage}
                          alt={item.afterAlt}
                          className={`h-full w-full object-cover ${item.afterImageClassName ?? 'object-center'}`}
                          fallbackTitle={item.afterLabel}
                          darkSurface={false}
                        />
                      </div>
                      <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                        <span className="font-semibold text-[#B91C26]">{item.afterLabel}</span>
                        <span className="font-mono-num text-[#0B0C10]">{item.afterMetric}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* REVIEWS & CRAFT */}
        {activeTab === 'reviews' && (
          <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#B91C26] uppercase">
                Client Trust &amp; Methodology
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B0C10] sm:text-4xl">
                4.9★ Rated Across Southern Oregon
              </h1>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CLIENT_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-xl border border-slate-200 bg-[#F4F5F7] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#B91C26]" aria-label="5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-slate-400">{rev.date}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-slate-200/80 pt-4 text-xs text-slate-500">
                    <span className="font-semibold text-[#0B0C10]">{rev.author}</span> · {rev.city}
                    <p className="mt-0.5">
                      {rev.vehicle} — {rev.service}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* 3-Step Apex Process */}
            <div className="mt-16 border-t border-slate-200 pt-14">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#B91C26] uppercase">
                The Apex Process
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B0C10] sm:text-3xl">
                Methodical Care from Intake to 10-Year Aftercare
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {APEX_PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <p className="font-mono-num text-sm font-semibold text-[#B91C26]">{item.step}</p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#0B0C10]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">{item.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* REQUEST A QUOTE (Tier 1 Standard 24-Hr Email Response) */}
        {activeTab === 'quote' && (
          <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-display text-xs font-semibold tracking-[0.2em] text-[#B91C26] uppercase">
                  Medford Consultation
                </p>
                <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B0C10]">
                  Request a Quote
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Share your vehicle details and desired protection. Our team responds via email
                  with a written estimate within 24 hours.
                </p>

                <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-[#B91C26]" />
                    <a href={STUDIO_INFO.phoneHref} className="hover:text-[#0B0C10]">
                      {STUDIO_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-[#B91C26]" />
                    <span>{STUDIO_INFO.email}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-[#B91C26]" />
                    <span>
                      {STUDIO_INFO.address}
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {STUDIO_INFO.hours}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-slate-200 bg-[#F4F5F7] p-6 sm:p-8">
                  {submitted ? (
                    <div className="py-8 text-center">
                      <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-700" />
                      <h2 className="mt-4 font-display text-xl font-semibold text-[#0B0C10]">
                        Inquiry Received
                      </h2>
                      <p className="mt-2 text-sm text-slate-700">
                        Thank you. Our Medford concierge will email your written estimate within 24
                        hours.
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Submit Another Vehicle
                        </button>
                        <button
                          type="button"
                          onClick={onPreviewTier2}
                          className="min-h-[42px] rounded-lg bg-[#0B0C10] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          Compare with Tier 2 Instant 60s SMS
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="t1-vehicle"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Vehicle Year / Make / Model
                          </label>
                          <input
                            id="t1-vehicle"
                            type="text"
                            value={formState.vehicle}
                            onChange={(e) =>
                              setFormState({ ...formState, vehicle: e.target.value })
                            }
                            placeholder="2024 Porsche 911 GT3"
                            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B0C10] focus:border-[#0B0C10] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="t1-service"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Primary Service
                          </label>
                          <select
                            id="t1-service"
                            value={formState.service}
                            onChange={(e) =>
                              setFormState({ ...formState, service: e.target.value })
                            }
                            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B0C10] focus:border-[#0B0C10] focus:outline-none"
                          >
                            {SERVICE_PILLARS.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title} ({s.startingPrice})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="t1-name"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="t1-name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            placeholder="Morgan Ellis"
                            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B0C10] focus:border-[#0B0C10] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="t1-phone"
                            className="block text-xs font-semibold text-slate-700 mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="t1-phone"
                            type="tel"
                            required
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder="(541) 555-0194"
                            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B0C10] focus:border-[#0B0C10] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="t1-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="t1-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="morgan@example.com"
                          className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B0C10] focus:border-[#0B0C10] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="t1-notes"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Notes (Optional)
                        </label>
                        <textarea
                          id="t1-notes"
                          rows={3}
                          value={formState.notes}
                          onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                          placeholder="Paint finish, delivery date, or film coverage preferences..."
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B0C10] focus:border-[#0B0C10] focus:outline-none"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-semibold text-red-600">
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B0C10] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        <span>Submit Quote Request</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <p className="text-center text-xs text-slate-500">
                        Tier 1 Standard Flow · Email reply within 24 hours.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Quiet Executive Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-10 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display font-semibold tracking-[0.16em] text-[#0B0C10] uppercase">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-1">
              {STUDIO_INFO.address} · {STUDIO_INFO.phone} · {STUDIO_INFO.email}
            </p>
          </div>

          <a
            href={STUDIO_INFO.kcgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#0B0C10]"
          >
            <span>Tier 1 Demo ($995 + $149/mo) · Powered by KCG Consulting</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
