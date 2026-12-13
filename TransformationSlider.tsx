import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import { TRANSFORMATION_CASES } from '../../data/studioData';
import { ResilientImage } from '../ResilientImage';

interface TransformationSliderProps {
  onRequestQuoteForCase?: (packageTitle: string) => void;
  defaultCaseId?: string;
}

export function TransformationSlider({
  onRequestQuoteForCase,
  defaultCaseId,
}: TransformationSliderProps) {
  const [activeId, setActiveId] = useState(defaultCaseId ?? TRANSFORMATION_CASES[0].id);
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const activeCase =
    TRANSFORMATION_CASES.find((item) => item.id === activeId) ?? TRANSFORMATION_CASES[0];

  const updatePosition = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(4, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(96, prev + 4));
    }
  };

  const handleSelectCase = (id: string) => {
    setActiveId(id);
    setPosition(50);
  };

  return (
    <div className="space-y-7">
      {/* Clean Segmented Selector for the 3 Same-GT3 Transformation Pairs */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Select Guards Red Porsche 911 GT3 transformation"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.09] bg-[#1A1F2B] p-1"
        >
          {TRANSFORMATION_CASES.map((item) => {
            const active = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectCase(item.id)}
                className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E] ${
                  active
                    ? 'bg-[#C81E2B] text-white'
                    : 'text-[#B4BBC6] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Split Quick Presets */}
        <div className="flex items-center gap-2 text-xs text-[#A8B1C0]">
          <button
            type="button"
            onClick={() => setPosition(86)}
            className="min-h-[38px] rounded-lg border border-white/[0.09] px-3 py-1 transition-colors hover:border-white/25 hover:text-white"
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className="min-h-[38px] rounded-lg border border-white/[0.09] px-3 py-1 transition-colors hover:border-white/25 hover:text-white"
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setPosition(14)}
            className="min-h-[38px] rounded-lg border border-white/[0.09] px-3 py-1 transition-colors hover:border-white/25 hover:text-white"
          >
            After
          </button>
        </div>
      </div>

      {/* 3D-Framed Titanium Gallery Frame */}
      <div className="titanium-glass-featured rounded-2xl p-3 sm:p-5">
        <div
          ref={frameRef}
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison for ${activeCase.vehicle}`}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-white/[0.09] bg-[#101319] cursor-ew-resize touch-none sm:aspect-[16/9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E]"
        >
          {/* Base Layer: AFTER */}
          <ResilientImage
            src={activeCase.afterImage}
            alt={activeCase.afterAlt}
            className={`pointer-events-none h-full w-full object-cover ${activeCase.afterImageClassName ?? 'object-center'}`}
            fallbackTitle={activeCase.afterLabel}
          />

          {/* Clipped Layer: BEFORE */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <ResilientImage
              src={activeCase.beforeImage}
              alt={activeCase.beforeAlt}
              className="h-full w-full object-cover object-center"
              fallbackTitle={activeCase.beforeLabel}
            />
          </div>

          {/* Discreet Corner Labels */}
          <div className="pointer-events-none absolute top-4 left-4 rounded-lg border border-white/12 bg-[#101319]/86 px-3 py-1.5 backdrop-blur-sm">
            <p className="text-[11px] font-medium text-[#D4D8E0]">{activeCase.beforeLabel}</p>
            <p className="font-mono-num text-[11px] text-[#A8B1C0]">{activeCase.beforeMetric}</p>
          </div>

          <div className="pointer-events-none absolute top-4 right-4 rounded-lg border border-white/20 bg-[#101319]/86 px-3 py-1.5 text-right backdrop-blur-sm">
            <p className="text-[11px] font-medium text-[#F6F7F9]">{activeCase.afterLabel}</p>
            <p className="font-mono-num text-[11px] text-[#F0525E]">{activeCase.afterMetric}</p>
          </div>

          {/* Razor-Thin Brushed-Platinum Vertical Handle with GT3 Crimson Accent Ring */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/85 shadow-[0_0_18px_rgba(255,255,255,0.45)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C81E2B] bg-[#101319]/94 text-[#F6F7F9] shadow-2xl">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Gallery Vehicle Spec Strip */}
        <div className="mt-5 flex flex-col justify-between gap-5 px-2 pb-1 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs text-[#A8B1C0]">
              <span>{activeCase.location}</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="font-mono-num">{activeCase.bayDuration}</span>
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F6F7F9] sm:text-2xl">
              {activeCase.vehicle} — {activeCase.packageTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B4BBC6]">{activeCase.summary}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
            <input
              type="range"
              min={4}
              max={96}
              value={Math.round(position)}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label={`Adjust before and after slider for ${activeCase.vehicle}`}
              className="w-full accent-[#C81E2B] sm:w-36"
            />
            {onRequestQuoteForCase && (
              <button
                type="button"
                onClick={() => onRequestQuoteForCase(activeCase.tabLabel)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/18 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#F6F7F9] transition-colors hover:border-[#C81E2B] hover:bg-[#C81E2B] hover:text-white whitespace-nowrap"
              >
                <span>Quote Similar Build</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
