import { ExternalLink, MapPin, Star } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  PROCESS_STAGES,
  STUDIO_CREDENTIALS,
  STUDIO_INFO,
} from '../data/studioData';

export function ReviewsAndProcess() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    STUDIO_INFO.address
  )}`;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#f2f3f0] text-[#111317] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Reviews Header with Clean Tabular Rating */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#111317]/15 pb-10 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 id="reviews-heading" className="type-heading text-[#111317]">
              Trusted by Southern Oregon owners.
            </h2>
            <p className="mt-4 max-w-[54ch] type-body text-[#4e5461]">
              Over {STUDIO_INFO.vehiclesProtected} collector cars, daily drivers, and touring builds
              protected inside our Medford studio bays.
            </p>
          </div>

          <div className="text-left sm:text-right">
            <div className="flex items-center gap-1 text-[#c81e2b] sm:justify-end" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-2 type-sm tabular font-semibold text-[#111317]">
              {STUDIO_INFO.googleRating} out of 5 across {STUDIO_INFO.reviewCount} Google reviews
            </p>
          </div>
        </div>

        {/* Hairline Editorial Review Grid */}
        <div className="grid grid-cols-1 divide-y divide-[#111317]/12 md:grid-cols-2 md:divide-y-0">
          {CLIENT_REVIEWS.map((review, index) => (
            <article
              key={review.id}
              className={`flex flex-col justify-between py-10 ${
                index % 2 === 0
                  ? 'md:pr-10 md:border-r md:border-[#111317]/12'
                  : 'md:pl-10'
              } ${index < 2 ? 'md:border-b md:border-[#111317]/12' : ''}`}
            >
              <blockquote className="type-body text-[#111317] max-w-[58ch]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 type-sm">
                <div>
                  <span className="font-semibold text-[#111317]">{review.author}</span>
                  <span className="text-[#4e5461]">, {review.city}</span>
                  <p className="mt-0.5 text-[#4e5461]">
                    {review.vehicle}, {review.service}
                  </p>
                </div>
                <span className="tabular text-[#4e5461]">{review.date}</span>
              </div>
            </article>
          ))}
        </div>

        {/* 3-Stage Sequential Studio Methodology */}
        <div className="mt-20 border-t border-[#111317]/15 pt-16">
          <div className="max-w-2xl">
            <h2 className="type-heading text-[#111317]">
              Methodical care from intake to decade-long aftercare.
            </h2>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {PROCESS_STAGES.map((stage) => (
              <li key={stage.step} className="border-t-2 border-[#111317] pt-5">
                <p className="type-sm font-semibold text-[#c81e2b]">{stage.step}</p>
                <h3 className="mt-2 type-subhead text-[#111317]">{stage.title}</h3>
                <p className="mt-3 type-body text-[#4e5461]">{stage.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Studio Credentials & Architectural Medford Bay Map */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-[#111317]/15 pt-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="type-heading text-[#111317]">Certified Medford installation bay.</h2>
            <p className="mt-4 max-w-[52ch] type-body text-[#4e5461]">
              Every installation happens inside our climate-controlled Crater Lake Ave facility.
              Schedule a quick bay walk-around to compare gloss and stealth samples next to your
              paint.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#111317]/12 pt-6 sm:grid-cols-2">
              {STUDIO_CREDENTIALS.map((cred) => (
                <div key={cred.title}>
                  <dt className="type-subhead text-[#111317]">{cred.title}</dt>
                  <dd className="mt-1 type-sm text-[#4e5461]">{cred.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Crisp Architectural Street-Grid Vector Map (Medford, OR) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#111317]/14 bg-[#111317] text-[#f4f5f3]">
              <div className="relative">
                <svg
                  viewBox="0 0 600 280"
                  role="img"
                  aria-label="Architectural street map showing Apex Motorworks at 1420 Crater Lake Ave near Highway 62 and Interstate 5 in Medford, Oregon"
                  className="block w-full h-auto"
                >
                  <rect width="600" height="280" fill="#13161c" />

                  {/* Subtle Medford street grid */}
                  <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
                    <line x1="0" y1="56" x2="600" y2="56" />
                    <line x1="0" y1="112" x2="600" y2="112" />
                    <line x1="0" y1="168" x2="600" y2="168" />
                    <line x1="0" y1="224" x2="600" y2="224" />
                    <line x1="90" y1="0" x2="90" y2="280" />
                    <line x1="180" y1="0" x2="180" y2="280" />
                    <line x1="270" y1="0" x2="270" y2="280" />
                    <line x1="360" y1="0" x2="360" y2="280" />
                    <line x1="450" y1="0" x2="450" y2="280" />
                    <line x1="540" y1="0" x2="540" y2="280" />
                  </g>

                  {/* Interstate 5 corridor */}
                  <path
                    d="M118 0 C130 96, 154 180, 178 280"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="6"
                  />
                  {/* Highway 62 (Crater Lake Hwy) */}
                  <path
                    d="M138 118 L590 48"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="4.5"
                  />
                  {/* Crater Lake Ave */}
                  <path
                    d="M328 280 L328 90 L382 64"
                    fill="none"
                    stroke="rgba(200,30,43,0.65)"
                    strokeWidth="3.5"
                  />
                  {/* E McAndrews Rd */}
                  <path
                    d="M36 168 L560 168"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="3"
                  />

                  {/* Route labels (>= 12px) */}
                  <text x="86" y="42" fill="#a6acb8" fontSize="13" fontFamily="Inter, sans-serif">
                    I-5
                  </text>
                  <text x="454" y="54" fill="#a6acb8" fontSize="13" fontFamily="Inter, sans-serif">
                    Hwy 62
                  </text>
                  <text x="342" y="214" fill="#d5d8df" fontSize="13" fontFamily="Inter, sans-serif">
                    Crater Lake Ave
                  </text>
                  <text x="196" y="160" fill="#a6acb8" fontSize="12" fontFamily="Inter, sans-serif">
                    E McAndrews Rd
                  </text>

                  {/* Studio Pin */}
                  <circle cx="328" cy="134" r="22" fill="rgba(200,30,43,0.22)" />
                  <circle cx="328" cy="134" r="9" fill="#c81e2b" stroke="#f4f5f3" strokeWidth="2.5" />

                  <text
                    x="350"
                    y="138"
                    fill="#f4f5f3"
                    fontSize="14"
                    fontWeight="600"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    Apex Motorworks Bay
                  </text>
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] px-5 py-4 type-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e63946]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#f4f5f3]">{STUDIO_INFO.address}</p>
                    <p className="text-[#a6acb8]">
                      Serving Medford, Ashland, Jacksonville, and Grants Pass
                    </p>
                  </div>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#f4f5f3] hover:text-[#e63946] t-surface whitespace-nowrap"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
