export const STUDIO_INFO = {
  name: 'Apex Motorworks & Protection',
  wordmark: 'Apex Motorworks',
  city: 'Medford, Oregon',
  address: '1420 Crater Lake Ave, Medford, OR 97504',
  phone: '(541) 555-0194',
  phoneHref: 'tel:+15415550194',
  email: 'concierge@apexmotorworks.example',
  hours: 'Mon to Sat, 8:00 AM to 6:00 PM',
  googleRating: '4.9',
  reviewCount: 312,
  vehiclesProtected: '1,400+',
  filmBrand: 'XPEL Ultimate Plus & Stealth',
  coatingBrand: '9H SiO2 Ceramic Architecture',
} as const;

export const STUDIO_IMAGES = {
  hero: '/images/hero-gt3.webp',
  exteriorBefore: '/images/slider-before.webp',
  exteriorAfter: '/images/slider-after.webp',
  cockpitBefore: '/images/cockpit-before.webp',
  cockpitAfter: '/images/cockpit-after.webp',
  portfolioMacan: '/images/portfolio-macan-stealth.webp',
  portfolioBronco: '/images/portfolio-bronco-ppf.webp',
  portfolioEdgeMacro: '/images/portfolio-edge-macro.webp',
  portfolioFerrari: '/images/portfolio-ferrari-gloss.webp',
} as const;

export type VehicleClassId = 'coupe-sedan' | 'suv-crossover' | 'truck-exotic';
export type CoverageTierId = 'full-front' | 'track-pack' | 'full-body';
export type FilmFinishId = 'gloss' | 'stealth';

export type PanelZoneKey =
  | 'front-bumper'
  | 'hood'
  | 'front-fenders'
  | 'mirrors'
  | 'a-pillars'
  | 'rockers'
  | 'doors'
  | 'roof'
  | 'rear-quarters'
  | 'rear-bumper';

export interface PanelZoneDetail {
  id: PanelZoneKey;
  label: string;
  wearNote: string;
  minTier: CoverageTierId;
  minTierLabel: string;
}

export const PANEL_ZONE_DETAILS: Record<PanelZoneKey, PanelZoneDetail> = {
  'front-bumper': {
    id: 'front-bumper',
    label: 'Front bumper & splitter',
    wearNote: 'Highest highway gravel and bug-acid strike zone; custom-extended film wraps into lower air dams.',
    minTier: 'full-front',
    minTierLabel: 'Full Front',
  },
  hood: {
    id: 'hood',
    label: 'Full hood',
    wearNote: 'Covered edge-to-edge with zero bikini-line seam across the center of the paint.',
    minTier: 'full-front',
    minTierLabel: 'Full Front',
  },
  'front-fenders': {
    id: 'front-fenders',
    label: 'Front fenders & headlights',
    wearNote: 'Edges tuck cleanly around headlight bezels and wheel arches for an invisible seam.',
    minTier: 'full-front',
    minTierLabel: 'Full Front',
  },
  mirrors: {
    id: 'mirrors',
    label: 'Side mirror caps',
    wearNote: 'Forward-facing painted caps catch constant bug splatter and highway pebbles.',
    minTier: 'full-front',
    minTierLabel: 'Full Front',
  },
  'a-pillars': {
    id: 'a-pillars',
    label: 'A-pillars & leading roof edge',
    wearNote: 'Stops high-arcing stone chips above the windshield where corrosion often starts.',
    minTier: 'track-pack',
    minTierLabel: 'Track High-Impact',
  },
  rockers: {
    id: 'rockers',
    label: 'Lower rocker panels',
    wearNote: 'Shields lower sills from constant gravel sandblasting thrown off sticky front tires.',
    minTier: 'track-pack',
    minTierLabel: 'Track High-Impact',
  },
  'rear-quarters': {
    id: 'rear-quarters',
    label: 'Rear quarter splash zones',
    wearNote: 'Protects wide rear flares and lower haunches from front-tire debris kick-up.',
    minTier: 'track-pack',
    minTierLabel: 'Track High-Impact',
  },
  doors: {
    id: 'doors',
    label: 'Full side doors',
    wearNote: 'Guards against parking-lot scuffs, brush scratches, and highway road rash.',
    minTier: 'full-body',
    minTierLabel: 'Full Vehicle',
  },
  roof: {
    id: 'roof',
    label: 'Full roof panel',
    wearNote: 'Defends horizontal paint from Oregon pine sap, bird droppings, and UV oxidation.',
    minTier: 'full-body',
    minTierLabel: 'Full Vehicle',
  },
  'rear-bumper': {
    id: 'rear-bumper',
    label: 'Rear bumper & luggage deck',
    wearNote: 'Prevents trunk-loading scuffs and rear wheel spray pitting across the tail.',
    minTier: 'full-body',
    minTierLabel: 'Full Vehicle',
  },
};

