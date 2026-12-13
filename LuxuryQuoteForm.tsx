import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import type { QuotePrefillPayload } from './Tier2AiConcierge';

interface LuxuryQuoteFormProps {
  initialService?: string;
  prefillData?: QuotePrefillPayload;
  onOpenSmsDemo: () => void;
}

const SERVICE_SELECTIONS = [
  { id: 'ppf-front', label: 'Full Front Track Pack PPF', price: 'From $2,195' },
  { id: 'ppf-full', label: 'Full-Body Gloss or Satin Stealth PPF', price: 'From $5,950' },
  { id: 'paint-correction', label: 'Multi-Stage Paint Correction', price: 'From $850' },
  { id: 'ceramic', label: 'Flagship SiO2 Ceramic Coating', price: 'From $1,295' },
  { id: 'interior', label: 'Interior Leather & Race-Tex Restoration', price: 'From $495' },
  { id: 'maintenance', label: 'Concierge Maintenance & Window Tint', price: 'From $245' },
];

export function LuxuryQuoteForm({ initialService, prefillData, onOpenSmsDemo }: LuxuryQuoteFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [vehicleYearMakeModel, setVehicleYearMakeModel] = useState('');
  const [vehiclePaintColor, setVehiclePaintColor] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Full Front Track Pack PPF',
  ]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [smsOptIn, setSmsOptIn] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!initialService) return;
    const lower = initialService.toLowerCase();
    const matched = SERVICE_SELECTIONS.find(
      (s) =>
        s.label.toLowerCase().includes(lower) ||
        (lower.includes('ppf') && s.id === 'ppf-front') ||
        (lower.includes('correction') && s.id === 'paint-correction') ||
        (lower.includes('ceramic') && s.id === 'ceramic') ||
        (lower.includes('interior') && s.id === 'interior')
    );
    if (matched) {
      setSelectedServices([matched.label]);
    }
  }, [initialService]);

  useEffect(() => {
    if (!prefillData) return;
    if (prefillData.vehicle) setVehicleYearMakeModel(prefillData.vehicle);
    if (prefillData.paintColor) setVehiclePaintColor(prefillData.paintColor);
    if (prefillData.notes) setNotes(prefillData.notes);
    if (prefillData.service) {
      setSelectedServices([prefillData.service]);
    }
  }, [prefillData]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleStep1Next = () => {
    if (!vehicleYearMakeModel.trim()) {
      setError('Please enter your vehicle year, make, and model.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleStep2Next = () => {
    if (selectedServices.length === 0) {
      setError('Please select at least one protection or restoration service.');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please provide your name, phone number, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setStep(1);
    setSubmitted(false);
    setVehicleYearMakeModel('');
    setVehiclePaintColor('');
    setSelectedServices(['Full Front Track Pack PPF']);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setSmsOptIn(true);
    setError('');
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Calm Studio Concierge Column */}
        <div className="lg:col-span-5">
          <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#F0525E] uppercase">
            Medford Studio Consultation
          </p>
          <h1 className="mt-3 font-display text-balance text-3xl font-semibold tracking-tight text-[#F6F7F9] sm:text-4xl">
            Request a Bespoke Estimate
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#B4BBC6]">
            Tell us about your vehicle and protection goals. Every inquiry is reviewed by our lead
            installer, with immediate SMS confirmation for opted-in clients.
          </p>

          <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-7 text-sm text-[#D4D8E0]">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8E96A4]" />
              <a href={STUDIO_INFO.phoneHref} className="hover:text-white transition-colors">
                {STUDIO_INFO.phone}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8E96A4]" />
              <span>{STUDIO_INFO.email}</span>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E96A4]" />
              <span>{STUDIO_INFO.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8E96A4]" />
              <span className="text-[#8E96A4]">{STUDIO_INFO.hours} · By Appointment</span>
            </div>
          </div>

          {/* Understated Trigger to Dedicated 60-Second SMS Demo Tab */}
          <div className="titanium-glass mt-10 rounded-xl p-5">
            <p className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#D4D8E0] uppercase">
              Tier 2 Automated Speed-to-Lead
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#9DA5B4]">
              See how Apex Motorworks responds in under 60 seconds when our specialists are in the
              installation bay or after hours.
            </p>
            <button
              type="button"
              onClick={onOpenSmsDemo}
              className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/18 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#F6F7F9] transition-colors hover:border-[#C81E2B] hover:bg-[#C81E2B] hover:text-white"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Experience Our 60-Second Response</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right 3-Step Structured Inquiry Panel */}
        <div className="lg:col-span-7">
          <div className="titanium-glass-featured rounded-2xl p-6 sm:p-9">
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#F0525E]" />
                <h2 className="mt-4 font-display text-2xl font-semibold text-[#F6F7F9]">
                  Consultation Request Confirmed
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B4BBC6]">
                  Thank you, <span className="font-medium text-white">{name}</span>.{' '}
                  {smsOptIn
                    ? `An instant SMS acknowledgment has been queued for ${phone} with our upcoming Medford bay availability.`
                    : `Our studio concierge will email your tailored specification to ${email}.`}
                </p>

                <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#07080A]/85 p-4 text-left text-xs space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8E96A4]">Vehicle</span>
                    <span className="font-medium text-[#F6F7F9] text-right">
                      {vehicleYearMakeModel}
                      {vehiclePaintColor.trim() ? ` · ${vehiclePaintColor.trim()}` : ''}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8E96A4]">Selected Scope</span>
                    <span className="font-medium text-[#D4D8E0] text-right">
                      {selectedServices.join(', ')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8E96A4]">SMS Notification</span>
                    <span className="font-medium text-emerald-400">
                      {smsOptIn ? 'A2P SMS Opt-In Confirmed' : 'Email Only'}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenSmsDemo}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#DE2A38]"
                  >
                    <span>Test Live 60-Second SMS Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-[#D4D8E0] hover:bg-white/5 hover:text-white"
                  >
                    New Vehicle Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Step Indicator */}
                <div className="mb-8 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  {[
                    { id: 1 as const, label: '01. Vehicle' },
                    { id: 2 as const, label: '02. Services' },
                    { id: 3 as const, label: '03. Details' },
                  ].map((s) => {
                    const active = step === s.id;
                    const done = step > s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        disabled={s.id > step}
                        onClick={() => {
                          if (s.id < step) setStep(s.id);
                        }}
                        className={`inline-flex items-center gap-1.5 font-display text-xs tracking-wider uppercase transition-colors whitespace-nowrap ${
                          active
                            ? 'font-semibold text-[#F6F7F9]'
                            : done
                              ? 'font-medium text-[#B4BBC6] hover:text-white'
                              : 'text-slate-600 cursor-default'
                        }`}
                      >
                        {done && <Check className="h-3.5 w-3.5 text-[#F0525E]" />}
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* STEP 1 */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-[#F6F7F9]">
                        Vehicle Specification
                      </h2>
                      <p className="mt-1 text-xs text-[#8E96A4]">
                        Share your year, make, and model so we can prepare accurate film patterns and
                        bay time.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="q-vehicle"
                        className="block text-xs font-medium text-[#D4D8E0] mb-2"
                      >
                        Year, Make &amp; Model *
                      </label>
                      <input
                        id="q-vehicle"
                        type="text"
                        value={vehicleYearMakeModel}
                        onChange={(e) => setVehicleYearMakeModel(e.target.value)}
                        placeholder="e.g. 2024 Porsche 911 GT3 or 2024 Ford Bronco"
                        className="min-h-[48px] w-full rounded-lg border border-white/12 bg-[#07080A] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="q-color"
                        className="block text-xs font-medium text-[#D4D8E0] mb-2"
                      >
                        Paint Color &amp; Current Condition (Optional)
                      </label>
                      <input
                        id="q-color"
                        type="text"
                        value={vehiclePaintColor}
                        onChange={(e) => setVehiclePaintColor(e.target.value)}
                        placeholder="e.g. Guards Red · Highway chips & wash swirls"
                        className="min-h-[48px] w-full rounded-lg border border-white/12 bg-[#07080A] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#F0525E]">
                        {error}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={handleStep1Next}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DE2A38]"
                    >
                      <span>Continue to Desired Services</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-[#F6F7F9]">
                        Desired Service Scope
                      </h2>
                      <p className="mt-1 text-xs text-[#8E96A4]">
                        Select one or more studio disciplines. Transparent starting estimates shown.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {SERVICE_SELECTIONS.map((svc) => {
                        const checked = selectedServices.includes(svc.label);
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleService(svc.label)}
                            className={`flex min-h-[68px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                              checked
                                ? 'border-[#C81E2B] bg-[#181B22] text-[#F6F7F9]'
                                : 'border-white/[0.08] bg-[#0B0C10] text-[#B4BBC6] hover:border-white/20'
                            }`}
                          >
                            <div>
                              <p className="text-xs font-semibold leading-snug">{svc.label}</p>
                              <p className="mt-1 font-mono-num text-[11px] text-[#9DA5B4]">
                                {svc.price}
                              </p>
                            </div>
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-[#C81E2B] bg-[#C81E2B] text-white'
                                  : 'border-white/25'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#F0525E]">
                        {error}
                      </p>
                    )}

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-[#D4D8E0] hover:bg-white/5 hover:text-white"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleStep2Next}
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DE2A38]"
                      >
                        <span>Continue to Contact Details</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-[#F6F7F9]">
                        Client Details
                      </h2>
                      <p className="mt-1 text-xs text-[#8E96A4]">
                        {vehicleYearMakeModel} · {selectedServices.join(', ')}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="q-name"
                          className="block text-xs font-medium text-[#D4D8E0] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="q-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jordan Taylor"
                          className="min-h-[46px] w-full rounded-lg border border-white/12 bg-[#07080A] px-3.5 py-2.5 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="q-phone"
                          className="block text-xs font-medium text-[#D4D8E0] mb-1.5"
                        >
                          Mobile Phone *
                        </label>
                        <input
                          id="q-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(541) 555-0194"
                          className="min-h-[46px] w-full rounded-lg border border-white/12 bg-[#07080A] px-3.5 py-2.5 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="q-email"
                        className="block text-xs font-medium text-[#D4D8E0] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="min-h-[46px] w-full rounded-lg border border-white/12 bg-[#07080A] px-3.5 py-2.5 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="q-notes"
                        className="block text-xs font-medium text-[#D4D8E0] mb-1.5"
                      >
                        Timing or Special Requests (Optional)
                      </label>
                      <textarea
                        id="q-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Preferred drop-off week, enclosed transport needs, or stealth film questions..."
                        className="w-full rounded-lg border border-white/12 bg-[#07080A] px-3.5 py-2.5 text-sm text-[#F6F7F9] placeholder:text-slate-500 focus:border-[#D4D8E0] focus:outline-none"
                      />
                    </div>

                    {/* A2P 10DLC Compliant SMS Opt-In */}
                    <label
                      htmlFor="q-sms-optin"
                      className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.08] bg-[#07080A] p-3.5"
                    >
                      <input
                        id="q-sms-optin"
                        type="checkbox"
                        checked={smsOptIn}
                        onChange={(e) => setSmsOptIn(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-600 accent-[#C81E2B]"
                      />
                      <span className="text-[11px] leading-relaxed text-[#9DA5B4]">
                        <span className="font-medium text-[#F6F7F9]">
                          Receive my estimate and bay availability via SMS.
                        </span>{' '}
                        I agree to receive conversational text messages from Apex Motorworks &amp;
                        Protection regarding my quote and appointment. Message &amp; data rates may
                        apply. Reply STOP to opt out, HELP for help.
                      </span>
                    </label>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-[#F0525E]">
                        {error}
                      </p>
                    )}

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-[#D4D8E0] hover:bg-white/5 hover:text-white"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DE2A38]"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Submit Studio Inquiry</span>
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
