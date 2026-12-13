import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Eye,
  ImagePlus,
  Phone,
  X,
} from 'lucide-react';
import {
  QUICK_BOOKING_SERVICES,
  QUOTE_SERVICES,
  STUDIO_IMAGES,
  STUDIO_INFO,
} from '../data/studioData';
import type { EstimateTransfer } from './PackageEstimator';

interface QuoteSectionProps {
  preselectedService?: string;
  estimateTransfer?: EstimateTransfer;
}

type BookingMode = 'custom-quote' | 'quick-booking';

const TIME_WINDOWS = ['8:30 AM drop-off', '11:00 AM drop-off', '1:30 PM drop-off'];

function getNextWeekdayDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  while (date.getDay() === 0 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function QuoteSection({ preselectedService, estimateTransfer }: QuoteSectionProps) {
  const [mode, setMode] = useState<BookingMode>('custom-quote');

  // Custom Quote state (one compact screen)
  const [vehicle, setVehicle] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    QUOTE_SERVICES[0].label,
  ]);
  const [estimateBanner, setEstimateBanner] = useState<string>('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [attachedPhotos, setAttachedPhotos] = useState<{ name: string; preview: string }[]>([]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showIntakePreview, setShowIntakePreview] = useState(true);

  // Quick Booking state (fixed-price repeatable services)
  const [quickServiceId, setQuickServiceId] = useState(QUICK_BOOKING_SERVICES[0].id);
  const [quickDate, setQuickDate] = useState('');
  const [quickTime, setQuickTime] = useState(TIME_WINDOWS[0]);

  useEffect(() => {
    if (!preselectedService) return;
    const lower = preselectedService.toLowerCase();
    const match = QUOTE_SERVICES.find(
      (svc) =>
        svc.label.toLowerCase().includes(lower) ||
        (lower.includes('track') && svc.id === 'ppf-track') ||
        (lower.includes('full-body') && svc.id === 'ppf-full') ||
        (lower.includes('film') && svc.id === 'ppf-front') ||
        (lower.includes('correction') && svc.id === 'paint-correction') ||
        (lower.includes('ceramic') && svc.id === 'ceramic') ||
        (lower.includes('interior') && svc.id === 'interior')
    );
    if (match) {
      setMode('custom-quote');
      setSelectedServices([match.label]);
      setSubmitted(false);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!estimateTransfer) return;
    setMode('custom-quote');
    setEstimateBanner(estimateTransfer.summaryLine);
    setSubmitted(false);
    const matched = QUOTE_SERVICES.filter((svc) =>
      estimateTransfer.selectedScopeLabels.some(
        (lbl) =>
          (lbl.toLowerCase().includes('full front') && svc.id === 'ppf-front') ||
          (lbl.toLowerCase().includes('track') && svc.id === 'ppf-track') ||
          (lbl.toLowerCase().includes('full vehicle') && svc.id === 'ppf-full') ||
          (lbl.toLowerCase().includes('correction') && svc.id === 'paint-correction') ||
          (lbl.toLowerCase().includes('polish') && svc.id === 'paint-correction') ||
          (lbl.toLowerCase().includes('ceramic') && svc.id === 'ceramic') ||
          (lbl.toLowerCase().includes('interior') && svc.id === 'interior')
      )
    ).map((svc) => svc.label);
    if (matched.length > 0) {
      setSelectedServices(matched);
    }
  }, [estimateTransfer]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handlePhotoSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 3);
    const next = files.map((file) => ({
      name: file.name,
      preview: URL.createObjectURL(file),
    }));
    setAttachedPhotos((prev) => [...prev, ...next].slice(0, 3));
    e.target.value = '';
  };

  const removePhoto = (idx: number) => {
    setAttachedPhotos((prev) => prev.filter((_, i) => i !== idx));
  };

  const activeQuickService =
    QUICK_BOOKING_SERVICES.find((s) => s.id === quickServiceId) ?? QUICK_BOOKING_SERVICES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!vehicle.trim()) {
      setError('Enter your vehicle year, make, and model.');
      return;
    }
    if (mode === 'custom-quote' && selectedServices.length === 0) {
      setError('Select at least one protection or correction service.');
      return;
    }
    if (mode === 'quick-booking' && !quickDate) {
      setError('Choose a preferred drop-off date.');
      return;
    }
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Provide your name, mobile phone, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setShowIntakePreview(true);
    setSubmitted(true);
  };

  const handlePreviewSampleIntake = () => {
    setError('');
    setEstimateBanner('');
    setName('Alex Morgan');
    setPhone('(541) 555-0194');
    setEmail('alex@example.com');

    if (mode === 'quick-booking') {
      setVehicle('2024 Ford Bronco Wildtrak');
      setQuickDate(getNextWeekdayDate());
      setQuickTime(TIME_WINDOWS[0]);
      setAttachedPhotos([]);
      setNotes('Keeping paint and interior fresh after weekend Crater Lake drives.');
    } else {
      setVehicle('2024 Porsche Macan GTS');
      setSelectedServices([
        'Full-body gloss or stealth film',
        'Flagship ceramic coating',
      ]);
      setAttachedPhotos([
        {
          name: 'front-fender-edge.webp',
          preview: STUDIO_IMAGES.portfolioEdgeMacro,
        },
      ]);
      setNotes('Comparing full-body stealth vs. gloss film with wrapped edges and ceramic topcoat.');
    }

    setShowIntakePreview(true);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setVehicle('');
    setSelectedServices([QUOTE_SERVICES[0].label]);
    setEstimateBanner('');
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setAttachedPhotos([]);
    setQuickServiceId(QUICK_BOOKING_SERVICES[0].id);
    setQuickDate('');
    setQuickTime(TIME_WINDOWS[0]);
    setError('');
  };

  const firstName = name.trim().split(' ')[0] || 'there';

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="border-t border-[#111317]/15 bg-[#f2f3f0] text-[#111317] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Studio Contact, Bay Tour & Text-a-Photo Logistics */}
          <div className="lg:col-span-5">
            <h2 id="quote-heading" className="type-heading text-[#111317]">
              Request a quote or reserve a bay.
            </h2>
            <p className="mt-4 max-w-[46ch] type-body text-[#4e5461]">
              Book fixed-price washes and interior care directly, or send your vehicle details for a
              tailored PPF, ceramic, or correction quote replied to within one business day.
            </p>

            <dl className="mt-10 divide-y divide-[#111317]/12 border-y border-[#111317]/12 type-sm">
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#4e5461]">Call or text a photo</dt>
                <dd className="tabular font-semibold text-[#111317]">
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#c81e2b] t-surface"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#c81e2b]" aria-hidden="true" />
                    <span>{STUDIO_INFO.phone}</span>
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#4e5461]">Email</dt>
                <dd className="font-medium text-[#111317]">{STUDIO_INFO.email}</dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#4e5461]">Studio bay</dt>
                <dd className="text-right font-medium text-[#111317]">{STUDIO_INFO.address}</dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#4e5461]">Hours</dt>
                <dd className="text-right text-[#111317]">{STUDIO_INFO.hours}</dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-[#4e5461]">In-person walk-around</dt>
                <dd className="text-right text-[#111317]">Complimentary ultrasonic depth check</dd>
              </div>
            </dl>
          </div>

          {/* Right Two-Path Form Panel */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#111317]/14 bg-white p-6 sm:p-10">
              {submitted ? (
                <div className="py-2">
                  <CheckCircle2 className="h-9 w-9 text-[#c81e2b]" />
                  <h3 className="mt-4 type-heading text-[#111317]">
                    {mode === 'quick-booking'
                      ? 'Drop-off window requested'
                      : 'Custom quote request received'}
                  </h3>
                  <p className="mt-3 max-w-[54ch] type-body text-[#4e5461]">
                    Thank you, <span className="font-semibold text-[#111317]">{name}</span>. Our
                    Medford lead installer will confirm by text or email within one business day.
                  </p>

                  <dl className="mt-7 divide-y divide-[#111317]/10 border-y border-[#111317]/12 type-sm">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#4e5461]">Vehicle</dt>
                      <dd className="text-right font-medium text-[#111317]">{vehicle}</dd>
                    </div>
                    {mode === 'quick-booking' ? (
                      <>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-[#4e5461]">Service</dt>
                          <dd className="text-right font-medium text-[#111317]">
                            {activeQuickService.label} ({activeQuickService.price})
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-[#4e5461]">Requested drop-off</dt>
                          <dd className="text-right tabular font-medium text-[#111317]">
                            {quickDate}, {quickTime}
                          </dd>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-between gap-4 py-3">
                          <dt className="text-[#4e5461]">Selected scope</dt>
                          <dd className="text-right font-medium text-[#111317]">
                            {selectedServices.join(', ')}
                          </dd>
                        </div>
                        {estimateBanner && (
                          <div className="flex justify-between gap-4 py-3">
                            <dt className="text-[#4e5461]">Estimator reference</dt>
                            <dd className="text-right tabular font-medium text-[#111317]">
                              {estimateBanner}
                            </dd>
                          </div>
                        )}
                      </>
                    )}
                  </dl>

                  {attachedPhotos.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {attachedPhotos.map((photo, idx) => (
                        <div
                          key={`${photo.name}-${idx}`}
                          className="flex items-center gap-2 rounded-md border border-[#111317]/14 bg-[#f9faf8] px-2.5 py-1.5 type-sm"
                        >
                          <img
                            src={photo.preview}
                            alt={photo.name}
                            className="h-9 w-9 rounded object-cover"
                          />
                          <span className="max-w-[160px] truncate text-[#111317]">
                            {photo.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Interactive Demo Preview: Instant Customer SMS + Shop CRM Intake Packet */}
                  <div className="mt-7 rounded-md border border-[#111317]/14 bg-[#f2f3f0]">
                    <button
                      type="button"
                      aria-expanded={showIntakePreview}
                      onClick={() => setShowIntakePreview((prev) => !prev)}
                      className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left cursor-pointer"
                    >
                      <span className="type-sm font-semibold text-[#111317]">
                        Preview automated SMS reply &amp; studio CRM intake
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#4e5461] t-transform ${
                          showIntakePreview ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {showIntakePreview && (
                      <div className="grid grid-cols-1 gap-4 border-t border-[#111317]/12 p-4 sm:grid-cols-2">
                        <div className="rounded-md bg-[#0a0b0d] p-4 text-[#f4f5f3]">
                          <p className="type-sm font-semibold text-[#e63946]">
                            Instant text to {phone}
                          </p>
                          <p className="mt-2 type-sm text-[#dce0e6]">
                            {mode === 'quick-booking'
                              ? `Hi ${firstName}, Apex Motorworks received your ${activeQuickService.label} request for your ${vehicle} on ${quickDate} (${quickTime}). Reply here if you need to adjust your drop-off time.`
                              : `Hi ${firstName}, thanks for reaching out to Apex Motorworks in Medford about your ${vehicle}. Our lead installer is reviewing your scope${attachedPhotos.length > 0 ? ` and ${attachedPhotos.length} attached ${attachedPhotos.length === 1 ? 'photo' : 'photos'}` : ''} and will reply with exact bay timing today.`}
                          </p>
                        </div>

                        <div className="rounded-md border border-[#111317]/12 bg-white p-4">
                          <p className="type-sm font-semibold text-[#111317]">
                            Structured installer ticket
                          </p>
                          <dl className="mt-2 space-y-1.5 type-sm text-[#4e5461]">
                            <div className="flex justify-between gap-2">
                              <dt>Lead</dt>
                              <dd className="text-right font-medium text-[#111317]">{name}</dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt>Contact</dt>
                              <dd className="text-right tabular text-[#111317]">{phone}</dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt>Path</dt>
                              <dd className="text-right text-[#111317]">
                                {mode === 'quick-booking' ? 'Fixed bay booking' : 'Custom quote'}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt>Attachments</dt>
                              <dd className="text-right tabular text-[#111317]">
                                {attachedPhotos.length}{' '}
                                {attachedPhotos.length === 1 ? 'photo' : 'photos'}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#111317] px-6 py-2.5 type-body font-semibold text-white hover:bg-[#c81e2b] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111317]"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Back to form</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#111317]/20 bg-white px-5 py-2.5 type-body font-semibold text-[#111317] hover:border-[#111317] hover:bg-[#f2f3f0] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111317]"
                    >
                      Start another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Two-Path Segmented Switcher */}
                  <div
                    role="tablist"
                    aria-label="Booking path"
                    className="grid grid-cols-1 gap-1 rounded-md border border-[#111317]/15 bg-[#f2f3f0] p-1 sm:grid-cols-2"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'custom-quote'}
                      onClick={() => {
                        setMode('custom-quote');
                        setError('');
                      }}
                      className={`min-h-[42px] rounded px-4 py-2 type-sm font-semibold t-surface cursor-pointer ${
                        mode === 'custom-quote'
                          ? 'bg-[#111317] text-white'
                          : 'text-[#4e5461] hover:text-[#111317]'
                      }`}
                    >
                      Custom PPF &amp; ceramic quote
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'quick-booking'}
                      onClick={() => {
                        setMode('quick-booking');
                        setError('');
                      }}
                      className={`min-h-[42px] rounded px-4 py-2 type-sm font-semibold t-surface cursor-pointer ${
                        mode === 'quick-booking'
                          ? 'bg-[#111317] text-white'
                          : 'text-[#4e5461] hover:text-[#111317]'
                      }`}
                    >
                      Quick wash &amp; interior booking
                    </button>
                  </div>

                  {/* 1-Click Sample Intake Demo Trigger */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111317]/10 pb-4">
                    <p className="type-sm text-[#4e5461]">
                      See the automated SMS reply and installer CRM intake first.
                    </p>
                    <button
                      type="button"
                      onClick={handlePreviewSampleIntake}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#111317]/20 bg-[#f9faf8] px-3.5 py-1.5 type-sm font-semibold text-[#111317] hover:border-[#c81e2b] hover:text-[#c81e2b] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111317]"
                    >
                      <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Preview sample intake</span>
                    </button>
                  </div>

                  {/* Carried-over estimator banner if present */}
                  {mode === 'custom-quote' && estimateBanner && (
                    <div className="flex items-start justify-between gap-3 rounded-md border border-[#c81e2b]/30 bg-[#c81e2b]/[0.05] px-4 py-3 type-sm">
                      <p className="text-[#111317]">
                        <span className="font-semibold">Estimator build attached:</span>{' '}
                        {estimateBanner}
                      </p>
                      <button
                        type="button"
                        aria-label="Clear estimator summary"
                        onClick={() => setEstimateBanner('')}
                        className="text-[#4e5461] hover:text-[#111317] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {/* Vehicle Input (Shared) */}
                  <div>
                    <label
                      htmlFor="q-vehicle"
                      className="block type-sm font-medium text-[#111317] mb-1.5"
                    >
                      Vehicle year, make, and model
                    </label>
                    <input
                      id="q-vehicle"
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="2024 Porsche Macan GTS or 2024 Ford Bronco"
                      className="min-h-[46px] w-full rounded-md border border-[#111317]/20 bg-[#f9faf8] px-3.5 py-2.5 type-body text-[#111317] placeholder:text-[#7c8391] focus:border-[#111317] focus:outline-none t-surface"
                    />
                  </div>

                  {/* Path A: Custom Protection Quote */}
                  {mode === 'custom-quote' && (
                    <>
                      <div>
                        <span className="block type-sm font-medium text-[#111317] mb-2">
                          Services you are considering
                        </span>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {QUOTE_SERVICES.map((svc) => {
                            const checked = selectedServices.includes(svc.label);
                            return (
                              <label
                                key={svc.id}
                                className={`flex cursor-pointer items-start justify-between gap-3 rounded-md border px-3.5 py-3 t-surface ${
                                  checked
                                    ? 'border-[#c81e2b] bg-[#c81e2b]/[0.04]'
                                    : 'border-[#111317]/15 bg-[#f9faf8] hover:border-[#111317]/35'
                                }`}
                              >
                                <div>
                                  <p className="type-sm font-semibold text-[#111317]">
                                    {svc.label}
                                  </p>
                                  <p className="mt-0.5 type-sm tabular text-[#4e5461]">
                                    {svc.price}
                                  </p>
                                </div>
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleService(svc.label)}
                                  className="mt-1 h-4 w-4 accent-[#c81e2b] shrink-0"
                                />
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* Optional Photo Upload for Scratches / Swirls */}
                      <div>
                        <span className="block type-sm font-medium text-[#111317] mb-1.5">
                          Paint or scratch photos (optional, up to 3)
                        </span>
                        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-md border border-dashed border-[#111317]/25 bg-[#f9faf8] px-4 py-3.5 hover:border-[#111317]/50 t-surface">
                          <span className="inline-flex items-center gap-2.5 type-sm text-[#4e5461]">
                            <ImagePlus className="h-4 w-4 text-[#c81e2b] shrink-0" />
                            <span>Attach photos of rock chips, swirls, or bolster wear</span>
                          </span>
                          <span className="type-sm font-semibold text-[#111317] whitespace-nowrap">
                            Choose files
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handlePhotoSelect}
                            className="sr-only"
                          />
                        </label>

                        {attachedPhotos.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-3">
                            {attachedPhotos.map((photo, idx) => (
                              <div
                                key={`${photo.name}-${idx}`}
                                className="flex items-center gap-2 rounded-md border border-[#111317]/15 bg-[#f9faf8] px-2.5 py-1.5 type-sm"
                              >
                                <img
                                  src={photo.preview}
                                  alt={photo.name}
                                  className="h-8 w-8 rounded object-cover"
                                />
                                <span className="max-w-[140px] truncate text-[#111317]">
                                  {photo.name}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Remove ${photo.name}`}
                                  onClick={() => removePhoto(idx)}
                                  className="text-[#4e5461] hover:text-[#c81e2b] cursor-pointer"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* Path B: Quick Fixed-Price Service Booking */}
                  {mode === 'quick-booking' && (
                    <>
                      <div className="space-y-2.5">
                        <span className="block type-sm font-medium text-[#111317]">
                          Choose a studio service
                        </span>
                        {QUICK_BOOKING_SERVICES.map((svc) => {
                          const selected = svc.id === quickServiceId;
                          return (
                            <label
                              key={svc.id}
                              className={`flex cursor-pointer items-start justify-between gap-4 rounded-md border p-4 t-surface ${
                                selected
                                  ? 'border-[#c81e2b] bg-[#c81e2b]/[0.04]'
                                  : 'border-[#111317]/15 bg-[#f9faf8] hover:border-[#111317]/35'
                              }`}
                            >
                              <span className="flex items-start gap-3">
                                <input
                                  type="radio"
                                  name="quick-service"
                                  checked={selected}
                                  onChange={() => setQuickServiceId(svc.id)}
                                  className="mt-1 h-4 w-4 accent-[#c81e2b] shrink-0"
                                />
                                <span>
                                  <span className="block type-sm font-semibold text-[#111317]">
                                    {svc.label}
                                  </span>
                                  <span className="mt-0.5 block type-sm text-[#4e5461]">
                                    {svc.description}
                                  </span>
                                </span>
                              </span>
                              <span className="text-right shrink-0">
                                <span className="block type-sm tabular font-semibold text-[#111317]">
                                  {svc.price}
                                </span>
                                <span className="block type-sm text-[#4e5461]">{svc.duration}</span>
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="quick-date"
                            className="block type-sm font-medium text-[#111317] mb-1.5"
                          >
                            Preferred date
                          </label>
                          <div className="relative">
                            <Calendar
                              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4e5461]"
                              aria-hidden="true"
                            />
                            <input
                              id="quick-date"
                              type="date"
                              value={quickDate}
                              onChange={(e) => setQuickDate(e.target.value)}
                              className="min-h-[46px] w-full rounded-md border border-[#111317]/20 bg-[#f9faf8] py-2.5 pr-3.5 pl-10 type-body text-[#111317] focus:border-[#111317] focus:outline-none t-surface"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quick-time"
                            className="block type-sm font-medium text-[#111317] mb-1.5"
                          >
                            Drop-off window
                          </label>
                          <select
                            id="quick-time"
                            value={quickTime}
                            onChange={(e) => setQuickTime(e.target.value)}
                            className="min-h-[46px] w-full rounded-md border border-[#111317]/20 bg-[#f9faf8] px-3.5 py-2.5 type-body text-[#111317] focus:border-[#111317] focus:outline-none t-surface"
                          >
                            {TIME_WINDOWS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Contact Row (Shared, single compact view) */}
                  <div className="grid grid-cols-1 gap-4 border-t border-[#111317]/12 pt-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="q-name"
                        className="block type-sm font-medium text-[#111317] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="q-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="min-h-[46px] w-full rounded-md border border-[#111317]/20 bg-[#f9faf8] px-3.5 py-2.5 type-body text-[#111317] placeholder:text-[#7c8391] focus:border-[#111317] focus:outline-none t-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="q-phone"
                        className="block type-sm font-medium text-[#111317] mb-1.5"
                      >
                        Mobile phone
                      </label>
                      <input
                        id="q-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(541) 555-0194"
                        className="min-h-[46px] w-full rounded-md border border-[#111317]/20 bg-[#f9faf8] px-3.5 py-2.5 type-body tabular text-[#111317] placeholder:text-[#7c8391] focus:border-[#111317] focus:outline-none t-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="q-email"
                        className="block type-sm font-medium text-[#111317] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="min-h-[46px] w-full rounded-md border border-[#111317]/20 bg-[#f9faf8] px-3.5 py-2.5 type-body text-[#111317] placeholder:text-[#7c8391] focus:border-[#111317] focus:outline-none t-surface"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="q-notes"
                      className="block type-sm font-medium text-[#111317] mb-1.5"
                    >
                      Notes (optional)
                    </label>
                    <textarea
                      id="q-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="New-car delivery date, finish preference, or questions for our installer"
                      className="w-full rounded-md border border-[#111317]/20 bg-[#f9faf8] px-3.5 py-2.5 type-body text-[#111317] placeholder:text-[#7c8391] focus:border-[#111317] focus:outline-none t-surface"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="type-sm font-medium text-[#c81e2b]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-md bg-[#c81e2b] px-6 py-3 type-body font-semibold text-white hover:bg-[#a81722] t-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111317]"
                  >
                    {mode === 'quick-booking'
                      ? `Request ${activeQuickService.label.toLowerCase()} (${activeQuickService.price})`
                      : 'Send quote request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