export const STUDIO_CREDENTIALS = [
  {
    title: 'XPEL Authorized Installer',
    detail: 'Factory-backed 10-year warranty on Ultimate Plus and Stealth films',
  },
  {
    title: 'IDA Certified Detailer',
    detail: 'Verified paint correction and safe decontamination methodology',
  },
  {
    title: 'Carfax Warranty Logged',
    detail: 'Every protection package documented to support future resale value',
  },
  {
    title: 'Climate-Controlled Medford Bay',
    detail: 'Dust-filtered lighting and infrared curing at 1420 Crater Lake Ave',
  },
] as const;

export interface CoverageTierSpec {
  id: CoverageTierId;
  name: string;
  headline: string;
  idealFor: string;
  coveredPanels: PanelZoneKey[];
  panelList: string[];
  sportsPrice: string;
  suvPrice: string;
  bayTime: string;
  warranty: string;
}

export const COVERAGE_TIERS: CoverageTierSpec[] = [
  {
    id: 'full-front',
    name: 'Full Front',
    headline: 'High-velocity highway impact zone',
    idealFor:
      'Daily drivers and touring cars facing I-5 gravel, winter cinders, and bug splatter along the nose.',
    coveredPanels: ['front-bumper', 'hood', 'front-fenders', 'mirrors'],
    panelList: [
      'Full front bumper and lower splitter',
      'Complete hood with wrapped leading and side edges',
      'Both full front fenders and headlight lenses',
      'Painted side mirror caps',
    ],
    sportsPrice: 'From $2,195',
    suvPrice: 'From $2,495',
    bayTime: '2 days',
    warranty: '10-year XPEL warranty',
  },
  {
    id: 'track-pack',
    name: 'Track High-Impact',
    headline: 'Front armor plus sticky-tire kick-up zones',
    idealFor:
      'Performance cars, wide-hip coupes, and mountain SUVs that throw debris back along rockers and rear flares.',
    coveredPanels: [
      'front-bumper',
      'hood',
      'front-fenders',
      'mirrors',
      'a-pillars',
      'rockers',
      'rear-quarters',
    ],
    panelList: [
      'Everything in Full Front coverage',
      'A-pillars and leading roof strip above windshield',
      'Full lower rocker panels and door sills',
      'High-impact lower rear quarter splash zones',
    ],
    sportsPrice: 'From $3,295',
    suvPrice: 'From $3,695',
    bayTime: '3 days',
    warranty: '10-year XPEL warranty',
  },
  {
    id: 'full-body',
    name: 'Full Vehicle',
    headline: 'Every painted exterior panel wrapped seam-free',
    idealFor:
      'Collectors, long-term keepers, and anyone converting factory gloss paint into a uniform Satin Stealth finish.',
    coveredPanels: [
      'front-bumper',
      'hood',
      'front-fenders',
      'mirrors',
      'a-pillars',
      'rockers',
      'doors',
      'roof',
      'rear-quarters',
      'rear-bumper',
    ],
    panelList: [
      'Every painted exterior panel with tucked edges',
      'Full doors, roof, trunk lid, and rear bumper',
      'Available in optically invisible Gloss or Satin Stealth',
      'Includes 14-day post-cure edge inspection and Carfax log',
    ],
    sportsPrice: 'From $5,950',
    suvPrice: 'From $6,650',
    bayTime: '4 to 5 days',
    warranty: '10-year XPEL warranty',
  },
];

