import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ESTIMATOR_ADDONS,
  ESTIMATOR_CORRECTION_OPTIONS,
  ESTIMATOR_PPF_OPTIONS,
  ESTIMATOR_VEHICLES,
  type CoverageTierId,
  type FilmFinishId,
  type VehicleClassId,
} from '../data/studioData';

export interface EstimateTransfer {
  vehicleClassLabel: string;
  summaryLine: string;
  priceRange: string;
  selectedScopeLabels: string[];
}

interface PackageEstimatorProps {
  preset?: {
    vehicleClass: VehicleClassId;
    ppf: CoverageTierId;
    finish: FilmFinishId;
  };
  onLockEstimate: (estimate: EstimateTransfer) => void;
}

export function PackageEstimator({ preset, onLockEstimate }: PackageEstimatorProps) {
  const [vehicleClass, setVehicleClass] = useState<VehicleClassId>('coupe-sedan');
  const [ppfId, setPpfId] = useState<'none' | CoverageTierId>('full-front');
  const [finish, setFinish] = useState<FilmFinishId>('gloss');
  const [correctionId, setCorrectionId] = useState<'prep' | 'stage1' | 'stage2'>('prep');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['ceramic']);

  useEffect(() => {
    if (!preset) return;
    setVehicleClass(preset.vehicleClass);
    setPpfId(preset.ppf);
    setFinish(preset.finish);
  }, [preset]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const vehicleObj =
    ESTIMATOR_VEHICLES.find((v) => v.id === vehicleClass) ?? ESTIMATOR_VEHICLES[0];
  const ppfObj =
    ESTIMATOR_PPF_OPTIONS.find((p) => p.id === ppfId) ?? ESTIMATOR_PPF_OPTIONS[1];
  const correctionObj =
    ESTIMATOR_CORRECTION_OPTIONS.find((c) => c.id === correctionId) ??
    ESTIMATOR_CORRECTION_OPTIONS[0];
  const activeAddons = ESTIMATOR_ADDONS.filter((a) => selectedAddons.includes(a.id));

  const stealthUpcharge = ppfId !== 'none' && finish === 'stealth' ? (ppfId === 'full-body' ? 450 : 200) : 0;

  const ppfScaled = Math.round((ppfObj.basePrice + stealthUpcharge) * vehicleObj.multiplier / 10) * 10;
  const correctionScaled =
    Math.round((correctionObj.basePrice * vehicleObj.multiplier) / 10) * 10;

  const lineItems: { label: string; amount: number }[] = [];
  if (ppfObj.id !== 'none') {
    lineItems.push({
      label: `${ppfObj.label} PPF (${finish === 'gloss' ? 'XPEL Gloss' : 'XPEL Stealth'})`,
      amount: ppfScaled,
    });
  }
  if (correctionObj.id !== 'prep') {
    lineItems.push({
      label: correctionObj.label,
      amount: correctionScaled,
    });
  }
  for (const addon of activeAddons) {
    const scaled =
      addon.id === 'ceramic'
        ? Math.round((addon.basePrice * vehicleObj.multiplier) / 10) * 10
        : addon.basePrice;
    lineItems.push({ label: addon.label, amount: scaled });
  }

  const totalLow = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const totalHigh = totalLow > 0 ? Math.round((totalLow * 1.12) / 50) * 50 : 0;

  const totalDaysRaw =
    ppfObj.days +
    correctionObj.days +
    activeAddons.reduce((sum, a) => sum + a.days, 0);
  const bayDaysLabel =
    totalDaysRaw === 0
      ? 'Select a service'
      : totalDaysRaw <= 1
        ? '1 bay day'
        : `${Math.ceil(totalDaysRaw)} to ${Math.ceil(totalDaysRaw) + 1} bay days`;

  const warrantyLabel =
    ppfObj.id !== 'none'
      ? '10-year XPEL film warranty (Carfax logged)'
      : activeAddons.some((a) => a.id === 'ceramic')
        ? '5-year 9H ceramic warranty'
        : 'Studio workmanship guarantee';

  const formatUsd = (val: number) => `$${val.toLocaleString('en-US')}`;

  const handleLock = () => {
    const labels = lineItems.map((l) => l.label);
    const range =
      totalLow > 0 ? `${formatUsd(totalLow)} to ${formatUsd(totalHigh)}` : 'Custom inspection';
    onLockEstimate({
      vehicleClassLabel: vehicleObj.label,
      summaryLine:
        labels.length > 0
          ? `${vehicleObj.label}: ${labels.join(', ')} (${range})`
          : `${vehicleObj.label}: Custom consultation`,
      priceRange: range,
      selectedScopeLabels: labels,
    });
  };

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="bg-[#0a0b0d] text-[#f4f5f3] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl border-b border-white/[0.12] pb-10">
          <h2 id="estimator-heading" className="type-heading text-[#f4f5f3]">
            Estimate your protection build.
          </h2>
          <p className="mt-4 max-w-[58ch] type-body text-[#a6acb8]">
            Choose your vehicle size, film coverage, correction stage, and add-ons for a realistic
            Medford studio price range and bay turnaround before you book.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Interactive Configurator */}
          <div className="space-y-9 lg:col-span-7">
            {/* 1. Vehicle Size */}
            <div>
              <p className="type-subhead text-[#f4f5f3] mb-3">Vehicle class</p>
              <div
                role="radiogroup"
                aria-label="Vehicle class"
                className="grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {ESTIMATOR_VEHICLES.map((v) => {
                  const active = v.id === vehicleClass;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setVehicleClass(v.id)}
                      className={`rounded-md border px-4 py-3.5 text-left t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b] ${
                        active
                          ? 'border-[#c81e2b] bg-[#c81e2b]/[0.12] text-[#f4f5f3]'
                          : 'border-white/[0.14] bg-[#13151a] text-[#a6acb8] hover:border-white/30 hover:text-[#f4f5f3]'
                      }`}
                    >
                      <p className="type-body font-semibold text-[#f4f5f3]">{v.label}</p>
                      <p className="mt-0.5 type-sm text-[#a6acb8]">{v.examples}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. PPF Coverage + Stealth Toggle */}
            <div className="border-t border-white/[0.1] pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                <p className="type-subhead text-[#f4f5f3]">Paint protection film (XPEL)</p>
                {ppfId !== 'none' && (
                  <label className="inline-flex items-center gap-2.5 type-sm text-[#d5d8df] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={finish === 'stealth'}
                      onChange={(e) => setFinish(e.target.checked ? 'stealth' : 'gloss')}
                      className="h-4 w-4 accent-[#c81e2b]"
                    />
                    <span>Convert to Satin Stealth finish</span>
                  </label>
                )}
              </div>

              <div
                role="radiogroup"
                aria-label="Paint protection film coverage"
                className="grid grid-cols-2 gap-1 rounded-md border border-white/[0.14] bg-[#13151a] p-1 sm:grid-cols-4"
              >
                {ESTIMATOR_PPF_OPTIONS.map((opt) => {
                  const active = opt.id === ppfId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPpfId(opt.id)}
                      className={`min-h-[42px] rounded px-3 py-2 type-sm font-medium t-surface cursor-pointer ${
                        active
                          ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                          : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Paint Correction Stage */}
            <div className="border-t border-white/[0.1] pt-8">
              <p className="type-subhead text-[#f4f5f3] mb-3">Paint correction</p>
              <div
                role="radiogroup"
                aria-label="Paint correction stage"
                className="grid grid-cols-1 gap-1 rounded-md border border-white/[0.14] bg-[#13151a] p-1 sm:grid-cols-3"
              >
                {ESTIMATOR_CORRECTION_OPTIONS.map((opt) => {
                  const active = opt.id === correctionId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setCorrectionId(opt.id)}
                      className={`min-h-[42px] rounded px-3 py-2 type-sm font-medium t-surface cursor-pointer ${
                        active
                          ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                          : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Add-On Protection */}
            <div className="border-t border-white/[0.1] pt-8">
              <p className="type-subhead text-[#f4f5f3] mb-3">Ceramic and cabin add-ons</p>
              <div className="space-y-3">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  const price =
                    addon.id === 'ceramic'
                      ? Math.round((addon.basePrice * vehicleObj.multiplier) / 10) * 10
                      : addon.basePrice;
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-center justify-between gap-4 rounded-md border px-4 py-3.5 t-surface ${
                        checked
                          ? 'border-[#c81e2b] bg-[#c81e2b]/[0.1]'
                          : 'border-white/[0.14] bg-[#13151a] hover:border-white/30'
                      }`}
                    >
                      <span className="flex items-center gap-3 type-body text-[#f4f5f3]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="h-4 w-4 accent-[#c81e2b] shrink-0"
                        />
                        <span>{addon.label}</span>
                      </span>
                      <span className="type-sm tabular font-semibold text-[#f4f5f3] shrink-0">
                        +{formatUsd(price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Estimate Dossier (Clean Hairline Framing) */}
          <div className="lg:col-span-5 lg:border-l lg:border-white/[0.12] lg:pl-10">
            <div className="border-b border-white/[0.12] pb-6">
              <p className="type-sm text-[#a6acb8]">Estimated investment ({vehicleObj.label})</p>
              <p className="mt-2 type-heading tabular text-[#f4f5f3]">
                {totalLow > 0 ? `${formatUsd(totalLow)} to ${formatUsd(totalHigh)}` : 'Custom quote'}
              </p>
              <p className="mt-2 type-sm text-[#a6acb8]">
                Final pricing is confirmed in person after ultrasonic clearcoat inspection.
              </p>
            </div>

            {/* Itemized Breakdown */}
            <div className="border-b border-white/[0.12] py-6">
              <p className="type-sm font-semibold text-[#f4f5f3] mb-4">Included in this build</p>
              {lineItems.length === 0 ? (
                <p className="type-sm text-[#a6acb8]">
                  Select film coverage, paint correction, or an add-on to calculate your build.
                </p>
              ) : (
                <dl className="space-y-3 type-sm">
                  {lineItems.map((item) => (
                    <div key={item.label} className="flex items-baseline justify-between gap-4">
                      <dt className="text-[#d5d8df]">{item.label}</dt>
                      <dd className="tabular font-medium text-[#f4f5f3] shrink-0">
                        {formatUsd(item.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {/* Bay Time & Warranty Metadata */}
            <dl className="divide-y divide-white/[0.08] border-b border-white/[0.12] type-sm">
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#a6acb8]">Estimated bay time</dt>
                <dd className="tabular font-medium text-[#f4f5f3]">{bayDaysLabel}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-[#a6acb8]">Warranty coverage</dt>
                <dd className="text-right font-medium text-[#f4f5f3]">{warrantyLabel}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleLock}
              className="mt-7 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-md bg-[#c81e2b] px-6 py-3 type-body font-semibold text-white hover:bg-[#a81722] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Carry this estimate to quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
