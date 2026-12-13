import { useState } from 'react';
import { ArrowRight, Check, Layers, Shield } from 'lucide-react';
import {
  PROTECTION_PACKAGES,
  PROTECTION_ZONES,
  STUDIO_IMAGES,
  type ProtectionPackage,
  type ProtectionZoneId,
} from '../../data/studioData';
import { ResilientImage } from '../ResilientImage';

interface ProtectionZoneExplorerProps {
  onBuildQuote: (serviceName: string) => void;
}

export function ProtectionZoneExplorer({ onBuildQuote }: ProtectionZoneExplorerProps) {
  const [activeZoneId, setActiveZoneId] = useState<ProtectionZoneId>('front-bumper');
  const [activePackageId, setActivePackageId] = useState<ProtectionPackage['id']>('concours-complete');

  const activeZone =
    PROTECTION_ZONES.find((zone) => zone.id === activeZoneId) ?? PROTECTION_ZONES[0];
  const activePackage =
    PROTECTION_PACKAGES.find((pkg) => pkg.id === activePackageId) ?? PROTECTION_PACKAGES[2];

  const handleSelectPackage = (pkg: ProtectionPackage) => {
    setActivePackageId(pkg.id);
    if (!pkg.includedZones.includes(activeZoneId)) {
      setActiveZoneId(pkg.includedZones[0]);
    }
  };

  return (
    <section
      aria-labelledby="zone-explorer-heading"
      className="relative border-b border-white/[0.08] bg-[#101319] py-20 sm:py-28"
    >
      {/* Subtle overhead studio light-bar hairline */}
      <div aria-hidden="true" className="studio-lightbar mx-auto mb-16 h-px max-w-4xl opacity-60" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Package Coverage Switcher */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-[#F0525E] uppercase">
              Interactive Coverage Architecture · 2024 Porsche 911 GT3
            </p>
            <h2
              id="zone-explorer-heading"
              className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
            >
              Inspect Every Protected Millimeter.
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#B8C0CE] sm:text-base">
              Select a target point on our Guards Red 911 GT3 or toggle a studio coverage tier to
              compare clearcoat leveling, 8.5-mil film depth, and thermal ceramic shielding.
            </p>
          </div>

          {/* Interactive Coverage Tier Segmented Control */}
          <div
            role="tablist"
            aria-label="Coverage package overlay"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.1] bg-[#1A1F2B] p-1.5 self-start lg:self-auto"
          >
            {PROTECTION_PACKAGES.map((pkg) => {
              const selected = pkg.id === activePackage.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectPackage(pkg)}
                  className={`min-h-[42px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E] ${
                    selected
                      ? 'bg-[#C81E2B] text-white'
                      : 'text-[#B4BBC6] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {pkg.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Asymmetric Interactive Stage (7 Cols Car Canvas / 5 Cols Spec Dossier) */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Guards Red GT3 Viewport */}
          <div className="titanium-glass-featured flex flex-col justify-between overflow-hidden rounded-2xl p-3 sm:p-4 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#101319] sm:aspect-[16/9]">
              <ResilientImage
                src={STUDIO_IMAGES.heroGt3}
                alt="Interactive Guards Red 2024 Porsche 911 GT3 protection zone map"
                className="h-full w-full object-cover object-center brightness-[1.12]"
                fallbackTitle="Guards Red 911 GT3 Zone Map"
              />

              {/* Subtle architectural edge vignette so targets read cleanly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101319]/60 via-transparent to-[#101319]/14"
              />

              {/* 5 Precision Target Crosshair Pins */}
              {PROTECTION_ZONES.map((zone) => {
                const isSelected = zone.id === activeZone.id;
                const isCoveredByPkg = activePackage.includedZones.includes(zone.id);
                return (
                  <button
                    key={zone.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`Inspect ${zone.title}`}
                    onClick={() => setActiveZoneId(zone.id)}
                    style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E]"
                  >
                    {/* Outer architectural reticle ring */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-1 rounded-full border transition-all duration-200 ${
                        isSelected
                          ? 'scale-110 border-[#F0525E] bg-[#C81E2B]/25 shadow-[0_0_24px_rgba(200,30,43,0.55)]'
                          : isCoveredByPkg
                            ? 'border-white/75 bg-[#101319]/55 group-hover:scale-105 group-hover:border-[#F0525E]'
                            : 'border-white/30 bg-[#101319]/45 opacity-65 group-hover:opacity-100'
                      }`}
                    />
                    {/* Crisp numeric marker */}
                    <span
                      className={`relative z-10 font-mono-num text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? 'text-white'
                          : isCoveredByPkg
                            ? 'text-[#F6F7F9]'
                            : 'text-[#B8C0CE]'
                      }`}
                    >
                      {zone.number}
                    </span>

                    {/* Hover / Active Micro-Callout */}
                    <span
                      className={`pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition-opacity duration-150 ${
                        isSelected
                          ? 'border-[#C81E2B]/70 bg-[#101319]/92 text-[#F6F7F9] opacity-100'
                          : 'border-white/15 bg-[#101319]/88 text-[#D4D8E0] opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {zone.shortLabel}
                    </span>
                  </button>
                );
              })}

              {/* Bottom Package Coverage Summary Overlay Bar */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.1] bg-[#101319]/84 px-3.5 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs">
                  <Shield className="h-3.5 w-3.5 shrink-0 text-[#F0525E]" />
                  <span className="font-semibold text-[#F6F7F9]">{activePackage.name}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-[#B8C0CE]">{activePackage.tagline}</span>
                </div>
                <div className="flex items-center gap-3 font-mono-num text-xs">
                  <span className="text-[#D4D8E0]">
                    {activePackage.includedZones.length}/5 Zones
                  </span>
                  <span className="font-semibold text-[#F6F7F9]">
                    {activePackage.startingPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Clean Zone Quick-Jump Strip */}
            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              {PROTECTION_ZONES.map((zone) => {
                const isSelected = zone.id === activeZone.id;
                const covered = activePackage.includedZones.includes(zone.id);
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneId(zone.id)}
                    className={`min-h-[42px] rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E] ${
                      isSelected
                        ? 'border-[#C81E2B]/70 bg-[#C81E2B]/14 text-white'
                        : 'border-white/[0.07] bg-[#151922] text-[#B8C0CE] hover:border-white/20 hover:text-[#F6F7F9]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-num">
                      <span className={isSelected ? 'text-[#F0525E]' : 'text-[#737B8A]'}>
                        {zone.number}
                      </span>
                      {covered && (
                        <Check className="h-3 w-3 text-[#F0525E]" aria-label="Included in tier" />
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-[11px] font-medium">{zone.shortLabel}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Bespoke Technical Spec Dossier */}
          <div className="titanium-glass flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-xs">
                <span className="font-mono-num font-semibold tracking-[0.16em] text-[#F0525E] uppercase">
                  Zone {activeZone.number} Specification
                </span>
                <span className="font-mono-num text-[#B8C0CE]">
                  {activeZone.bayTime} · {activeZone.warranty}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F6F7F9]">
                {activeZone.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#D4D8E0]">
                {activeZone.solutionTitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#B8C0CE]">{activeZone.summary}</p>

              <div className="mt-5 border-t border-white/[0.07] pt-4 text-xs">
                <p className="font-medium text-[#A8B1C0]">Primary Southern Oregon Wear Risk</p>
                <p className="mt-1 text-[#D4D8E0]">{activeZone.wearThreat}</p>
              </div>

              {/* Multi-Layer Micron Cross-Section Bars */}
              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#D4D8E0]">
                    <Layers className="h-3.5 w-3.5 text-[#F0525E]" />
                    <span>Protection Layer Stack</span>
                  </span>
                  <span className="font-mono-num text-[11px] text-[#A8B1C0]">Micron / Spec</span>
                </div>

                <div className="mt-4 space-y-3">
                  {activeZone.layers.map((layer) => (
                    <div key={layer.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#B4BBC6]">{layer.label}</span>
                        <span
                          className={`font-mono-num font-medium ${
                            layer.accent ? 'text-[#F6F7F9]' : 'text-[#A8B1C0]'
                          }`}
                        >
                          {layer.thicknessLabel}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            layer.accent
                              ? 'bg-gradient-to-r from-[#C81E2B] to-[#F0525E]'
                              : 'bg-[#5B6270]'
                          }`}
                          style={{ width: `${layer.fillPercent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Investment & Action */}
            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs text-[#A8B1C0]">Zone Starting Investment</p>
                  <p className="mt-0.5 font-mono-num text-xl font-semibold text-[#F6F7F9]">
                    {activeZone.startingPrice}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#A8B1C0]">{activePackage.name} Tier</p>
                  <p className="mt-0.5 font-mono-num text-sm font-medium text-[#D4D8E0]">
                    {activePackage.startingPrice}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBuildQuote(activeZone.serviceQuoteName)}
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#DE2A38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E]"
              >
                <span>Build Quote for {activeZone.shortLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