export interface TransformationCase {
  id: string;
  tabLabel: string;
  headline: string;
  vehicle: string;
  bayDuration: string;
  beforeCaption: string;
  beforeReading: string;
  afterCaption: string;
  afterReading: string;
  summary: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  quoteService: string;
}

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'full-exterior',
    tabLabel: 'Full exterior',
    headline: 'Everyday scratches, scuffs, and swirls restored to mirror polish',
    vehicle: '2024 Porsche 911 GT3 in Guards Red',
    bayDuration: '42 bay hours',
    beforeCaption: 'Everyday wear and tear',
    beforeReading: 'Swirls, scuffs, and stone chips',
    afterCaption: 'Corrected and protected',
    afterReading: 'Mirror gloss, zero haze',
    summary:
      'Exact same studio frame comparing everyday clearcoat wash swirls, fine bumper and fender scratches, highway stone chips, splitter scuffs, and wheel brake dust against freshly leveled and sealed mirror lacquer.',
    beforeImage: STUDIO_IMAGES.exteriorBefore,
    beforeAlt:
      'Guards Red 2024 Porsche 911 GT3 before restoration showing clearcoat wash swirls, fine bumper and fender scratches, stone chips, splitter scuffs, and wheel brake dust',
    afterImage: STUDIO_IMAGES.exteriorAfter,
    afterAlt:
      'Guards Red 2024 Porsche 911 GT3 in the exact same studio frame after multi-stage paint correction, full-body protection film, and ceramic coating',
    quoteService: 'Full-body gloss or stealth film',
  },
  {
    id: 'carbon-cockpit',
    tabLabel: 'Carbon cockpit',
    headline: 'Scuffed bolsters and soiled Alcantara returned to factory matte',
    vehicle: '2024 Porsche 911 GT3 driver cabin',
    bayDuration: '8 bay hours',
    beforeCaption: 'Worn bolster and sill',
    beforeReading: 'Oiled steering grip',
    afterCaption: 'Matte OEM restoration',
    afterReading: 'Factory satin finish',
    summary:
      'Matched driver cockpit comparison showing an abraded leather outer bolster, shiny hand-oiled steering wheel, gritty carpet, and scuffed sill plate restored to crisp matte leather and brushed Race-Tex.',
    beforeImage: STUDIO_IMAGES.cockpitBefore,
    beforeAlt:
      'Guards Red Porsche 911 GT3 cockpit before restoration with scuffed bolster and dusty carpet',
    afterImage: STUDIO_IMAGES.cockpitAfter,
    afterAlt:
      'Guards Red Porsche 911 GT3 cockpit restored to factory matte leather and Alcantara',
    quoteService: 'Interior leather and Race-Tex restoration',
  },
];

export type PortfolioFilter = 'all' | 'sports' | 'suv-truck' | 'ppf-craft';

export interface PortfolioBuild {
  id: string;
  vehicle: string;
  scope: string;
  bayTime: string;
  highlight: string;
  image: string;
  imageAlt: string;
  categories: Exclude<PortfolioFilter, 'all'>[];
}

