import { useState, type KeyboardEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  COVERAGE_TIERS,
  PANEL_ZONE_DETAILS,
  type CoverageTierId,
  type FilmFinishId,
  type PanelZoneKey,
  type VehicleClassId,
} from '../data/studioData';

interface ProtectionExplorerProps {
  onConfigureEstimate: (preset: {
    vehicleClass: VehicleClassId;
    ppf: CoverageTierId;
    finish: FilmFinishId;
  }) => void;
}

type BlueprintBody = 'sports' | 'suv';

interface BlueprintProps {
  body: BlueprintBody;
  covered: PanelZoneKey[];
  finish: FilmFinishId;
  inspectedPanel: PanelZoneKey;
  onInspectPanel: (zone: PanelZoneKey) => void;
}

function VehicleBlueprintSvg({
  body,
  covered,
  finish,
  inspectedPanel,
  onInspectPanel,
}: BlueprintProps) {
  const has = (zone: PanelZoneKey) => covered.includes(zone);
  const fillColor = finish === 'gloss' ? 'rgba(200, 30, 43, 0.72)' : 'rgba(209, 214, 222, 0.62)';
  const fillActive = finish === 'gloss' ? 'rgba(230, 57, 70, 0.92)' : 'rgba(238, 240, 244, 0.84)';
  const strokeColor = finish === 'gloss' ? '#f0525e' : '#f4f5f3';
  const uncovFill = 'rgba(255, 255, 255, 0.04)';
  const uncovActive = 'rgba(255, 255, 255, 0.14)';
  const uncovStroke = 'rgba(255, 255, 255, 0.22)';

  const pProps = (zone: PanelZoneKey) => {
    const isCovered = has(zone);
    const isInspected = inspectedPanel === zone;
    const detail = PANEL_ZONE_DETAILS[zone];

    return {
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': `${detail.label} (${isCovered ? 'protected' : 'not covered in current tier'})`,
      onMouseEnter: () => onInspectPanel(zone),
      onFocus: () => onInspectPanel(zone),
      onClick: () => onInspectPanel(zone),
      onKeyDown: (e: KeyboardEvent<SVGElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspectPanel(zone);
        }
      },
      className: 'cursor-pointer outline-none',
      style: {
        fill: isCovered
          ? isInspected
            ? fillActive
            : fillColor
          : isInspected
            ? uncovActive
            : uncovFill,
        stroke: isInspected ? '#ffffff' : isCovered ? strokeColor : uncovStroke,
        strokeWidth: isInspected ? 2.4 : isCovered ? 1.6 : 1.15,
        transition:
          'fill 180ms cubic-bezier(0.22, 1, 0.36, 1), stroke 180ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
    };
  };

  if (body === 'suv') {
    return (
      <svg
        viewBox="0 0 640 300"
        role="img"
        aria-label={`Interactive top-down SUV coverage diagram showing ${covered.length} protected zones`}
        className="w-full h-auto max-w-[600px] mx-auto select-none"
      >
        <defs>
          <pattern id="stealthGrainSuv" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 8L8 0" stroke="rgba(10,11,13,0.18)" strokeWidth="1" />
          </pattern>
        </defs>

        <line x1="28" y1="150" x2="612" y2="150" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
        <line x1="320" y1="20" x2="320" y2="280" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />

        {/* Front bumper */}
        <path
          d="M532 64 C568 68, 594 88, 598 150 C594 212, 568 232, 532 236 L524 226 L524 74 Z"
          {...pProps('front-bumper')}
        />
        {/* Full Hood */}
        <path d="M402 82 L524 78 L524 222 L402 218 Z" {...pProps('hood')} />
        {/* Front Fenders */}
        <path d="M402 62 L532 64 L524 78 L402 82 Z" {...pProps('front-fenders')} />
        <path d="M402 238 L532 236 L524 222 L402 218 Z" {...pProps('front-fenders')} />

        {/* Side Mirrors */}
        <rect x="372" y="42" width="24" height="16" rx="6" {...pProps('mirrors')} />
        <rect x="372" y="242" width="24" height="16" rx="6" {...pProps('mirrors')} />

        {/* A-Pillars & Leading Roof Strip */}
        <path d="M326 76 L396 82 L396 92 L326 88 Z" {...pProps('a-pillars')} />
        <path d="M326 224 L396 218 L396 208 L326 212 Z" {...pProps('a-pillars')} />
        <rect x="320" y="88" width="22" height="124" {...pProps('a-pillars')} />

        {/* Windshield (unpainted glass) */}
        <path
          d="M342 88 L402 82 L402 218 L342 212 Z"
          fill="#0d1016"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />

        {/* Roof */}
        <rect x="136" y="84" width="184" height="132" rx="6" {...pProps('roof')} />

        {/* Doors */}
        <path d="M198 66 L402 66 L402 82 L198 82 Z" {...pProps('doors')} />
        <path d="M198 234 L402 234 L402 218 L198 218 Z" {...pProps('doors')} />

        {/* Lower Rocker Panels */}
        <rect x="192" y="54" width="212" height="11" rx="4" {...pProps('rockers')} />
        <rect x="192" y="235" width="212" height="11" rx="4" {...pProps('rockers')} />

        {/* Rear Quarters */}
        <path d="M84 64 L198 64 L198 84 L136 84 L96 86 Z" {...pProps('rear-quarters')} />
        <path d="M84 236 L198 236 L198 216 L136 216 L96 214 Z" {...pProps('rear-quarters')} />

        {/* Rear Glass */}
        <path
          d="M96 88 L136 84 L136 216 L96 212 Z"
          fill="#0d1016"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />

        {/* Rear Bumper */}
        <path
          d="M52 84 C54 70, 66 64, 84 64 L96 86 L96 214 L84 236 C66 236, 54 230, 52 216 Z"
          {...pProps('rear-bumper')}
        />

        {finish === 'stealth' && (
          <rect
            x="44"
            y="38"
            width="560"
            height="224"
            fill="url(#stealthGrainSuv)"
            pointerEvents="none"
          />
        )}

        <text x="58" y="284" fill="#a6acb8" fontSize="13" fontFamily="Inter, sans-serif">
          Rear
        </text>
        <text x="548" y="284" fill="#a6acb8" fontSize="13" fontFamily="Inter, sans-serif">
          Front
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 300"
      role="img"
      aria-label={`Interactive top-down sports car coverage diagram showing ${covered.length} protected zones`}
      className="w-full h-auto max-w-[600px] mx-auto select-none"
    >
      <defs>
        <pattern id="stealthGrainCoupe" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8L8 0" stroke="rgba(10,11,13,0.18)" strokeWidth="1" />
        </pattern>
      </defs>

      <line x1="28" y1="150" x2="612" y2="150" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />
      <line x1="320" y1="20" x2="320" y2="280" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 6" />

      {/* Front Bumper */}
      <path
        d="M522 72 C568 78, 598 104, 602 150 C598 196, 568 222, 522 228 L514 214 L514 86 Z"
        {...pProps('front-bumper')}
      />

      {/* Sculpted Hood */}
      <path d="M398 92 L514 86 L514 214 L398 208 Z" {...pProps('hood')} />

      {/* Front Fenders */}
      <path d="M398 68 C448 64, 492 66, 522 72 L514 86 L398 92 Z" {...pProps('front-fenders')} />
      <path d="M398 232 C448 236, 492 234, 522 228 L514 214 L398 208 Z" {...pProps('front-fenders')} />

      {/* Side Mirrors */}
      <ellipse cx="378" cy="56" rx="13" ry="7" {...pProps('mirrors')} />
      <ellipse cx="378" cy="244" rx="13" ry="7" {...pProps('mirrors')} />

      {/* A-Pillars & Leading Roof Strip */}
      <path d="M312 86 L392 92 L392 100 L312 95 Z" {...pProps('a-pillars')} />
      <path d="M312 214 L392 208 L392 200 L312 205 Z" {...pProps('a-pillars')} />
      <rect x="308" y="95" width="22" height="110" {...pProps('a-pillars')} />

      {/* Windshield */}
      <path
        d="M330 95 L398 92 L398 208 L330 205 Z"
        fill="#0d1016"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.2"
      />

      {/* Roofline */}
      <path
        d="M196 96 L308 95 L308 205 L196 204 C188 178, 188 122, 196 96 Z"
        {...pProps('roof')}
      />

      {/* Doors */}
      <path d="M226 70 L398 68 L398 92 L226 92 Z" {...pProps('doors')} />
      <path d="M226 230 L398 232 L398 208 L226 208 Z" {...pProps('doors')} />

      {/* Lower Rocker Panels */}
      <rect x="220" y="58" width="180" height="10" rx="4" {...pProps('rockers')} />
      <rect x="220" y="232" width="180" height="10" rx="4" {...pProps('rockers')} />

      {/* Wide Rear Haunches */}
      <path
        d="M92 68 C134 60, 186 62, 226 70 L226 92 L126 96 L92 84 Z"
        {...pProps('rear-quarters')}
      />
      <path
        d="M92 232 C134 240, 186 238, 226 230 L226 208 L126 204 L92 216 Z"
        {...pProps('rear-quarters')}
      />

      {/* Rear Window */}
      <path
        d="M126 96 L196 96 L196 204 L126 204 Z"
        fill="#0d1016"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.2"
      />

      {/* Rear Bumper */}
      <path
        d="M52 106 C56 80, 72 70, 92 68 L126 96 L126 204 L92 232 C72 230, 56 220, 52 194 Z"
        {...pProps('rear-bumper')}
      />

      {/* GT3 Swan-Neck Wing Silhouette */}
      <rect
        x="42"
        y="78"
        width="16"
        height="144"
        rx="4"
        fill="rgba(255,255,255,0.08)"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.2"
      />

      {finish === 'stealth' && (
        <rect
          x="40"
          y="44"
          width="566"
          height="212"
          fill="url(#stealthGrainCoupe)"
          pointerEvents="none"
        />
      )}

      <text x="58" y="284" fill="#a6acb8" fontSize="13" fontFamily="Inter, sans-serif">
        Rear
      </text>
      <text x="548" y="284" fill="#a6acb8" fontSize="13" fontFamily="Inter, sans-serif">
        Front
      </text>
    </svg>
  );
}

export function ProtectionExplorer({ onConfigureEstimate }: ProtectionExplorerProps) {
  const [body, setBody] = useState<BlueprintBody>('sports');
  const [tierId, setTierId] = useState<CoverageTierId>('track-pack');
  const [finish, setFinish] = useState<FilmFinishId>('gloss');
  const [inspectedPanel, setInspectedPanel] = useState<PanelZoneKey>('front-bumper');

  const activeTier =
    COVERAGE_TIERS.find((tier) => tier.id === tierId) ?? COVERAGE_TIERS[1];
  const displayPrice = body === 'sports' ? activeTier.sportsPrice : activeTier.suvPrice;

  const panelDetail = PANEL_ZONE_DETAILS[inspectedPanel];
  const isPanelCovered = activeTier.coveredPanels.includes(inspectedPanel);

  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      className="border-t border-white/[0.1] bg-[#0a0b0d] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading + Connected Coverage Tier Control */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 id="coverage-heading" className="type-heading text-[#f4f5f3]">
              See exactly which panels are protected.
            </h2>
            <p className="mt-4 max-w-[58ch] type-body text-[#a6acb8]">
              Switch between Sports Car and SUV proportions, click or hover any panel on the
              blueprint to inspect wear risk, and toggle Optical Gloss against Satin Stealth.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Paint protection film coverage tiers"
            className="grid w-full grid-cols-1 gap-1 rounded-md border border-white/[0.14] bg-[#13151a] p-1 sm:inline-flex sm:w-auto sm:gap-0 lg:self-auto"
          >
            {COVERAGE_TIERS.map((tier) => {
              const selected = tier.id === activeTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTierId(tier.id)}
                  className={`min-h-[40px] rounded px-4 py-2 type-sm font-medium whitespace-nowrap t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b] ${
                    selected
                      ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                      : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                  }`}
                >
                  {tier.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Blueprint Stage + Clean Hairline Panel Breakdown */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            {/* Blueprint Controls: Vehicle Body + Gloss/Stealth Finish */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.12] pb-5">
              <div
                role="tablist"
                aria-label="Vehicle silhouette"
                className="inline-flex rounded-md border border-white/[0.14] bg-[#13151a] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={body === 'sports'}
                  onClick={() => setBody('sports')}
                  className={`min-h-[36px] rounded px-3.5 py-1.5 type-sm font-medium t-surface cursor-pointer ${
                    body === 'sports'
                      ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                      : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                  }`}
                >
                  Sports car / Sedan
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={body === 'suv'}
                  onClick={() => setBody('suv')}
                  className={`min-h-[36px] rounded px-3.5 py-1.5 type-sm font-medium t-surface cursor-pointer ${
                    body === 'suv'
                      ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                      : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                  }`}
                >
                  SUV / Truck
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Film finish preview"
                className="inline-flex rounded-md border border-white/[0.14] bg-[#13151a] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={finish === 'gloss'}
                  onClick={() => setFinish('gloss')}
                  className={`min-h-[36px] rounded px-3.5 py-1.5 type-sm font-medium t-surface cursor-pointer ${
                    finish === 'gloss'
                      ? 'bg-[#c81e2b] text-white'
                      : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                  }`}
                >
                  Optical Gloss
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={finish === 'stealth'}
                  onClick={() => setFinish('stealth')}
                  className={`min-h-[36px] rounded px-3.5 py-1.5 type-sm font-medium t-surface cursor-pointer ${
                    finish === 'stealth'
                      ? 'bg-[#d1d6de] text-[#0a0b0d]'
                      : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                  }`}
                >
                  Satin Stealth
                </button>
              </div>
            </div>

            {/* Interactive SVG Coverage Diagram + Inline Panel Inspector */}
            <div className="mt-6 rounded-lg bg-[#111318] px-4 py-8 sm:px-8 sm:py-9">
              <VehicleBlueprintSvg
                body={body}
                covered={activeTier.coveredPanels}
                finish={finish}
                inspectedPanel={inspectedPanel}
                onInspectPanel={setInspectedPanel}
              />

              {/* Live Panel Inspector Readout */}
              <div className="mt-6 border-t border-white/[0.1] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="type-subhead text-[#f4f5f3]">{panelDetail.label}</p>
                  {isPanelCovered ? (
                    <span className="type-sm font-medium text-[#e63946]">
                      Protected in {activeTier.name}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setTierId(panelDetail.minTier)}
                      className="type-sm font-semibold text-[#f4f5f3] underline decoration-[#c81e2b] underline-offset-4 hover:text-[#e63946] t-surface cursor-pointer"
                    >
                      Not in {activeTier.name}. Switch to {panelDetail.minTierLabel}
                    </button>
                  )}
                </div>
                <p className="mt-1.5 type-sm text-[#a6acb8]">{panelDetail.wearNote}</p>
              </div>

              {/* Compact Legend Row */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4 type-sm text-[#a6acb8]">
                <div className="flex items-center gap-5">
                  <span className="inline-flex items-center gap-2 text-[#f4f5f3]">
                    <span
                      aria-hidden="true"
                      className={`h-3 w-3 rounded-sm ${
                        finish === 'gloss' ? 'bg-[#c81e2b]' : 'bg-[#cfd4dc]'
                      }`}
                    />
                    Protected ({activeTier.coveredPanels.length} of 10 panels)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-sm border border-white/30 bg-white/[0.04]"
                    />
                    Uncovered paint
                  </span>
                </div>
                <span>Click or hover any panel to inspect</span>
              </div>
            </div>
          </div>

          {/* Right Specification Column */}
          <div className="lg:col-span-5 lg:border-l lg:border-white/[0.12] lg:pl-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.12] pb-4 type-sm">
              <span className="font-semibold text-[#f4f5f3]">{activeTier.name}</span>
              <span className="tabular text-[#a6acb8]">
                {activeTier.bayTime}, {activeTier.warranty}
              </span>
            </div>

            <h3 className="mt-6 type-subhead text-[#f4f5f3]">{activeTier.headline}</h3>
            <p className="mt-3 type-body text-[#a6acb8]">{activeTier.idealFor}</p>

            <ul className="mt-6 space-y-3 border-t border-white/[0.1] pt-6">
              {activeTier.panelList.map((panel) => (
                <li key={panel} className="flex items-start gap-3 type-body text-[#f4f5f3]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#e63946]" aria-hidden="true" />
                  <span>{panel}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/[0.12] pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="type-sm text-[#a6acb8]">
                    Starting for {body === 'sports' ? 'coupe / sedan' : 'SUV / truck'}
                  </p>
                  <p className="mt-1 font-display text-base font-semibold tabular text-[#f4f5f3]">
                    {displayPrice}
                  </p>
                </div>
                <div className="text-right">
                  <p className="type-sm text-[#a6acb8]">Selected finish</p>
                  <p className="mt-1 font-display text-base font-semibold text-[#f4f5f3]">
                    {finish === 'gloss' ? 'XPEL Ultimate Plus' : 'XPEL Stealth'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onConfigureEstimate({
                    vehicleClass: body === 'sports' ? 'coupe-sedan' : 'suv-crossover',
                    ppf: activeTier.id,
                    finish,
                  })
                }
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#c81e2b] px-6 py-3 type-body font-semibold text-white hover:bg-[#a81722] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Price this package in estimator</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
