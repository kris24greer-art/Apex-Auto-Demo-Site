import { useState } from 'react';
import { ArrowRight, Check, ExternalLink, MessageSquare, Star } from 'lucide-react';
import {
  APEX_PROCESS_STEPS,
  CLIENT_REVIEWS,
  HOME_PILLARS,
  SERVICE_PILLARS,
  STUDIO_INFO,
  type ServicePillarId,
  type Tier2Tab,
} from '../../data/studioData';
import { ResilientImage } from '../ResilientImage';
import { DepthLayerCard } from './DepthLayerCard';
import { LayeredParallaxHero } from './LayeredParallaxHero';
import { LeadEngineDemo } from './LeadEngineDemo';
import { LuxuryQuoteForm } from './LuxuryQuoteForm';
import { Tier2AiConcierge, type QuotePrefillPayload } from './Tier2AiConcierge';
import { ProtectionZoneExplorer } from './ProtectionZoneExplorer';
import { TransformationSlider } from './TransformationSlider';

interface Tier2SiteProps {
  activeTab: Tier2Tab;
  onTabChange: (tab: Tier2Tab) => void;
  webhookUrl: string;
}

const DESKTOP_LINKS: { id: Tier2Tab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'transformations', label: 'Transformations' },
  { id: 'reviews', label: 'Reviews & Craft' },
  { id: 'demo', label: '60-Sec Demo' },
];

const MOBILE_PILLS: { id: Tier2Tab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'transformations', label: 'Before & After' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'quote', label: 'Quote' },
  { id: 'demo', label: '60s Demo' },
];