export const PORTFOLIO_BUILDS: PortfolioBuild[] = [
  {
    id: 'macan-stealth',
    vehicle: '2024 Porsche Macan GTS',
    scope: 'Full-Body XPEL Stealth Satin PPF + 9H Ceramic',
    bayTime: '5 days',
    highlight: 'Factory Volcano Grey converted to uniform satin matte with tucked panel edges.',
    image: STUDIO_IMAGES.portfolioMacan,
    imageAlt: 'Charcoal satin-matte Porsche Macan GTS finished in full-body stealth paint protection film',
    categories: ['suv-truck', 'ppf-craft'],
  },
  {
    id: 'bronco-track',
    vehicle: '2024 Ford Bronco Wildtrak',
    scope: 'Full Front PPF + 9H Ceramic Coating',
    bayTime: '3 days',
    highlight: 'Built for Highway 62 gravel and Crater Lake runs with effortless mud rinse-off.',
    image: STUDIO_IMAGES.portfolioBronco,
    imageAlt: 'Slate-blue 2024 Ford Bronco Wildtrak protected with front paint protection film and ceramic coating',
    categories: ['suv-truck', 'ppf-craft'],
  },
  {
    id: 'gt3-edge-macro',
    vehicle: '2024 Porsche 911 GT3 (Edge Macro)',
    scope: 'Custom-Extended Tucked Headlight & Fender Film',
    bayTime: 'Custom pattern',
    highlight: 'Film wrapped cleanly into the bezel recess with zero exposed seam lines or blade marks.',
    image: STUDIO_IMAGES.portfolioEdgeMacro,
    imageAlt: 'Close-up macro of seamlessly wrapped invisible paint protection film around a Guards Red Porsche headlight bezel',
    categories: ['sports', 'ppf-craft'],
  },
  {
    id: 'ferrari-correction',
    vehicle: '2024 Ferrari SF90 Stradale',
    scope: 'Two-Stage Paint Correction + 9H Ceramic Coating',
    bayTime: '3 days',
    highlight: 'Factory sanding marks and dealer wash haze leveled to deep optical black gloss.',
    image: STUDIO_IMAGES.portfolioFerrari,
    imageAlt: 'Gloss black Ferrari SF90 Stradale hood and carbon front bumper after two-stage paint correction',
    categories: ['sports'],
  },
];

export interface ComparisonRow {
  option: string;
  primaryRole: string;
  stopsRockChips: string;
  removesSwirls: string;
  washEase: string;
  durability: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    option: 'Paint protection film (PPF)',
    primaryRole: 'Sacrificial 8.5-mil impact barrier',
    stopsRockChips: 'Yes',
    removesSwirls: 'Self-heals light swirls in film',
    washEase: 'High (higher with ceramic topcoat)',
    durability: '10-year manufacturer warranty',
  },
  {
    option: 'Ceramic coating (9H SiO2)',
    primaryRole: 'Chemical, UV, and hydrophobic gloss shield',
    stopsRockChips: 'No',
    removesSwirls: 'No (locks in corrected finish)',
    washEase: 'Highest (bugs and dirt rinse fast)',
    durability: '5 to 9 years with annual checks',
  },
  {
    option: 'Paint correction',
    primaryRole: 'Machine leveling of clearcoat defects',
    stopsRockChips: 'No',
    removesSwirls: 'Yes (85% to 95% true removal)',
    washEase: 'Prepares bare clearcoat for protection',
    durability: 'Permanent until re-marred',
  },
];

export interface StudioFaq {
  question: string;
  answer: string;
}

