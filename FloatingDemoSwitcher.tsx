import { Maximize2, Minimize2, MessageSquare } from 'lucide-react';
import type { DemoTier } from '../data/studioData';

interface FloatingDemoSwitcherProps {
  activeTier: DemoTier;
  onSelectTier: (tier: DemoTier) => void;
  onJumpToSmsDemo: () => void;
  minimized: boolean;
  onToggleMinimize: () => void;
}

export function FloatingDemoSwitcher({
  activeTier,
  onSelectTier,
  onJumpToSmsDemo,
  minimized,
  onToggleMinimize,
}: FloatingDemoSwitcherProps) {
  if (minimized) {
    return (
      <div className="fixed bottom-4 left-4 z-50">
        <button
          type="button"
          onClick={onToggleMinimize}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/14 bg-[#0B0D11]/94 px-3.5 py-2 text-xs font-medium text-[#F6F7F9] shadow-2xl backdrop-blur-md transition-colors hover:border-[#C81E2B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
          aria-label="Expand KCG Demo Switcher"
        >
          <span className="font-semibold text-[#F0525E]">KCG Demo</span>
          <Maximize2 className="h-3.5 w-3.5 text-[#9AA0AC]" />
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="KCG Consulting Tier Demo Switcher"
      className="fixed bottom-4 left-4 z-50 max-w-[calc(100vw-2rem)]"
    >
      <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/14 bg-[#0B0D11]/94 p-1.5 pl-3.5 text-xs text-[#F6F7F9] shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-md">
        <span className="font-display text-[11px] font-semibold tracking-wider text-[#9AA0AC] whitespace-nowrap mr-1">
          KCG Demo:
        </span>

        <div
          role="tablist"
          aria-label="Switch website tier"
          className="flex items-center gap-1 rounded-full bg-white/[0.05] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTier === 'tier1'}
            onClick={() => onSelectTier('tier1')}
            title="Tier 1 — $995 Setup + $149/mo"
            className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
              activeTier === 'tier1'
                ? 'bg-[#F6F7F9] text-[#07080A] shadow-sm'
                : 'text-[#D4D8E0] hover:text-white'
            }`}
          >
            Tier 1
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTier === 'tier2'}
            onClick={() => onSelectTier('tier2')}
            title="Tier 2 Luxury 3D — $1,495 Setup + $349/mo"
            className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B] ${
              activeTier === 'tier2'
                ? 'bg-[#C81E2B] text-white shadow-sm'
                : 'text-[#D4D8E0] hover:text-white'
            }`}
          >
            Tier 2 Luxury 3D
          </button>
        </div>

        <button
          type="button"
          onClick={onJumpToSmsDemo}
          title="Open 60-Second Missed-Call SMS Demo"
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#C81E2B]/40 bg-[#C81E2B]/14 px-2.5 py-1 text-[11px] font-semibold text-[#F6F7F9] transition-colors hover:border-[#DE2A38]/60 hover:bg-[#C81E2B]/24 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
        >
          <MessageSquare className="h-3 w-3 shrink-0 text-[#F0525E]" />
          <span className="hidden sm:inline">60s Demo</span>
        </button>

        <button
          type="button"
          onClick={onToggleMinimize}
          aria-label="Minimize demo switcher"
          title="Minimize KCG Demo pill"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#9AA0AC] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]"
        >
          <Minimize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
