import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { STUDIO_INFO, type Tier2Tab } from '../../data/studioData';

export interface QuotePrefillPayload {
  service?: string;
  vehicle?: string;
  paintColor?: string;
  notes?: string;
}

interface Tier2AiConciergeProps {
  activeTab: Tier2Tab;
  onNavigateTab: (tab: Tier2Tab) => void;
  onPrefillQuote: (payload: QuotePrefillPayload) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedTab?: Tier2Tab;
  suggestedLabel?: string;
  prefill?: QuotePrefillPayload;
}

const DEFAULT_AGENT_ENDPOINT = 'https://kcg-agent.kris24greer.workers.dev';

const APEX_KNOWLEDGE_BASE = `
Studio: ${STUDIO_INFO.name} (${STUDIO_INFO.address}, ${STUDIO_INFO.city}, OR)
Hours: ${STUDIO_INFO.hours} | Phone: ${STUDIO_INFO.phone} | Rating: ${STUDIO_INFO.googleRating} (${STUDIO_INFO.reviewCount} Google reviews)
Services & Starting Pricing:
- Full Front Track Pack PPF: from $2,195 (8.5-mil self-healing TPU, bumper, full hood, fenders, mirrors, A-pillars)
- Full-Body Gloss or Satin Stealth PPF: from $5,950 (complete exterior coverage with wrapped edges)
- Multi-Stage Paint Correction: from $850 (ultrasonic paint depth mapping + swirl/defect removal)
- Flagship 9H SiO2 Ceramic Coating: from $1,295 (hydrophobic multi-year gloss & chemical protection)
- Ceramic Maintenance & Decontamination Detail: from $225
Notes: Final pricing depends on vehicle size, paint condition, and film finish. Appointments are by reservation in Medford, OR.
Valid navigation tabs for suggestedAction.tab: #quote, #services, #transformations, #reviews, #demo
`.trim();

const STARTER_PROMPTS = [
  'PPF & ceramic pricing for a 911 GT3',
  'Before & after paint correction results',
  'Book a quote for my vehicle',
  'How fast is your 60-sec lead response?',
];