export const STUDIO_FAQS: StudioFaq[] = [
  {
    question: 'Does ceramic coating protect against rock chips?',
    answer:
      'No. Ceramic coating is a hard liquid-glass chemical shield that resists UV fade, bug acids, pine sap, and road grime while making hand washing effortless. Only physical 8.5-mil paint protection film absorbs highway gravel and rock impacts. Most Medford clients install PPF on high-impact front panels and ceramic coat the entire vehicle.',
  },
  {
    question: 'Does a brand-new car still need paint correction before film or ceramic?',
    answer:
      'Often yes. New vehicles routinely arrive from factory transport and dealer prep with micro-swirls, buffer haze, or light scuffs. We inspect every vehicle under high-CRI lights and include a single-stage gloss refinement polish before sealing so defects are never locked underneath film or ceramic.',
  },
  {
    question: 'Will paint protection film yellow, peel, or show visible lines?',
    answer:
      'We install XPEL Ultimate Plus and XPEL Stealth aliphatic urethane film backed by a 10-year manufacturer warranty against yellowing, cracking, peeling, or staining. Patterns are custom-extended in software so edges tuck cleanly behind panel gaps rather than stopping short on visible paint.',
  },
  {
    question: 'How long will my vehicle be in your Medford studio?',
    answer:
      'A deionized maintenance wash or interior restoration takes half a day to one day. Full Front PPF or ceramic coating takes 2 days, Track packages take 3 days, and full-body gloss or stealth wraps take 4 to 5 days to allow proper surface prep, tucked edges, and controlled curing.',
  },
  {
    question: 'How do I wash my car after PPF or ceramic coating?',
    answer:
      'Wait 7 days after pickup before the first wash so adhesives and ceramic layers finish curing. After that, stick to touchless rinses or gentle two-bucket hand washes with pH-neutral soap and skip spinning brush tunnels. We walk through simple aftercare at pickup and offer $245 studio maintenance washes.',
  },
  {
    question: 'Can you inspect my car in person before I commit to a package?',
    answer:
      'Yes. We welcome appointment walk-arounds at our Crater Lake Ave bay. We measure your clearcoat with an ultrasonic gauge, show you gloss and stealth film samples directly on your paint color, and tell you straight if a smaller package makes more sense for how you drive.',
  },
];

export interface EstimatorVehicleOption {
  id: VehicleClassId;
  label: string;
  examples: string;
  multiplier: number;
}

export const ESTIMATOR_VEHICLES: EstimatorVehicleOption[] = [
  { id: 'coupe-sedan', label: 'Coupe / Sedan', examples: '911, M3, Model 3', multiplier: 1.0 },
  { id: 'suv-crossover', label: 'SUV / Crossover', examples: 'Macan, Model Y, X5', multiplier: 1.14 },
  { id: 'truck-exotic', label: 'Truck / Exotic', examples: 'Bronco, F-150, GT3 RS', multiplier: 1.24 },
];

export const ESTIMATOR_PPF_OPTIONS = [
  { id: 'none' as const, label: 'No film', basePrice: 0, days: 0 },
  { id: 'full-front' as const, label: 'Full Front', basePrice: 2195, days: 2 },
  { id: 'track-pack' as const, label: 'Track High-Impact', basePrice: 3295, days: 3 },
  { id: 'full-body' as const, label: 'Full Vehicle', basePrice: 5950, days: 4 },
];

export const ESTIMATOR_CORRECTION_OPTIONS = [
  { id: 'prep' as const, label: 'Included gloss prep', basePrice: 0, days: 0 },
  { id: 'stage1' as const, label: '1-stage polish', basePrice: 650, days: 1 },
  { id: 'stage2' as const, label: '2-stage correction', basePrice: 1150, days: 2 },
];

export const ESTIMATOR_ADDONS = [
  { id: 'ceramic', label: '9H Ceramic Coating (5-year)', basePrice: 1295, days: 1, warranty: '5-year ceramic' },
  { id: 'wheels', label: 'Wheel-off caliper & barrel ceramic', basePrice: 495, days: 0.5, warranty: '5-year wheel shield' },
  { id: 'interior', label: 'Interior matte leather & Race-Tex shield', basePrice: 395, days: 0.5, warranty: 'Matte UV defense' },
];

export interface QuickBookingService {
  id: string;
  label: string;
  price: string;
  duration: string;
  description: string;
}

