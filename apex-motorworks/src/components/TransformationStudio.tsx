import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  MoveHorizontal,
  Plus,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  PORTFOLIO_BUILDS,
  TRANSFORMATION_CASES,
  type PortfolioFilter,
} from '../data/studioData';

interface TransformationStudioProps {
  onRequestQuote: (serviceName: string) => void;
}

const PORTFOLIO_FILTERS: { id: PortfolioFilter; label: string }[] = [
  { id: 'all', label: 'All builds' },
  { id: 'sports', label: 'Sports cars' },
  { id: 'suv-truck', label: 'SUVs & trucks' },
  { id: 'ppf-craft', label: 'Stealth & PPF' },
];

const ZOOM_LEVELS = [1, 2, 3] as const;
type ZoomLevel = (typeof ZOOM_LEVELS)[number];

export function TransformationStudio({ onRequestQuote }: TransformationStudioProps) {
  const [activeId, setActiveId] = useState(TRANSFORMATION_CASES[0].id);
  const [position, setPosition] = useState(50);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('all');
  const frameRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  // Lightbox state
  const [lightboxBuildId, setLightboxBuildId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<ZoomLevel>(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const lightboxImgRef = useRef<HTMLImageElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const prevBodyOverflowRef = useRef<string>('');
  const backdropPointerDownRef = useRef(false);
  const panGestureRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
  });

  const activeCase =
    TRANSFORMATION_CASES.find((item) => item.id === activeId) ?? TRANSFORMATION_CASES[0];

  const visibleBuilds =
    portfolioFilter === 'all'
      ? PORTFOLIO_BUILDS
      : PORTFOLIO_BUILDS.filter((build) => build.categories.includes(portfolioFilter));

  const activeLightboxIndex = lightboxBuildId
    ? visibleBuilds.findIndex((build) => build.id === lightboxBuildId)
    : -1;
  const activeLightboxBuild =
    activeLightboxIndex >= 0 ? visibleBuilds[activeLightboxIndex] : null;
  const isLightboxOpen = activeLightboxBuild !== null;

  const clampPan = useCallback((x: number, y: number, targetZoom: ZoomLevel) => {
    if (targetZoom <= 1) {
      return { x: 0, y: 0 };
    }
    const stage = stageRef.current;
    const img = lightboxImgRef.current;
    if (!stage || !img) {
      return { x: 0, y: 0 };
    }

    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;
    const baseW = img.offsetWidth;
    const baseH = img.offsetHeight;

    if (baseW === 0 || baseH === 0) {
      return { x: 0, y: 0 };
    }

    const maxX = Math.max(0, (baseW * targetZoom - stageW) / 2);
    const maxY = Math.max(0, (baseH * targetZoom - stageH) / 2);

    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }, []);

  const applyZoomLevel = useCallback(
    (nextZoom: ZoomLevel) => {
      if (nextZoom === 1) {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        return;
      }
      const ratio = nextZoom / zoom;
      setZoom(nextZoom);
      setPan((prevPan) => clampPan(prevPan.x * ratio, prevPan.y * ratio, nextZoom));
    },
    [zoom, clampPan]
  );

  const openLightbox = (buildId: string, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setLightboxBuildId(buildId);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsPanning(false);
  };

  const closeLightbox = useCallback((restoreFocus = true) => {
    setLightboxBuildId(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsPanning(false);
    panGestureRef.current.active = false;
    if (restoreFocus && lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  }, []);

  const handleStepBuild = useCallback(
    (direction: -1 | 1) => {
      if (visibleBuilds.length <= 1 || activeLightboxIndex < 0) return;
      const nextIndex =
        (activeLightboxIndex + direction + visibleBuilds.length) % visibleBuilds.length;
      setLightboxBuildId(visibleBuilds[nextIndex].id);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setIsPanning(false);
      panGestureRef.current.active = false;
    },
    [activeLightboxIndex, visibleBuilds]
  );

  const handleStepZoom = useCallback(
    (delta: -1 | 1) => {
      const idx = ZOOM_LEVELS.indexOf(zoom);
      const nextIdx = Math.max(0, Math.min(ZOOM_LEVELS.length - 1, idx + delta));
      applyZoomLevel(ZOOM_LEVELS[nextIdx]);
    },
    [zoom, applyZoomLevel]
  );

  const handleQuoteFromLightbox = (scope: string) => {
    document.body.style.overflow = prevBodyOverflowRef.current;
    closeLightbox(false);
    onRequestQuote(scope);
  };

  // Lock body scroll and move initial focus when lightbox opens
  useEffect(() => {
    if (!isLightboxOpen) return;

    prevBodyOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevBodyOverflowRef.current;
    };
  }, [isLightboxOpen]);

  // Keyboard navigation while lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleWindowKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox(true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStepBuild(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStepBuild(1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleStepZoom(1);
      } else if (e.key === '-') {
        e.preventDefault();
        handleStepZoom(-1);
      } else if (e.key === '0') {
        e.preventDefault();
        applyZoomLevel(1);
      }
    };

    window.addEventListener('keydown', handleWindowKeyDown);
    return () => window.removeEventListener('keydown', handleWindowKeyDown);
  }, [isLightboxOpen, closeLightbox, handleStepBuild, handleStepZoom, applyZoomLevel]);

  // Re-clamp pan cleanly on viewport resize
  useEffect(() => {
    if (!isLightboxOpen || zoom <= 1) return;

    const handleResize = () => {
      setPan((prevPan) => clampPan(prevPan.x, prevPan.y, zoom));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isLightboxOpen, zoom, clampPan]);

  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    panGestureRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
    };
  };

  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const gesture = panGestureRef.current;
    if (!gesture.active) return;

    const dx = e.clientX - gesture.startX;
    const dy = e.clientY - gesture.startY;

    if (!gesture.moved && Math.hypot(dx, dy) > 5) {
      gesture.moved = true;
    }

    if (zoom > 1 && gesture.moved) {
      if (!isPanning) {
        setIsPanning(true);
      }
      setPan(clampPan(gesture.startPanX + dx, gesture.startPanY + dy, zoom));
    }
  };

  const handleStagePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const gesture = panGestureRef.current;
    if (!gesture.active) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasClick = e.type === 'pointerup' && !gesture.moved;
    gesture.active = false;
    setIsPanning(false);

    if (wasClick) {
      if (zoom === 1) {
        const stage = stageRef.current;
        if (stage) {
          const rect = stage.getBoundingClientRect();
          const ox = e.clientX - (rect.left + rect.width / 2);
          const oy = e.clientY - (rect.top + rect.height / 2);
          setZoom(2);
          setPan(clampPan(-ox, -oy, 2));
        } else {
          setZoom(2);
          setPan({ x: 0, y: 0 });
        }
      } else {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    }
  };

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
    <section
      id="transformations"
      aria-labelledby="transformations-heading"
      className="border-t border-white/[0.1] bg-[#0a0b0d] text-[#f4f5f3] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: Pixel-Locked Before & After Slider (Exterior + Cockpit) */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 id="transformations-heading" className="type-heading text-[#f4f5f3]">
              Everyday wear leveled to liquid glass.
            </h2>
            <p className="mt-4 max-w-[58ch] type-body text-[#a6acb8]">
              Drag across our exact-frame studio documentation to compare normal wash swirls,
              scratches, and scuffs against freshly corrected clearcoat, wrapped film, and matte
              cabin restoration.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Before and after documentation views"
            className="grid w-full grid-cols-2 gap-1 rounded-md border border-white/[0.14] bg-[#13151a] p-1 sm:inline-flex sm:w-auto sm:gap-0 lg:self-auto"
          >
            {TRANSFORMATION_CASES.map((item) => {
              const selected = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectCase(item.id)}
                  className={`min-h-[40px] rounded px-4 py-2 type-sm font-medium whitespace-nowrap t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b] ${
                    selected
                      ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                      : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Seamless Comparison Canvas */}
        <div className="mt-10">
          <div
            ref={frameRef}
            role="slider"
            tabIndex={0}
            aria-label={`Before and after slider for ${activeCase.vehicle}`}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-lg bg-[#13151a] cursor-ew-resize touch-none sm:aspect-[16/9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
          >
            {/* Base: AFTER (1:1 exact frame) */}
            {TRANSFORMATION_CASES.map((item) => {
              const isCurrent = item.id === activeCase.id;
              return (
                <img
                  key={`${item.id}-after`}
                  src={item.afterImage}
                  alt={item.afterAlt}
                  aria-hidden={!isCurrent}
                  draggable={false}
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center ${
                    isCurrent ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              );
            })}

            {/* Clipped: BEFORE (1:1 exact frame) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              {TRANSFORMATION_CASES.map((item) => {
                const isCurrent = item.id === activeCase.id;
                return (
                  <img
                    key={`${item.id}-before`}
                    src={item.beforeImage}
                    alt={item.beforeAlt}
                    aria-hidden={!isCurrent}
                    draggable={false}
                    className={`absolute inset-0 h-full w-full object-cover object-center ${
                      isCurrent ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                );
              })}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0a0b0d]/72 to-transparent"
            />

            <div className="pointer-events-none absolute top-4 left-5 text-left">
              <p className="type-sm font-semibold text-[#f4f5f3]">{activeCase.beforeCaption}</p>
              <p className="type-sm tabular text-[#dce0e6]">{activeCase.beforeReading}</p>
            </div>

            <div className="pointer-events-none absolute top-4 right-5 text-right">
              <p className="type-sm font-semibold text-[#f4f5f3]">{activeCase.afterCaption}</p>
              <p className="type-sm tabular text-[#dce0e6]">{activeCase.afterReading}</p>
            </div>

            <div
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/90"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#c81e2b] bg-[#0a0b0d] text-[#f4f5f3]">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 border-t border-white/[0.12] pt-7 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="type-sm tabular text-[#a6acb8]">
                {activeCase.vehicle}, {activeCase.bayDuration}
              </p>
              <h3 className="mt-2 type-subhead text-[#f4f5f3]">{activeCase.headline}</h3>
              <p className="mt-2.5 max-w-[62ch] type-body text-[#a6acb8]">{activeCase.summary}</p>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
              <label className="flex flex-1 flex-col gap-2 type-sm text-[#a6acb8] sm:max-w-[180px]">
                <span className="flex justify-between tabular">
                  <span>Reveal</span>
                  <span className="text-[#f4f5f3]">{Math.round(position)}%</span>
                </span>
                <input
                  type="range"
                  min={4}
                  max={96}
                  value={Math.round(position)}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  aria-label={`Adjust before and after reveal for ${activeCase.vehicle}`}
                  className="studio-range w-full"
                />
              </label>

              <button
                type="button"
                onClick={() => onRequestQuote(activeCase.quoteService)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#c81e2b] px-6 py-3 type-body font-semibold text-white hover:bg-[#a81722] t-surface whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Quote a similar build</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Part 2: Filterable Multi-Vehicle Recent Builds & Wrapped-Edge Proof */}
        <div className="mt-24 border-t border-white/[0.12] pt-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="type-heading text-[#f4f5f3]">
                Recent Medford builds and wrapped-edge detail.
              </h2>
              <p className="mt-4 max-w-[58ch] type-body text-[#a6acb8]">
                Daily-driver SUVs, mountain trucks, and weekend exotics finished under the same
                climate-controlled bay standards, including tucked seams around lights and vents.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter recent builds"
              className="grid w-full grid-cols-2 gap-1 rounded-md border border-white/[0.14] bg-[#13151a] p-1 sm:inline-flex sm:w-auto sm:gap-0 lg:self-auto"
            >
              {PORTFOLIO_FILTERS.map((filter) => {
                const selected = filter.id === portfolioFilter;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setPortfolioFilter(filter.id)}
                    className={`min-h-[40px] rounded px-3.5 py-2 type-sm font-medium whitespace-nowrap t-surface cursor-pointer ${
                      selected
                        ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                        : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {visibleBuilds.map((build) => (
              <article key={build.id} className="group">
                <button
                  type="button"
                  onClick={(e) => openLightbox(build.id, e.currentTarget)}
                  aria-label={`Inspect and zoom ${build.vehicle}`}
                  className="relative block aspect-[3/2] w-full overflow-hidden rounded-lg bg-[#13151a] text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
                >
                  <img
                    src={build.image}
                    alt={build.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center t-transform group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.18] bg-[#0a0b0d]/80 text-[#f4f5f3] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 t-transform"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-white/[0.1] pb-3">
                  <h3 className="type-subhead text-[#f4f5f3]">{build.vehicle}</h3>
                  <span className="type-sm tabular text-[#a6acb8] shrink-0">{build.bayTime}</span>
                </div>
                <p className="mt-3 type-sm font-medium text-[#e63946]">{build.scope}</p>
                <p className="mt-1.5 type-body text-[#a6acb8]">{build.highlight}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Resolution Zoom & Pan Inspection Lightbox */}
      {activeLightboxBuild && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-build-title"
          className="fixed inset-0 z-50 flex flex-col bg-[#0a0b0d]/95 backdrop-blur-md text-[#f4f5f3]"
          onPointerDown={(e) => {
            backdropPointerDownRef.current = e.target === e.currentTarget;
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget && backdropPointerDownRef.current) {
              closeLightbox(true);
            }
            backdropPointerDownRef.current = false;
          }}
        >
          {/* Top Inspection Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.1] px-4 py-3 sm:px-8 sm:py-4">
            <div className="flex items-center gap-4">
              <span className="type-sm tabular text-[#f4f5f3]">
                {activeLightboxIndex + 1} / {visibleBuilds.length}
              </span>
              <span className="hidden type-sm text-[#a6acb8] md:inline">
                {zoom > 1
                  ? 'Drag to pan across paint and wrapped edges, click to reset'
                  : 'Click image to inspect at 2x magnification'}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Connected Segmented Zoom Controls */}
              <div
                role="group"
                aria-label="Zoom controls"
                className="inline-flex items-center rounded-md border border-white/[0.14] bg-[#13151a] p-1"
              >
                <button
                  type="button"
                  onClick={() => handleStepZoom(-1)}
                  disabled={zoom === 1}
                  aria-label="Zoom out"
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded text-[#f4f5f3] hover:bg-white/[0.08] disabled:opacity-35 disabled:cursor-not-allowed t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="mx-1 flex items-center border-x border-white/[0.1] px-1">
                  {ZOOM_LEVELS.map((level) => {
                    const selected = zoom === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => applyZoomLevel(level)}
                        className={`min-h-[36px] rounded px-2.5 sm:px-3 type-sm font-medium tabular t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b] ${
                          selected
                            ? 'bg-[#f4f5f3] text-[#0a0b0d]'
                            : 'text-[#a6acb8] hover:text-[#f4f5f3]'
                        }`}
                      >
                        {level}x
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleStepZoom(1)}
                  disabled={zoom === 3}
                  aria-label="Zoom in"
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded text-[#f4f5f3] hover:bg-white/[0.08] disabled:opacity-35 disabled:cursor-not-allowed t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closeLightbox(true)}
                aria-label="Close inspection lightbox"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/[0.16] bg-[#13151a] px-3 sm:px-4 type-sm font-medium text-[#f4f5f3] hover:border-white/[0.32] hover:bg-white/[0.08] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Center Interactive Stage */}
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-16 sm:py-6"
            onPointerDown={(e) => {
              backdropPointerDownRef.current = e.target === e.currentTarget;
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget && backdropPointerDownRef.current) {
                closeLightbox(true);
              }
              backdropPointerDownRef.current = false;
            }}
          >
            {visibleBuilds.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStepBuild(-1);
                }}
                aria-label="Previous build"
                className="absolute left-3 sm:left-5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md border border-white/[0.18] bg-[#0a0b0d]/85 text-[#f4f5f3] hover:border-white/[0.38] hover:bg-[#13151a] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <div
              ref={stageRef}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              onClick={(e) => e.stopPropagation()}
              className={`relative flex h-full w-full max-w-6xl items-center justify-center overflow-hidden rounded-lg border border-white/[0.1] bg-[#13151a]/75 select-none touch-none ${
                zoom === 1
                  ? 'cursor-zoom-in'
                  : isPanning
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
              }`}
            >
              <img
                ref={lightboxImgRef}
                key={activeLightboxBuild.id}
                src={activeLightboxBuild.image}
                alt={activeLightboxBuild.imageAlt}
                draggable={false}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transformOrigin: 'center center',
                }}
                className={`pointer-events-none block max-h-full max-w-full w-auto h-auto select-none ${
                  isPanning ? '' : 't-transform'
                }`}
              />
            </div>

            {visibleBuilds.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStepBuild(1);
                }}
                aria-label="Next build"
                className="absolute right-3 sm:right-5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md border border-white/[0.18] bg-[#0a0b0d]/85 text-[#f4f5f3] hover:border-white/[0.38] hover:bg-[#13151a] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e2b]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Build Specs & Single CTA */}
          <div className="border-t border-white/[0.1] bg-[#0a0b0d] px-4 py-4 sm:px-8 sm:py-5">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 id="lightbox-build-title" className="type-subhead text-[#f4f5f3]">
                    {activeLightboxBuild.vehicle}
                  </h3>
                  <span className="type-sm tabular text-[#a6acb8]">
                    {activeLightboxBuild.bayTime}
                  </span>
                </div>
                <p className="mt-1 type-sm font-medium text-[#e63946]">
                  {activeLightboxBuild.scope}
                </p>
                <p className="mt-1 hidden type-sm text-[#a6acb8] sm:block">
                  {activeLightboxBuild.highlight}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleQuoteFromLightbox(activeLightboxBuild.scope)}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#c81e2b] px-6 py-3 type-body font-semibold text-white hover:bg-[#a81722] t-surface whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Quote a similar build</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