function mapWorkerTab(rawTab?: string): Tier2Tab | undefined {
  if (!rawTab) return undefined;
  const cleaned = rawTab.replace(/^#/, '').trim().toLowerCase();
  if (cleaned === 'quote' || cleaned === 'consultation' || cleaned === 'contact') return 'quote';
  if (cleaned === 'services' || cleaned === 'coverage' || cleaned === 'packages') return 'services';
  if (cleaned === 'transformations' || cleaned === 'gallery' || cleaned === 'before-after') return 'transformations';
  if (cleaned === 'reviews' || cleaned === 'team' || cleaned === 'craft') return 'reviews';
  if (cleaned === 'demo' || cleaned === '60-sec') return 'demo';
  return undefined;
}

function buildLocalConciergeReply(input: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = input.toLowerCase();

  const vehicleMatch = input.match(
    /\b(19\d{2}|20\d{2})\s+([a-z0-9\-]+(?:\s+[a-z0-9\-]+){0,3})/i
  );
  const detectedVehicle = vehicleMatch ? `${vehicleMatch[1]} ${vehicleMatch[2].trim()}` : undefined;

  if (q.includes('quote') || q.includes('book') || q.includes('estimate') || q.includes('price') || q.includes('pricing') || q.includes('cost') || q.includes('ppf') || q.includes('ceramic')) {
    const wantsFullBody = q.includes('full') || q.includes('stealth') || q.includes('satin');
    const wantsCeramic = q.includes('ceramic') || q.includes('coating');
    const serviceLabel = wantsFullBody
      ? 'Full-Body Gloss or Satin Stealth PPF'
      : wantsCeramic && !q.includes('ppf')
      ? 'Flagship SiO2 Ceramic Coating'
      : 'Full Front Track Pack PPF';

    return {
      text: `${STUDIO_INFO.name} in ${STUDIO_INFO.city} offers Full Front Track Pack PPF (from $2,195), Full-Body Gloss or Satin Stealth PPF (from $5,950), Multi-Stage Paint Correction (from $850), and Flagship SiO2 Ceramic Coating (from $1,295). I can jump you straight to the quote builder with ${serviceLabel} pre-selected${detectedVehicle ? ` for your ${detectedVehicle}` : ''}.`,
      suggestedTab: 'quote',
      suggestedLabel: 'Open Quote Form (Pre-Filled)',
      prefill: {
        service: serviceLabel,
        vehicle: detectedVehicle,
        notes: input.trim(),
      },
    };
  }

  if (q.includes('before') || q.includes('after') || q.includes('transform') || q.includes('photo') || q.includes('slider') || q.includes('zone')) {
    return {
      text: `You can inspect interactive before-and-after comparisons and protection zones on the Transformations tab, including paint correction, stealth PPF, and cockpit restoration.`,
      suggestedTab: 'transformations',
      suggestedLabel: 'View Transformations',
    };
  }

  if (q.includes('60-sec') || q.includes('60 sec') || q.includes('sms') || q.includes('lead') || q.includes('response') || q.includes('demo')) {
    return {
      text: `Our Tier 2 lead engine demonstrates sub-60-second automated SMS/concierge follow-up so inquiries from Medford, Ashland, and Grants Pass get immediate engagement.`,
      suggestedTab: 'demo',
      suggestedLabel: 'Launch 60-Sec Demo',
    };
  }

  if (q.includes('review') || q.includes('craft') || q.includes('hour') || q.includes('where') || q.includes('address') || q.includes('medford')) {
    return {
      text: `${STUDIO_INFO.name} is located at ${STUDIO_INFO.address} (${STUDIO_INFO.hours}) with a ${STUDIO_INFO.googleRating} rating across ${STUDIO_INFO.reviewCount} reviews. Explore our process and client reviews anytime.`,
      suggestedTab: 'reviews',
      suggestedLabel: 'See Reviews & Craft',
    };
  }

  return {
    text: `I'm the Studio AI Concierge for ${STUDIO_INFO.name} in ${STUDIO_INFO.city}. Ask about PPF, ceramic coating, paint correction, before-and-after results, or request a tailored quote.`,
    suggestedTab: 'services',
    suggestedLabel: 'Explore Services',
  };
}

export function Tier2AiConcierge({
  activeTab,
  onNavigateTab,
  onPrefillQuote,
}: Tier2AiConciergeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Welcome to ${STUDIO_INFO.name} (${STUDIO_INFO.city}). Ask about PPF, ceramic coating, or paint correction—or tell me your vehicle to pre-fill a quote.`,
      suggestedTab: 'quote',
      suggestedLabel: 'Go to Quote Builder',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isTyping]);

  const resetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        text: `Welcome to ${STUDIO_INFO.name} (${STUDIO_INFO.city}). Ask about PPF, ceramic coating, or paint correction—or tell me your vehicle to pre-fill a quote.`,
        suggestedTab: 'quote',
        suggestedLabel: 'Go to Quote Builder',
      },
    ]);
    setInput('');
  };

  const handleSend = async (rawText?: string) => {
    const content = (rawText ?? input).trim();
    if (!content || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: content,
    };

    const nextConversation = [...messages, userMsg];
    setMessages(nextConversation);
    if (!rawText) setInput('');
    setIsTyping(true);

    const fallback = buildLocalConciergeReply(content);
    const endpoint =
      (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_KCG_AGENT_URL ||
      DEFAULT_AGENT_ENDPOINT;

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 12000);

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextConversation.slice(-10).map((m) => ({
            role: m.role,
            text: m.text,
          })),
          siteContext: {
            businessName: STUDIO_INFO.name,
            location: `${STUDIO_INFO.city}, OR`,
            phone: STUDIO_INFO.phone,
            hours: STUDIO_INFO.hours,
            activeTab,
            knowledgeBase: APEX_KNOWLEDGE_BASE,
          },
        }),
      });

      window.clearTimeout(timeout);

      if (res.ok) {
        const data = (await res.json()) as {
          reply?: string;
          message?: string;
          text?: string;
          suggestedAction?: { label?: string; tab?: string };
          prefillData?: {
            name?: string;
            phone?: string;
            email?: string;
            serviceType?: string;
            notes?: string;
          };
        };

        const remoteText = data.reply || data.message || data.text;
        if (remoteText && typeof remoteText === 'string') {
          const mappedTab = mapWorkerTab(data.suggestedAction?.tab) ?? fallback.suggestedTab;
          const mappedLabel =
            data.suggestedAction?.label?.trim() || fallback.suggestedLabel;

          const hasRemotePrefill =
            Boolean(data.prefillData?.serviceType?.trim()) ||
            Boolean(data.prefillData?.notes?.trim());

          const mergedPrefill: QuotePrefillPayload | undefined = hasRemotePrefill
            ? {
                service: data.prefillData?.serviceType?.trim() || fallback.prefill?.service,
                vehicle: fallback.prefill?.vehicle,
                notes: data.prefillData?.notes?.trim() || fallback.prefill?.notes || content,
              }
            : fallback.prefill;

          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: 'assistant',
              text: remoteText,
              suggestedTab: mappedTab,
              suggestedLabel: mappedLabel,
              prefill: mergedPrefill,
            },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch {
      // Fall back smoothly to local concierge response when offline or endpoint is unreachable
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        ...fallback,
      },
    ]);
    setIsTyping(false);
  };

  const applySuggestion = (msg: ChatMessage) => {
    if (msg.prefill) {
      onPrefillQuote(msg.prefill);
    }
    if (msg.suggestedTab) {
      onNavigateTab(msg.suggestedTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask Studio AI Concierge"
          className="mb-3 flex h-[470px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#12161F]/95 text-[#F6F7F9] shadow-2xl backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0D1017] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C81E2B]/20 text-[#F04452] ring-1 ring-[#C81E2B]/40">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-white uppercase">
                  Ask Studio AI
                </p>
                <p className="text-[11px] text-[#9BA5B4]">
                  Apex Motorworks · Tier 2 Concierge
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                className="rounded-lg p-1.5 text-[#9BA5B4] transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close concierge"
                className="rounded-lg p-1.5 text-[#9BA5B4] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-xs leading-relaxed"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                    m.role === 'user'
                      ? 'bg-[#C81E2B] text-white'
                      : 'border border-white/10 bg-[#1A202C] text-[#E5E9F0]'
                  }`}
                >
                  {m.text}
                </div>

                {m.role === 'assistant' && m.suggestedTab && (
                  <button
                    type="button"
                    onClick={() => applySuggestion(m)}
                    className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#C81E2B]/40 bg-[#C81E2B]/15 px-3 py-1 text-[11px] font-medium text-[#FF7A85] transition hover:bg-[#C81E2B]/25"
                  >
                    <span>{m.suggestedLabel ?? 'Continue'}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-[11px] text-[#9BA5B4]">
                <Bot className="h-3.5 w-3.5 animate-pulse text-[#F04452]" />
                <span>Studio AI is checking details...</span>
              </div>
            )}
          </div>

          {/* Starter prompts */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 bg-[#0F131B] px-3 py-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#C5CDD9] transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#0D1017] p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about PPF, ceramic, or a quote..."
              className="flex-1 rounded-xl border border-white/10 bg-[#171C27] px-3 py-2 text-xs text-white placeholder-[#7E8796] focus:border-[#C81E2B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C81E2B] text-white transition hover:bg-[#DF2635] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#12161F] px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xl transition hover:border-[#C81E2B]/60 hover:bg-[#181E2A]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C81E2B] text-white transition group-hover:scale-105">
          <MessageSquare className="h-3.5 w-3.5" />
        </span>
        <span>Ask Studio AI</span>
      </button>
    </div>
  );
}