export function Tier2Site({ activeTab, onTabChange, webhookUrl }: Tier2SiteProps) {
  const [activeServicePillar, setActiveServicePillar] =
    useState<ServicePillarId>('paint-correction');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [conciergePrefill, setConciergePrefill] = useState<QuotePrefillPayload | undefined>(undefined);

  const navigate = (tab: Tier2Tab) => {
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenServicePillar = (id: ServicePillarId) => {
    setActiveServicePillar(id);
    navigate('services');
  };

  const handleQuoteService = (serviceName: string) => {
    setPreselectedService(serviceName);
    navigate('quote');
  };

  const currentPillar =
    SERVICE_PILLARS.find((item) => item.id === activeServicePillar) ?? SERVICE_PILLARS[0];

  const featuredPillars = HOME_PILLARS.slice(0, 2);
  const secondaryPillars = HOME_PILLARS.slice(2, 4);

  return (
    <div className="min-h-screen bg-[#101319] text-[#F6F7F9] pb-20">
      {/* Ultra-Minimal 3-Zone Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#101319]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
          {/* Zone 1: Single-line Studio Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display text-sm font-bold tracking-[0.24em] text-[#F6F7F9] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E] rounded"
          >
            {STUDIO_INFO.wordmarkMain}
          </button>

          {/* Zone 2: 5 Clean Single-Line Links */}
          <nav aria-label="Primary studio navigation" className="hidden lg:flex items-center gap-7">
            {DESKTOP_LINKS.map((link) => {
              const active = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate(link.id)}
                  className={`min-h-[40px] border-b text-xs font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E] ${
                    active
                      ? 'border-[#C81E2B] text-[#F6F7F9]'
                      : 'border-transparent text-[#A8B1C0] hover:text-[#F6F7F9]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Consultation Button */}
          <button
            type="button"
            onClick={() => navigate('quote')}
            className={`inline-flex min-h-[42px] items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 sm:px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E] ${
              activeTab === 'quote'
                ? 'bg-[#DE2A38] text-white'
                : 'bg-[#C81E2B] text-white hover:bg-[#DE2A38]'
            }`}
          >
            Book Consultation
          </button>
        </div>

        {/* Clean Mobile Horizontal Pill Bar (44px+ tap targets) */}
        <div className="border-t border-white/[0.06] bg-[#151922] px-4 py-2 lg:hidden">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {MOBILE_PILLS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.id)}
                  className={`min-h-[44px] rounded-full px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C81E2B] font-semibold text-white'
                      : 'border border-white/[0.08] bg-[#1A1F2B] text-[#D4D8E0] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main>
        {/* 1. BESPOKE HOME SHOWROOM */}
        {activeTab === 'home' && (
          <>
            <LayeredParallaxHero
              onRequestQuote={() => navigate('quote')}
              onViewTransformations={() => navigate('transformations')}
            />

            {/* Minimal 3-Stat Trust Bar */}
            <section className="border-b border-white/[0.08] bg-[#151922]">
              <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-6 py-9">
                  <p className="font-mono-num text-3xl font-medium text-[#F6F7F9]">1,400+</p>
                  <p className="mt-1.5 text-xs tracking-wide text-[#A8B1C0]">
                    Vehicles Protected in Southern Oregon
                  </p>
                </div>
                <div className="px-6 py-9">
                  <p className="font-mono-num text-3xl font-medium text-[#F6F7F9]">10-Year</p>
                  <p className="mt-1.5 text-xs tracking-wide text-[#A8B1C0]">
                    Custom-Patterned PPF Warranty
                  </p>
                </div>
                <div className="px-6 py-9">
                  <p className="font-mono-num flex items-center gap-2 text-3xl font-medium text-[#F6F7F9]">
                    <span>{STUDIO_INFO.googleRating}★</span>
                    <Star className="h-5 w-5 fill-[#C81E2B] text-[#C81E2B]" />
                  </p>
                  <p className="mt-1.5 text-xs tracking-wide text-[#A8B1C0]">
                    {STUDIO_INFO.reviewCount} Verified Google Reviews
                  </p>
                </div>
              </div>
            </section>

            {/* BESPOKE CENTERPIECE: Interactive Guards Red 911 GT3 Protection Zone Explorer */}
            <ProtectionZoneExplorer onBuildQuote={handleQuoteService} />

            {/* Asymmetric Editorial 4-Discipline Bento Showcase */}
            <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.24em] text-[#F0525E] uppercase">
                    Four Disciplines of Preservation
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl">
                    Crafted Without Compromise
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('services')}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D4D8E0] uppercase transition-colors hover:text-white whitespace-nowrap"
                >
                  <span>Explore Full Specifications</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#F0525E]" />
                </button>
              </div>

              {/* Row 1: Two Flagship Wide Editorial Cards */}
              <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {featuredPillars.map((pillar, idx) => (
                  <DepthLayerCard
                    key={pillar.index}
                    accent={idx === 1}
                    onClick={() => handleOpenServicePillar(pillar.serviceId)}
                    className="flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#101319]">
                        <ResilientImage
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${pillar.imageClassName ?? 'object-center'}`}
                          fallbackTitle={pillar.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F2B]/85 via-transparent to-transparent" />
                      </div>

                      <div className="p-7" style={{ transform: 'translateZ(18px)' }}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-display font-semibold tracking-[0.22em] text-[#F0525E]">
                            {pillar.index} / {pillar.title}
                          </span>
                          <span className="font-mono-num text-[#A8B1C0]">{pillar.bayTime}</span>
                        </div>
                        <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#F6F7F9]">
                          {pillar.discipline}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#B8C0CE]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.06] px-7 py-4 text-xs">
                      <span className="font-mono-num text-sm font-medium text-[#F6F7F9]">
                        {pillar.startingPrice}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#D4D8E0] transition-colors group-hover:text-white">
                        <span>Inspect Discipline</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#F0525E]" />
                      </span>
                    </div>
                  </DepthLayerCard>
                ))}
              </div>

              {/* Row 2: Two Architectural Horizontal Split Cards */}
              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {secondaryPillars.map((pillar) => (
                  <DepthLayerCard
                    key={pillar.index}
                    onClick={() => handleOpenServicePillar(pillar.serviceId)}
                    className="grid grid-cols-1 overflow-hidden sm:grid-cols-12"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.08] bg-[#101319] sm:col-span-5 sm:aspect-auto sm:border-r sm:border-b-0">
                      <ResilientImage
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${pillar.imageClassName ?? 'object-center'}`}
                        fallbackTitle={pillar.title}
                      />
                    </div>
                    <div className="flex flex-col justify-between p-6 sm:col-span-7">
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-display font-semibold tracking-[0.2em] text-[#F0525E]">
                            {pillar.index} / {pillar.title}
                          </span>
                          <span className="font-mono-num text-[#A8B1C0]">{pillar.bayTime}</span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-semibold text-[#F6F7F9]">
                          {pillar.discipline}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#B8C0CE]">
                          {pillar.description}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                        <span className="font-mono-num font-medium text-[#F6F7F9]">
                          {pillar.startingPrice}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#D4D8E0] group-hover:text-white">
                          <span>Inspect</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#F0525E]" />
                        </span>
                      </div>
                    </div>
                  </DepthLayerCard>
                ))}
              </div>
            </section>

            {/* Live Before & After Studio Reveal Directly on Home */}
            <section className="border-t border-white/[0.08] bg-[#151922] py-24">
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <p className="font-display text-xs font-semibold tracking-[0.24em] text-[#F0525E] uppercase">
                      Before &amp; After Studio · Same Guards Red GT3
                    </p>
                    <h2 className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl">
                      Real Road Wear. Restored to Liquid Glass.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#B8C0CE]">
                      Drag across our documented Guards Red 2024 Porsche 911 GT3 commission—from
                      brake-dusted road arrival and scuffed leather bolsters to spiderweb swirl
                      recovery.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('demo')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/18 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F6F7F9] uppercase transition-colors hover:border-[#C81E2B] hover:bg-[#C81E2B] hover:text-white whitespace-nowrap self-start md:self-auto"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#F0525E]" />
                    <span>Test 60-Sec Missed-Call SMS</span>
                  </button>
                </div>

                <div className="mt-10">
                  <TransformationSlider onRequestQuoteForCase={handleQuoteService} />
                </div>
              </div>
            </section>
          </>
        )}

        {/* 2. SERVICES */}
        {activeTab === 'services' && (
          <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold tracking-[0.24em] text-[#F0525E] uppercase">
                Studio Services · Transparent Starting Pricing
              </p>
              <h1 className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl">
                Dedicated Disciplines for Lasting Finish Perfection
              </h1>
            </div>

            {/* Clean Pillar Tabs */}
            <div
              role="tablist"
              aria-label="Service discipline selector"
              className="mt-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-5"
            >
              {SERVICE_PILLARS.map((pillar) => {
                const active = pillar.id === currentPillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveServicePillar(pillar.id)}
                    className={`min-h-[44px] rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E] ${
                      active
                        ? 'bg-[#C81E2B] text-white'
                        : 'border border-white/[0.08] bg-[#1A1F2B] text-[#D4D8E0] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {pillar.number}. {pillar.label}
                  </button>
                );
              })}
            </div>

            {/* Featured Active Pillar Detail */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <DepthLayerCard accent className="h-full min-h-[320px] overflow-hidden p-2">
                  <div className="h-full w-full overflow-hidden rounded-lg bg-[#101319]">
                    <ResilientImage
                      src={currentPillar.image}
                      alt={currentPillar.imageAlt}
                      className={`h-full w-full object-cover ${currentPillar.imageClassName ?? 'object-center'}`}
                      fallbackTitle={currentPillar.title}
                    />
                  </div>
                </DepthLayerCard>
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h2 className="font-display text-2xl font-semibold text-[#F6F7F9] sm:text-3xl">
                      {currentPillar.title}
                    </h2>
                    <span className="font-mono-num text-lg font-semibold text-[#F6F7F9]">
                      {currentPillar.startingPrice}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-[#A8B1C0]">
                    {currentPillar.bayTime} · {currentPillar.warranty}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#B4BBC6] sm:text-base">
                    {currentPillar.summary}
                  </p>

                  <ul className="mt-7 space-y-3.5 border-t border-white/[0.08] pt-6">
                    {currentPillar.included.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-[#D4D8E0]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F0525E]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => handleQuoteService(currentPillar.title)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#C81E2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DE2A38]"
                  >
                    <span>Request Quote for This Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 4-Card Architectural Index */}
            <div className="mt-20 border-t border-white/[0.08] pt-14">
              <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#A8B1C0] uppercase">
                At a Glance
              </p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICE_PILLARS.map((svc) => (
                  <DepthLayerCard
                    key={svc.id}
                    accent={svc.id === currentPillar.id}
                    onClick={() => setActiveServicePillar(svc.id)}
                    className="p-5"
                  >
                    <p className="font-mono-num text-xs text-[#F0525E]">{svc.number}</p>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#F6F7F9]">
                      {svc.label}
                    </h3>
                    <p className="mt-1 font-mono-num text-xs text-[#D4D8E0]">{svc.startingPrice}</p>
                    <p className="mt-2 text-xs text-[#A8B1C0]">{svc.bayTime}</p>
                  </DepthLayerCard>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 3. TRANSFORMATIONS (BEFORE & AFTER STUDIO) */}
        {activeTab === 'transformations' && (
          <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-semibold tracking-[0.24em] text-[#F0525E] uppercase">
                Before &amp; After Studio · Same Vehicle
              </p>
              <h1 className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl">
                Guards Red 2024 Porsche 911 GT3 — Full Studio Documentation
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#B8C0CE] sm:text-base">
                Drag the divider across the exact same Guards Red Porsche 911 GT3—inspecting full
                highway road-wear recovery, carbon-bucket cockpit restoration, and macro swirl &amp;
                rock-chip leveling.
              </p>
            </div>

            <div className="mt-10">
              <TransformationSlider onRequestQuoteForCase={handleQuoteService} />
            </div>
          </section>
        )}

        {/* 4. REVIEWS & CRAFT */}
        {activeTab === 'reviews' && (
          <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-10 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-display text-xs font-semibold tracking-[0.24em] text-[#F0525E] uppercase">
                  Client Perspectives &amp; Craft
                </p>
                <h1 className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl">
                  Trusted by Discerning Oregon Owners
                </h1>
              </div>

              <div className="text-left sm:text-right">
                <div className="flex items-center gap-1 text-[#C81E2B] sm:justify-end">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1 font-mono-num text-sm text-[#D4D8E0]">
                  {STUDIO_INFO.googleRating} / 5.0 · {STUDIO_INFO.reviewCount} Google Reviews
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CLIENT_REVIEWS.map((review, index) => (
                <DepthLayerCard
                  key={review.id}
                  accent={index === 0}
                  className="flex flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#C81E2B]" aria-label="5 stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs text-[#A8B1C0]">{review.date}</span>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#D4D8E0]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-4 text-xs">
                    <p className="font-medium text-[#F6F7F9]">
                      {review.author} · <span className="text-[#A8B1C0]">{review.city}</span>
                    </p>
                    <p className="mt-1 text-[#A8B1C0]">
                      {review.vehicle} — <span className="text-[#D4D8E0]">{review.service}</span>
                    </p>
                  </div>
                </DepthLayerCard>
              ))}
            </div>

            {/* 3-Step Apex Process */}
            <div className="mt-20 border-t border-white/[0.08] pt-16">
              <div className="max-w-xl">
                <p className="font-display text-xs font-semibold tracking-[0.24em] text-[#F0525E] uppercase">
                  The Apex Process
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F7F9]">
                  Three Disciplined Stages
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {APEX_PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="titanium-glass rounded-xl p-7">
                    <p className="font-mono-num text-sm font-semibold text-[#F0525E]">
                      {item.step}
                    </p>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#F6F7F9]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#A8B1C0]">{item.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-[#B4BBC6]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. REQUEST A QUOTE */}
        {activeTab === 'quote' && (
          <LuxuryQuoteForm
            initialService={preselectedService}
            prefillData={conciergePrefill}
            onOpenSmsDemo={() => navigate('demo')}
          />
        )}

        {/* 6. DEDICATED 60-SECOND SMS DEMO TAB */}
        {activeTab === 'demo' && <LeadEngineDemo webhookUrl={webhookUrl} />}
      </main>

      <Tier2AiConcierge
        activeTab={activeTab}
        onNavigateTab={(tab) => navigate(tab)}
        onPrefillQuote={(payload) => {
          setConciergePrefill(payload);
          if (payload.service) setPreselectedService(payload.service);
        }}
      />

      {/* Quiet Museum-Grade Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0C0F14]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-12 text-xs text-[#A8B1C0] md:flex-row md:items-center sm:px-8">
          <div>
            <p className="font-display font-semibold tracking-[0.22em] text-[#F6F7F9] uppercase">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-1.5">
              {STUDIO_INFO.address} · {STUDIO_INFO.phone} · {STUDIO_INFO.email}
            </p>
          </div>

          <a
            href={STUDIO_INFO.kcgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#A8B1C0] transition-colors hover:text-[#F6F7F9]"
          >
            <span>Powered by KCG Consulting — Want This For Your Business?</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
