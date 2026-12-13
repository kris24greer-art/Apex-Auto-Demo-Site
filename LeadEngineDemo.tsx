import { useEffect, useRef, useState } from 'react';
import {
  BellRing,
  CalendarCheck,
  Check,
  CheckCheck,
  Clock,
  MessageSquare,
  Moon,
  PhoneCall,
  PhoneMissed,
  PhoneOff,
  RotateCcw,
  Send,
  User,
} from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';

type TriggerType = 'missed-call' | 'after-hours-quote';
type SimPhase = 'idle' | 'counting' | 'sent' | 'replied' | 'booked';

interface SmsMessage {
  id: string;
  sender: 'studio' | 'customer' | 'system';
  text: string;
  time: string;
  bookingCta?: boolean;
}

interface LeadEngineDemoProps {
  webhookUrl: string;
}

const DEMO_COUNTDOWN_SECONDS = 8;

export function LeadEngineDemo({ webhookUrl }: LeadEngineDemoProps) {
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [triggerType, setTriggerType] = useState<TriggerType>('missed-call');
  const [phase, setPhase] = useState<SimPhase>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [messages, setMessages] = useState<SmsMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedService, setSelectedService] = useState('Awaiting client reply...');
  const [ownerAlertVisible, setOwnerAlertVisible] = useState(false);
  const [ownerSentLink, setOwnerSentLink] = useState(false);
  const [callingClient, setCallingClient] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<'none' | 'sent' | 'error'>('none');

  const intervalRef = useRef<number | null>(null);
  const timeoutRefs = useRef<number[]>([]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const clientName = visitorName.trim() || 'Alex';
  const clientPhone = visitorPhone.trim() || '(541) 555-0182';

  const clearTimers = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    timeoutRefs.current.forEach((id) => window.clearTimeout(id));
    timeoutRefs.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isTyping]);

  const dispatchWebhookIfReady = async (trigger: TriggerType) => {
    const cleanUrl = webhookUrl.trim();
    if (!cleanUrl || !visitorPhone.trim()) {
      setWebhookStatus('none');
      return;
    }
    try {
      const response = await fetch(cleanUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientName,
          phone: visitorPhone.trim(),
          triggerType: trigger,
          studioName: STUDIO_INFO.name,
        }),
      });
      setWebhookStatus(response.ok ? 'sent' : 'error');
    } catch {
      setWebhookStatus('error');
    }
  };

  const startDemo = (trigger: TriggerType) => {
    clearTimers();
    setTriggerType(trigger);
    setPhase('counting');
    setElapsedMs(0);
    setOwnerAlertVisible(false);
    setOwnerSentLink(false);
    setCallingClient(false);
    setSelectedService(
      trigger === 'missed-call'
        ? 'Missed Bay Call — Qualifying via SMS'
        : 'After-Hours Quote — Qualifying via SMS'
    );

    const timeStamp = trigger === 'missed-call' ? '2:18 PM' : '8:30 PM';
    setMessages([
      {
        id: 'sys-start',
        sender: 'system',
        text:
          trigger === 'missed-call'
            ? `Missed call to ${STUDIO_INFO.name} (${STUDIO_INFO.phone}) · Team installing PPF in Bay 01`
            : `After-hours website inquiry submitted at 8:30 PM`,
        time: timeStamp,
      },
    ]);

    void dispatchWebhookIfReady(trigger);

    const startedAt = Date.now();
    intervalRef.current = window.setInterval(() => {
      const diff = Date.now() - startedAt;
      const capped = Math.min(diff, DEMO_COUNTDOWN_SECONDS * 1000);
      setElapsedMs(capped);

      if (diff >= 5000 && diff < DEMO_COUNTDOWN_SECONDS * 1000) {
        setIsTyping(true);
      }

      if (diff >= DEMO_COUNTDOWN_SECONDS * 1000) {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsTyping(false);
        setPhase('sent');
        setOwnerAlertVisible(true);

        const autoText =
          trigger === 'missed-call'
            ? `Hi ${clientName}, thanks for calling Apex Motorworks & Protection in Medford. Our specialists are currently in the installation bay—what vehicle are you looking to protect with PPF or ceramic coating? Reply here and we'll take care of you right away.`
            : `Hi ${clientName}, thank you for contacting Apex Motorworks & Protection tonight. Our Medford studio is closed for the evening, though I can share transparent starting pricing and reserve an inspection slot now—what vehicle are we protecting?`;

        setMessages((prev) => [
          ...prev,
          {
            id: 'studio-auto-1',
            sender: 'studio',
            text: autoText,
            time: timeStamp,
          },
        ]);
      }
    }, 50);
  };

  const handleQuickReply = (option: 'bronco-ppf' | 'ceramic-quote') => {
    if (phase !== 'sent') return;

    const replyText =
      option === 'bronco-ppf' ? '2024 Bronco — Full Front PPF' : 'Ceramic Coating Quote';

    setPhase('replied');
    setSelectedService(replyText);

    const timeStamp = triggerType === 'missed-call' ? '2:19 PM' : '8:31 PM';
    setMessages((prev) => [
      ...prev,
      {
        id: `cust-${Date.now()}`,
        sender: 'customer',
        text: replyText,
        time: timeStamp,
      },
    ]);

    setIsTyping(true);
    const tId = window.setTimeout(() => {
      setIsTyping(false);
      const studioReply =
        option === 'bronco-ppf'
          ? `Excellent choice, ${clientName}. For a 2024 Bronco, our Full Front Track Pack PPF starts at $2,195 (custom-plotted wrapped edges, 10-year self-healing warranty). We have an opening in Bay 02 Tuesday at 9:00 AM—would you like us to reserve it?`
          : `Happy to help, ${clientName}. Our Flagship 9H SiO2 Ceramic Coating starts at $1,295 and includes single-stage gloss enhancement plus infrared studio curing. We have a consultation window open Wednesday at 10:30 AM—shall I hold it for you?`;

      setMessages((prev) => [
        ...prev,
        {
          id: `studio-reply-${Date.now()}`,
          sender: 'studio',
          text: studioReply,
          time: timeStamp,
          bookingCta: true,
        },
      ]);
    }, 1050);
    timeoutRefs.current.push(tId);
  };

  const handleReserveSlot = () => {
    if (phase === 'booked') return;
    setPhase('booked');
    const timeStamp = triggerType === 'missed-call' ? '2:20 PM' : '8:32 PM';
    setMessages((prev) => [
      ...prev,
      {
        id: `cust-confirm-${Date.now()}`,
        sender: 'customer',
        text: 'Yes, please hold that bay appointment.',
        time: timeStamp,
      },
      {
        id: `studio-confirm-${Date.now()}`,
        sender: 'studio',
        text: `Reserved for you, ${clientName}. Calendar invite and directions to 1420 Crater Lake Ave in Medford have been sent. We look forward to welcoming you at Apex Motorworks.`,
        time: timeStamp,
      },
    ]);
  };

  const handleOwnerSendLink = () => {
    if (ownerSentLink) return;
    setOwnerSentLink(true);
    const timeStamp = triggerType === 'missed-call' ? '2:19 PM' : '8:31 PM';
    setMessages((prev) => [
      ...prev,
      {
        id: `owner-link-${Date.now()}`,
        sender: 'studio',
        text: `Direct concierge booking calendar sent by Studio Director → apexmotorworks.example/reserve`,
        time: timeStamp,
        bookingCta: phase !== 'booked',
      },
    ]);
  };

  const handleReset = () => {
    clearTimers();
    setPhase('idle');
    setElapsedMs(0);
    setMessages([]);
    setIsTyping(false);
    setOwnerAlertVisible(false);
    setOwnerSentLink(false);
    setCallingClient(false);
    setSelectedService('Awaiting client reply...');
    setWebhookStatus('none');
  };

  const remainingSec = Math.max(0, DEMO_COUNTDOWN_SECONDS - elapsedMs / 1000).toFixed(1);
  const progressPct = Math.min(100, (elapsedMs / (DEMO_COUNTDOWN_SECONDS * 1000)) * 100);

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#F0525E] uppercase">
            Tier 2 Signature Automation · Live Demo
          </p>
          <h1 className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl">
            60-Second Missed-Call Text-Back
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9DA5B4] sm:text-base">
            High-value PPF and ceramic clients rarely leave voicemails when a bay is busy. Enter
            your name below to experience an instant 8-second live simulation across both the
            customer and studio-owner phones.
          </p>
        </div>

        {/* Clean Countdown Readout */}
        <div className="titanium-glass-featured flex items-center gap-4 rounded-xl px-5 py-3.5 self-start lg:self-auto">
          <Clock className="h-4 w-4 text-[#F0525E] shrink-0" />
          <div>
            <p className="text-[11px] text-[#8E96A4]">Live Dispatch Countdown</p>
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono-num text-xl font-semibold text-[#F6F7F9]">
                {phase === 'idle' && '00:08.0s'}
                {phase === 'counting' && `00:0${remainingSec}s`}
                {(phase === 'sent' || phase === 'replied' || phase === 'booked') && 'Delivered'}
              </span>
              <span className="text-xs font-medium text-[#D4D8E0]">
                {phase === 'idle' && 'Ready'}
                {phase === 'counting' && 'Dispatching SMS...'}
                {(phase === 'sent' || phase === 'replied' || phase === 'booked') && '< 60s SLA Met'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Trigger Panel */}
      <div className="titanium-glass mt-10 rounded-2xl p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-3">
            <label
              htmlFor="demo-name"
              className="block text-xs font-medium text-[#D4D8E0] mb-2"
            >
              Your Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="demo-name"
                type="text"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder="e.g. Chris"
                className="min-h-[46px] w-full rounded-lg border border-white/12 bg-[#07080A] py-2.5 pr-3 pl-10 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="demo-phone"
              className="block text-xs font-medium text-[#D4D8E0] mb-2"
            >
              Phone Number (Optional)
            </label>
            <div className="relative">
              <PhoneCall className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="demo-phone"
                type="tel"
                value={visitorPhone}
                onChange={(e) => setVisitorPhone(e.target.value)}
                placeholder="(541) 555-0182"
                className="min-h-[46px] w-full rounded-lg border border-white/12 bg-[#07080A] py-2.5 pr-3 pl-10 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:col-span-6">
            <button
              type="button"
              onClick={() => startDemo('missed-call')}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#DE2A38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0525E]"
            >
              <PhoneMissed className="h-4 w-4 shrink-0" />
              <span>Simulate Missed Call (Team in Bay)</span>
            </button>

            <button
              type="button"
              onClick={() => startDemo('after-hours-quote')}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg border border-white/18 bg-[#161920] px-4 py-2.5 text-xs font-semibold text-[#F6F7F9] transition-colors hover:border-white/35 hover:bg-[#1E222B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4D8E0]"
            >
              <Moon className="h-4 w-4 shrink-0" />
              <span>Simulate After-Hours Quote</span>
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
          <div className="min-w-[200px] flex-1">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-[#C81E2B] transition-all duration-100"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#8E96A4]">
              {phase === 'idle' &&
                'Select either trigger above to watch both phones synchronize automatically.'}
              {phase === 'counting' &&
                `Trigger logged — preparing personalized studio text for ${clientName}...`}
              {phase === 'sent' &&
                'Instant SMS delivered. Tap a quick reply on the Customer Phone to test live qualification.'}
              {phase === 'replied' &&
                'Lead qualified. Reserve the bay slot on the left or push a direct calendar link from the right.'}
              {phase === 'booked' &&
                `Bay appointment secured for ${clientName} with zero interruption to the installation bay.`}
              {webhookStatus === 'sent' && ' · Live webhook POST delivered.'}
            </p>
          </div>

          {phase !== 'idle' && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-[#D4D8E0] transition-colors hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Minimal Architectural Dual-Phone Preview */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* LEFT PHONE: Customer's Phone */}
        <div className="flex flex-col">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-[#F6F7F9] uppercase">
              Customer&apos;s Phone
            </h2>
            <span className="text-xs text-[#8E96A4]">Instant Polite SMS</span>
          </div>

          <div className="mx-auto w-full max-w-[385px] rounded-[2.2rem] border border-white/12 bg-[#0D0F13] p-3 shadow-2xl">
            <div className="flex h-[510px] flex-col overflow-hidden rounded-[1.6rem] border border-white/[0.06] bg-[#08090C]">
              {/* Top Bar */}
              <div className="flex items-center justify-between bg-[#111317] px-5 py-2.5 text-[11px] text-[#8E96A4]">
                <span className="font-mono-num">
                  {triggerType === 'missed-call' ? '2:18' : '8:30'}
                </span>
                <div className="h-3.5 w-16 rounded-full bg-[#07080A]" aria-hidden="true" />
                <span>5G</span>
              </div>

              <div className="border-b border-white/[0.06] bg-[#111317] px-4 pb-3 pt-1 text-center">
                <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#F6F7F9] uppercase">
                  {STUDIO_INFO.wordmarkMain}
                </p>
                <p className="mt-0.5 text-[11px] text-[#8E96A4]">
                  {STUDIO_INFO.phone} · Medford, OR
                </p>
              </div>

              {/* Message Feed */}
              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 studio-scroll">
                {phase === 'idle' ? (
                  <div className="flex h-full flex-col items-center justify-center px-4 text-center">
                    <MessageSquare className="h-8 w-8 text-slate-600 mb-3" />
                    <p className="text-sm font-medium text-[#D4D8E0]">Awaiting Simulation</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      Trigger a missed call or after-hours quote above to preview the automated SMS
                      experience.
                    </p>
                  </div>
                ) : (
                  <>
                    {messages.map((msg) => {
                      if (msg.sender === 'system') {
                        return (
                          <div
                            key={msg.id}
                            className="mx-auto max-w-[94%] rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-center text-[11px] text-[#D4D8E0]"
                          >
                            {msg.text}
                          </div>
                        );
                      }

                      const isCustomer = msg.sender === 'customer';
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isCustomer ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                              isCustomer
                                ? 'rounded-br-sm bg-[#C81E2B] font-medium text-white'
                                : 'rounded-bl-sm border border-white/[0.08] bg-[#15181F] text-[#F6F7F9]'
                            }`}
                          >
                            <p>{msg.text}</p>
                            {msg.bookingCta && phase !== 'booked' && (
                              <button
                                type="button"
                                onClick={handleReserveSlot}
                                className="mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#C81E2B] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DE2A38]"
                              >
                                <CalendarCheck className="h-3.5 w-3.5" />
                                <span>Confirm Bay Appointment</span>
                              </button>
                            )}
                          </div>
                          <span className="mt-1 px-1 text-[10px] text-slate-500">
                            {msg.time}
                            {isCustomer && ' · Read'}
                          </span>
                        </div>
                      );
                    })}

                    {isTyping && (
                      <div className="flex items-start">
                        <div className="rounded-2xl rounded-bl-sm border border-white/[0.08] bg-[#15181F] px-3.5 py-2 text-xs text-[#8E96A4]">
                          Apex Concierge is typing...
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </>
                )}
              </div>

              {/* Quick Replies */}
              <div className="border-t border-white/[0.06] bg-[#111317] p-3">
                {phase === 'sent' ? (
                  <div>
                    <p className="mb-2 text-[11px] font-medium text-[#D4D8E0]">
                      Tap a quick reply as {clientName}:
                    </p>
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickReply('bronco-ppf')}
                        className="inline-flex min-h-[40px] w-full items-center justify-between rounded-lg border border-white/18 bg-[#181B22] px-3 py-2 text-left text-xs font-medium text-[#F6F7F9] transition-colors hover:border-[#C81E2B] hover:bg-[#C81E2B]/15"
                      >
                        <span>&ldquo;2024 Bronco — Full Front PPF&rdquo;</span>
                        <Send className="h-3.5 w-3.5 text-[#F0525E] shrink-0" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickReply('ceramic-quote')}
                        className="inline-flex min-h-[40px] w-full items-center justify-between rounded-lg border border-white/12 bg-[#181B22] px-3 py-2 text-left text-xs font-medium text-[#F6F7F9] transition-colors hover:border-white/30 hover:bg-white/10"
                      >
                        <span>&ldquo;Ceramic Coating Quote&rdquo;</span>
                        <Send className="h-3.5 w-3.5 text-[#D4D8E0] shrink-0" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between rounded-full border border-white/[0.08] bg-[#07080A] px-3.5 py-2 text-xs text-slate-500">
                    <span>
                      {phase === 'booked'
                        ? 'Bay reservation confirmed via SMS'
                        : 'Text Message · SMS'}
                    </span>
                    <CheckCheck className="h-4 w-4 text-slate-600" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PHONE: Shop Owner's Phone */}
        <div className="flex flex-col">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-[#F6F7F9] uppercase">
              Shop Owner&apos;s Phone
            </h2>
            <span className="text-xs text-[#8E96A4]">Instant Structured Lead Alert</span>
          </div>

          <div className="mx-auto w-full max-w-[385px] rounded-[2.2rem] border border-white/12 bg-[#0D0F13] p-3 shadow-2xl">
            <div className="relative flex h-[510px] flex-col overflow-hidden rounded-[1.6rem] border border-white/[0.06] bg-[#08090C]">
              <div className="flex items-center justify-between bg-[#111317] px-5 py-2.5 text-[11px] text-[#8E96A4]">
                <span className="font-mono-num">
                  {triggerType === 'missed-call' ? '2:18' : '8:30'}
                </span>
                <div className="h-3.5 w-16 rounded-full bg-[#07080A]" aria-hidden="true" />
                <span>5G</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#111317] px-4 py-3">
                <div>
                  <p className="font-display text-xs font-semibold tracking-[0.12em] text-[#F6F7F9] uppercase">
                    Apex Lead Concierge
                  </p>
                  <p className="text-[11px] text-[#8E96A4]">Studio Owner Dashboard</p>
                </div>
                <span className="font-mono-num text-[11px] font-medium text-[#F0525E]">
                  {ownerAlertVisible ? '1 Active Lead' : 'Standby'}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {!ownerAlertVisible ? (
                  <div className="flex h-full flex-col items-center justify-center px-4 text-center">
                    <BellRing className="h-8 w-8 text-slate-600 mb-3" />
                    <p className="text-sm font-medium text-[#D4D8E0]">
                      {phase === 'counting'
                        ? 'Dispatching Automated Text...'
                        : 'Waiting for Incoming Lead'}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {phase === 'counting'
                        ? `Countdown 00:0${remainingSec}s — Structured Lead Alert will appear here upon delivery.`
                        : 'Every missed call or after-hours quote arrives here structured with contact details and 1-tap actions.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-white/18 bg-[#14171E] p-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6F7F9]">
                          <BellRing className="h-3.5 w-3.5 text-[#F0525E]" />
                          New Studio Lead
                        </span>
                        <span className="font-mono-num text-[11px] text-[#8E96A4]">8.0s reply</span>
                      </div>

                      <div className="mt-3.5 space-y-2 border-t border-white/[0.08] pt-3 text-xs">
                        <div className="flex justify-between">
                          <span className="text-[#8E96A4]">Client</span>
                          <span className="font-medium text-[#F6F7F9]">{clientName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8E96A4]">Phone</span>
                          <span className="font-mono-num text-[#D4D8E0]">{clientPhone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#8E96A4]">Source</span>
                          <span className="text-[#D4D8E0]">
                            {triggerType === 'missed-call'
                              ? 'Missed Bay Call'
                              : 'After-Hours Quote'}
                          </span>
                        </div>
                        <div className="pt-1">
                          <p className="text-[11px] text-[#8E96A4]">Requested Scope</p>
                          <p className="mt-0.5 font-medium text-[#F6F7F9]">{selectedService}</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#111317] p-4">
                      <p className="text-[11px] font-medium text-[#8E96A4]">Automation Timeline</p>
                      <ul className="mt-2.5 space-y-2 text-xs">
                        <li className="flex items-center gap-2 text-emerald-400">
                          <Check className="h-3.5 w-3.5 shrink-0" />
                          <span>Instant text delivered in 8 seconds</span>
                        </li>
                        {(phase === 'replied' || phase === 'booked') && (
                          <li className="flex items-center gap-2 text-emerald-400">
                            <Check className="h-3.5 w-3.5 shrink-0" />
                            <span>Vehicle &amp; service scope captured</span>
                          </li>
                        )}
                        {ownerSentLink && (
                          <li className="flex items-center gap-2 text-[#D4D8E0]">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#F0525E]" />
                            <span>Booking calendar pushed to client SMS</span>
                          </li>
                        )}
                        {phase === 'booked' && (
                          <li className="flex items-center gap-2 font-medium text-emerald-300">
                            <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
                            <span>Medford Bay Slot Reserved</span>
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setCallingClient(true)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#191D26] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#242936]"
                      >
                        <PhoneCall className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>Call Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleOwnerSendLink}
                        disabled={ownerSentLink}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                          ownerSentLink
                            ? 'border border-white/10 bg-[#171A21] text-slate-500 cursor-default'
                            : 'bg-[#C81E2B] text-white hover:bg-[#DE2A38]'
                        }`}
                      >
                        <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>{ownerSentLink ? 'Link Sent' : 'Send Booking Link'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {callingClient && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-between bg-[#07080A]/96 px-6 py-12 text-center">
                  <div>
                    <p className="text-xs font-medium text-emerald-400">Calling Client...</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#F6F7F9]">
                      {clientName}
                    </h3>
                    <p className="mt-1 font-mono-num text-sm text-[#8E96A4]">{clientPhone}</p>
                    <p className="mt-4 text-xs text-[#8E96A4]">{selectedService}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCallingClient(false)}
                    className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#C81E2B] text-white transition-colors hover:bg-[#DE2A38]"
                    aria-label="End simulated call"
                  >
                    <PhoneOff className="h-6 w-6" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