export const QUICK_BOOKING_SERVICES: QuickBookingService[] = [
  {
    id: 'maintenance-wash',
    label: 'Deionized maintenance wash',
    price: '$245',
    duration: '3 hours',
    description: 'Spotless 0-PPM rinse, safe hand wash, wheel barrel clean, and ceramic topper.',
  },
  {
    id: 'interior-detail',
    label: 'Interior leather & Race-Tex detail',
    price: '$395',
    duration: 'Half day',
    description: 'Dry-vapor steam sanitization, matte leather conditioning, and glass polish.',
  },
  {
    id: 'annual-topper',
    label: 'Annual coating inspection & topper',
    price: '$295',
    duration: 'Half day',
    description: 'Iron decon, hydrophobic performance refresh, and PPF edge health check.',
  },
];

export interface ClientReview {
  id: string;
  author: string;
  city: string;
  vehicle: string;
  service: string;
  date: string;
  quote: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'r1',
    author: 'Nathaniel Brooks',
    city: 'Medford, OR',
    vehicle: '2024 Porsche 911 GT3',
    service: 'Full Vehicle PPF and Correction',
    date: 'February 2026',
    quote:
      'After a year of Highway 62 drives my Guards Red nose was peppered with road rash and wash swirls. They leveled the clearcoat to glass, wrapped every edge out of sight, and restored my scuffed seat bolster to brand new.',
  },
  {
    id: 'r2',
    author: 'Claire Bennett',
    city: 'Ashland, OR',
    vehicle: '2024 Porsche Macan GTS',
    service: 'Full-Body Stealth PPF and Ceramic',
    date: 'January 2026',
    quote:
      'They walked me through gloss versus stealth samples right next to my paint, gave me a clear price range before drop-off, and delivered a satin finish that stops people in parking lots.',
  },
  {
    id: 'r3',
    author: 'Grant Halvorsen',
    city: 'Jacksonville, OR',
    vehicle: '2024 Ford Bronco Wildtrak',
    service: 'Full Front PPF and 9H Ceramic',
    date: 'December 2025',
    quote:
      'We take our Bronco up toward Crater Lake every weekend. Gravel rash used to chew up our hood, and now bugs and road grit rinse off in minutes while the paint still looks freshly delivered.',
  },
  {
    id: 'r4',
    author: 'David & Sarah Lin',
    city: 'Grants Pass, OR',
    vehicle: '2023 Aston Martin Vantage',
    service: 'Paint Correction and Aftercare',
    date: 'November 2025',
    quote:
      'Calm, methodical, and zero sales pressure. They walked us through ultrasonic paint-depth readings panel by panel before touching the car, and their quarterly maintenance washes keep it ready for any show.',
  },
];

export const PROCESS_STAGES = [
  {
    step: 'Step 1',
    title: 'Ultrasonic inspection and scope plan',
    description:
      'Every appointment starts under high-CRI architectural lighting with panel-by-panel ultrasonic clearcoat readings and a documented protection scope matched to how and where you drive.',
  },
  {
    step: 'Step 2',
    title: 'Dust-filtered installation bay',
    description:
      'Correction, custom-plotted XPEL film installation, and multi-layer ceramic curing happen inside sealed, climate-regulated Medford bays, never rushed and never cut on your paint.',
  },
  {
    step: 'Step 3',
    title: 'Registered warranty and aftercare',
    description:
      'Your protection is logged with Carfax and digital documentation, followed by 14-day film edge inspections and scheduled deionized studio washes to sustain optical clarity for a decade.',
  },
];

export const QUOTE_SERVICES = [
  { id: 'ppf-front', label: 'Full Front protection film', price: 'From $2,195' },
  { id: 'ppf-track', label: 'Track High-Impact protection film', price: 'From $3,295' },
  { id: 'ppf-full', label: 'Full-body gloss or stealth film', price: 'From $5,950' },
  { id: 'paint-correction', label: 'Multi-stage paint correction', price: 'From $850' },
  { id: 'ceramic', label: 'Flagship ceramic coating', price: 'From $1,295' },
  { id: 'interior', label: 'Interior leather and Race-Tex restoration', price: 'From $395' },
];
