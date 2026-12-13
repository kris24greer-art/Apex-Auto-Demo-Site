export type DemoTier = 'tier1' | 'tier2';
export type Tier1Tab = 'home' | 'services' | 'transformations' | 'reviews' | 'quote';
export type Tier2Tab = 'home' | 'services' | 'transformations' | 'reviews' | 'quote' | 'demo';

export const STUDIO_INFO = {
  name: 'Apex Motorworks & Protection',
  wordmarkMain: 'APEX MOTORWORKS',
  wordmarkSub: '& PROTECTION',
  city: 'Medford, Oregon',
  locationLine: 'Medford, Oregon · By Appointment',
  address: '1420 Crater Lake Ave, Medford, OR 97504',
  phone: '(541) 555-0194',
  phoneHref: 'tel:+15415550194',
  email: 'concierge@apexmotorworks.example',
  hours: 'Mon – Sat · 8:00 AM – 6:00 PM',
  googleRating: '4.9',
  reviewCount: 312,
  kcgUrl: 'https://kcgconsultingor.com',
} as const;

// 100% Same-Vehicle Continuity: Guards Red 2024 Porsche 911 GT3 across Hero, Zone Explorer, Before/After & Pillars
export const STUDIO_IMAGES = {
  heroBackdrop: '/assets/aistudio/image_112436bd.png',
  heroGt3: '/src/assets/images/gt3_red_hero_after_1797038725998.jpg',
  heroBefore: '/src/assets/images/gt3_red_hero_before_1797038727659.jpg',
  hoodBefore: '/src/assets/images/gt3_red_hood_before_1797038728248.jpg',
  hoodAfter: '/src/assets/images/gt3_red_hero_after_1797038725998.jpg',
  interiorBefore: '/src/assets/images/gt3_red_cockpit_before_1797038732322.jpg',
  interiorAfter: '/src/assets/images/gt3_red_cockpit_after_1797038731792.jpg',
  pillarCorrection: '/src/assets/images/gt3_red_hero_after_1797038725998.jpg',
  pillarPpf: '/src/assets/images/gt3_red_hero_after_1797038725998.jpg',
  pillarCeramic: '/src/assets/images/gt3_red_hero_after_1797038725998.jpg',
  pillarInterior: '/src/assets/images/gt3_red_cockpit_after_1797038731792.jpg',
} as const;

export type ServicePillarId =
  | 'paint-correction'
  | 'ppf'
  | 'ceramic-coating'
  | 'interior-maintenance';

export interface HomePillar {
  index: string;
  title: string;
  discipline: string;
  startingPrice: string;
  bayTime: string;
  description: string;
  image: string;
  imageClassName?: string;
  imageAlt: string;
  serviceId: ServicePillarId;
}

export const HOME_PILLARS: HomePillar[] = [
  {
    index: '01',
    title: 'ENHANCE',
    discipline: 'Multi-Stage Paint Correction',
    startingPrice: 'From $850',
    bayTime: '1.5 – 3 Days',
    description:
      'Ultrasonic clearcoat mapping and dual-stage machine refinement to eliminate wash swirls, dull red haze, and factory orange peel.',
    image: STUDIO_IMAGES.pillarCorrection,
    imageClassName: 'object-[72%_52%] scale-[1.28]',
    imageAlt: 'Guards Red Porsche 911 GT3 hood and front fender refined to mirror optical clarity',
    serviceId: 'paint-correction',
  },
  {
    index: '02',
    title: 'PROTECT',
    discipline: 'Custom-Patterned PPF',
    startingPrice: 'From $2,195',
    bayTime: '2 – 5 Days',
    description:
      'Seamless, wrapped-edge 8.5-mil self-healing Paint Protection Film engineered to stop Southern Oregon rock chips without visible seams.',
    image: STUDIO_IMAGES.pillarPpf,
    imageClassName: 'object-center',
    imageAlt: 'Guards Red Porsche 911 GT3 protected with full-body seamless Paint Protection Film',
    serviceId: 'ppf',
  },
  {
    index: '03',
    title: 'SHIELD',
    discipline: '9H SiO2 Ceramic Coating',
    startingPrice: 'From $1,295',
    bayTime: '2 Days',
    description:
      'Infrared-cured ceramic glass architecture delivering extreme hydrophobic gloss, UV defense, and high-temp wheel-off brake dust shielding.',
    image: STUDIO_IMAGES.pillarCeramic,
    imageClassName: 'object-[30%_56%] scale-[1.35]',
    imageAlt: 'Guards Red Porsche 911 GT3 sculpted rear haunch and center-lock wheel sealed in 9H ceramic',
    serviceId: 'ceramic-coating',
  },
  {
    index: '04',
    title: 'MAINTAIN',
    discipline: 'Interior & Concierge Care',
    startingPrice: 'From $245',
    bayTime: 'Half – 1 Day',
    description:
      'Factory-matte leather and Race-Tex carbon-bucket restoration paired with deionized-water studio maintenance washes.',
    image: STUDIO_IMAGES.pillarInterior,
    imageClassName: 'object-center',
    imageAlt: 'Restored Guards Red Porsche 911 GT3 black leather and Race-Tex cockpit',
    serviceId: 'interior-maintenance',
  },
];

export interface ServicePillarDetail {
  id: ServicePillarId;
  number: string;
  label: string;
  title: string;
  startingPrice: string;
  bayTime: string;
  warranty: string;
  summary: string;
  included: string[];
  image: string;
  imageClassName?: string;
  imageAlt: string;
}

export const SERVICE_PILLARS: ServicePillarDetail[] = [
  {
    id: 'paint-correction',
    number: '01',
    label: 'Paint Correction',
    title: 'Multi-Stage Paint Correction',
    startingPrice: 'From $850',
    bayTime: '1.5 – 3 Days',
    warranty: '85–95% True Defect Removal',
    summary:
      'Conducted inside our dark-room inspection bay using calibrated high-CRI light arrays. We level automatic wash swirls, water-spot etchings, and hazy clearcoat safely while preserving factory paint depth.',
    included: [
      'Full pH-neutral decontamination wash, iron fallout dissolve, and fine-grade clay treatment',
      'Panel-by-panel ultrasonic clearcoat depth mapping documented before machine work',
      'Two-stage rotary and dual-action compounding followed by jeweling refinement polish',
      'Isopropyl panel wipe-down to reveal authentic, filler-free liquid-red mirror depth',
    ],
    image: STUDIO_IMAGES.pillarCorrection,
    imageClassName: 'object-[70%_52%] scale-[1.24]',
    imageAlt: 'Guards Red Porsche 911 GT3 front quarter after two-stage paint correction',
  },
  {
    id: 'ppf',
    number: '02',
    label: 'Paint Protection Film',
    title: 'Custom-Patterned Paint Protection Film',
    startingPrice: 'From $2,195',
    bayTime: '2 – 5 Days',
    warranty: '10-Year Manufacturer Warranty',
    summary:
      'Virtually invisible 8.5-mil aliphatic polyurethane armor engineered to absorb Southern Oregon highway gravel, I-5 debris, and track rash—with heat-activated self-healing topcoat in Optical Gloss or Satin Stealth.',
    included: [
      'Computer-plotted custom-extended patterns — zero blade contact on your paintwork',
      'Tucked and wrapped panel edges around headlights, vents, and emblems for an invisible seam',
      'Track Front Package ($2,195+) or Full-Body Optical Gloss / Stealth Conversion ($5,950+)',
      'Post-installation 14-day edge inspection and Carfax-logged 10-year warranty registration',
    ],
    image: STUDIO_IMAGES.pillarPpf,
    imageClassName: 'object-center',
    imageAlt: 'Guards Red Porsche 911 GT3 protected with full-body seamless PPF under studio light bars',
  },
  {
    id: 'ceramic-coating',
    number: '03',
    label: 'Ceramic Coating',
    title: 'Flagship SiO2 Ceramic Architecture',
    startingPrice: 'From $1,295',
    bayTime: '2 Days',
    warranty: '5-Year & 9-Year Options',
    summary:
      'Covalent glass-matrix surface shielding engineered to resist Oregon pine sap, UV oxidation, acid rain, and stubborn road film while amplifying Guards Red luminance and effortless bucket washing.',
    included: [
      'Single-stage gloss enhancement polish prior to chemical surface bonding',
      'Multi-layer 9H ceramic coating cured under infrared studio lamps in climate-controlled bays',
      'Dedicated 1,000°F high-temp ceramic armor for center-lock wheels, calipers, glass, and trim',
      'Complimentary 6-month hydrophobic performance inspection and digital warranty logbook',
    ],
    image: STUDIO_IMAGES.pillarCeramic,
    imageClassName: 'object-[32%_54%] scale-[1.32]',
    imageAlt: 'Guards Red Porsche 911 GT3 rear fender and center-lock wheel protected with 9H ceramic',
  },
  {
    id: 'interior-maintenance',
    number: '04',
    label: 'Interior & Maintenance',
    title: 'Interior Restoration & Concierge Maintenance',
    startingPrice: 'From $245',
    bayTime: 'Half Day – 1 Day',
    warranty: 'OEM Matte Preservation',
    summary:
      'Bespoke leather, carbon-fiber, and Race-Tex cabin restoration paired with ongoing deionized-water studio aftercare designed to preserve protected finishes at delivery standard.',
    included: [
      'Dry-vapor steam sanitization and gentle horsehair agitation for leather & Race-Tex',
      'Bolster scuff refinement, zero-gloss matte leather conditioning, and dye-transfer shielding',
      'Scheduled Concierge Maintenance Washes ($245) using spotless 0-PPM deionized water',
      'Annual SiO2 topper replenishment, wheel-barrel decontamination, and PPF edge health audit',
    ],
    image: STUDIO_IMAGES.pillarInterior,
    imageClassName: 'object-center',
    imageAlt: 'Spotless restored Guards Red Porsche 911 GT3 black leather and Race-Tex cockpit',
  },
];

export type ProtectionZoneId =
  | 'front-bumper'
  | 'hood-fenders'
  | 'wheels-calipers'
  | 'cockpit-cabin'
  | 'rear-quarter';

export interface ProtectionLayerSpec {
  label: string;
  thicknessLabel: string;
  fillPercent: number;
  accent?: boolean;
}

export interface ProtectionZone {
  id: ProtectionZoneId;
  number: string;
  shortLabel: string;
  title: string;
  x: number;
  y: number;
  wearThreat: string;
  solutionTitle: string;
  serviceId: ServicePillarId;
  serviceQuoteName: string;
  startingPrice: string;
  bayTime: string;
  warranty: string;
  summary: string;
  layers: ProtectionLayerSpec[];
}

export const PROTECTION_ZONES: ProtectionZone[] = [
  {
    id: 'front-bumper',
    number: '01',
    shortLabel: 'Front Bumper',
    title: 'Front Bumper, Air Intakes & Splitter',
    x: 72,
    y: 66,
    wearThreat: 'I-5 gravel impact, bug-acid etching & pitted paint along lower air dams',
    solutionTitle: '8.5-Mil Self-Healing Track PPF',
    serviceId: 'ppf',
    serviceQuoteName: 'Custom-Patterned Paint Protection Film',
    startingPrice: 'From $2,195',
    bayTime: '2 Days',
    warranty: '10-Year Warranty',
    summary:
      'Highest-velocity impact zone on any 911. Custom-extended patterns wrap deep into the GT3 air intakes and headlight recesses without a single exposed seam or blade on paint.',
    layers: [
      { label: 'OEM Guards Red Clearcoat', thicknessLabel: '128 µm', fillPercent: 38 },
      { label: '2-Stage Optical Leveling', thicknessLabel: '98 GU', fillPercent: 52 },
      { label: '8.5-Mil Self-Healing PPF', thicknessLabel: '+215 µm', fillPercent: 94, accent: true },
      { label: '9H SiO2 Film Topcoat', thicknessLabel: '+3 µm', fillPercent: 100, accent: true },
    ],
  },
  {
    id: 'hood-fenders',
    number: '02',
    shortLabel: 'Hood & Fenders',
    title: 'Front Hood & Sculpted Fenders',
    x: 63,
    y: 50,
    wearThreat: 'Automatic wash spiderweb swirls, mineral water-spot rings & leading-edge chips',
    solutionTitle: '2-Stage Paint Correction + Seamless Hood PPF',
    serviceId: 'paint-correction',
    serviceQuoteName: 'Multi-Stage Paint Correction',
    startingPrice: 'From $850',
    bayTime: '2 – 3 Days',
    warranty: '95% Swirl Elimination',
    summary:
      'Ultrasonic thickness readings map every square inch before compounding removes dull red haze, restoring mirror-sharp studio reflections prior to locking in wrapped-edge film.',
    layers: [
      { label: 'OEM Guards Red Clearcoat', thicknessLabel: '126 µm', fillPercent: 38 },
      { label: 'Jeweling Machine Polish', thicknessLabel: '98 GU', fillPercent: 60, accent: true },
      { label: 'Wrapped-Edge Optical PPF', thicknessLabel: '+215 µm', fillPercent: 94, accent: true },
      { label: 'IR-Cured Ceramic Glass', thicknessLabel: '+3 µm', fillPercent: 100 },
    ],
  },
  {
    id: 'wheels-calipers',
    number: '03',
    shortLabel: 'Wheels & Calipers',
    title: 'Center-Lock Forged Wheels & Calipers',
    x: 50.5,
    y: 65,
    wearThreat: 'Baked-on brown ferric brake dust, tar buildup & acid wheel-cleaner dulling',
    solutionTitle: 'Wheel-Off 1,000°F High-Temp Ceramic',
    serviceId: 'ceramic-coating',
    serviceQuoteName: 'Flagship SiO2 Ceramic Architecture',
    startingPrice: 'From $495',
    bayTime: '1 Day',
    warranty: '5-Year Heat Shield',
    summary:
      'Wheels are torqued off on dedicated studio lifts to decontaminate inner barrels, satin-black spokes, and painted calipers before infrared-curing high-temperature SiO2 armor.',
    layers: [
      { label: 'Forged Satin Wheel Finish', thicknessLabel: 'OEM', fillPercent: 45 },
      { label: 'Iron & Tar Barrel Decon', thicknessLabel: '0 PPM', fillPercent: 68 },
      { label: '1,000°F Ceramic Dual-Coat', thicknessLabel: '+4 µm', fillPercent: 100, accent: true },
    ],
  },
  {
    id: 'cockpit-cabin',
    number: '04',
    shortLabel: '992 Cockpit',
    title: 'Carbon-Bucket Leather & Race-Tex Cabin',
    x: 44,
    y: 44,
    wearThreat: 'Outer bolster scuffing, shiny hand-oil matting on steering wheel & UV fade',
    solutionTitle: 'OEM Matte Leather & Race-Tex Shield',
    serviceId: 'interior-maintenance',
    serviceQuoteName: 'Interior Restoration & Concierge Maintenance',
    startingPrice: 'From $325',
    bayTime: '1 Day',
    warranty: 'Matte UV Defense',
    summary:
      'Restores scuffed carbon-bucket bolsters and matted Alcantara grips back to velvety factory-matte finish, sealed with breathable hydrophobic protection against friction and spills.',
    layers: [
      { label: 'Dry-Vapor Steam Extract', thicknessLabel: 'Deep', fillPercent: 48 },
      { label: 'Matte Bolster Restoration', thicknessLabel: '0 Gloss', fillPercent: 76, accent: true },
      { label: 'Hydrophobic Leather Seal', thicknessLabel: 'UV + Dye', fillPercent: 100, accent: true },
    ],
  },
  {
    id: 'rear-quarter',
    number: '05',
    shortLabel: 'Rear Haunch',
    title: 'Wide Rear Quarters, Roof & Swan-Neck Wing',
    x: 30,
    y: 50,
    wearThreat: 'Front-tire gravel kick-up along lower haunches, road film & UV clearcoat oxidation',
    solutionTitle: 'Full-Body PPF + 9H SiO2 Ceramic Lock',
    serviceId: 'ceramic-coating',
    serviceQuoteName: 'Flagship SiO2 Ceramic Architecture',
    startingPrice: 'From $1,295',
    bayTime: '2 – 4 Days',
    warranty: '9-Year Ceramic Lock',
    summary:
      'Wide GT3 rear hips catch constant debris thrown by sticky front tires. Full-panel film paired with infrared-cured 9H ceramic delivers a 115° hydrophobic contact angle across every curve.',
    layers: [
      { label: 'OEM Guards Red Clearcoat', thicknessLabel: '130 µm', fillPercent: 40 },
      { label: 'High-Impact Rocker Film', thicknessLabel: '+215 µm', fillPercent: 86, accent: true },
      { label: '9H SiO2 Topcoat Matrix', thicknessLabel: '115° Bead', fillPercent: 100, accent: true },
    ],
  },
];

export interface ProtectionPackage {
  id: 'track-front' | 'full-body' | 'concours-complete';
  name: string;
  tagline: string;
  startingPrice: string;
  bayTime: string;
  includedZones: ProtectionZoneId[];
  quoteServiceName: string;
}

export const PROTECTION_PACKAGES: ProtectionPackage[] = [
  {
    id: 'track-front',
    name: 'Track Front',
    tagline: 'High-impact nose, hood, fenders & mirrors',
    startingPrice: 'From $2,195',
    bayTime: '2 Days',
    includedZones: ['front-bumper', 'hood-fenders'],
    quoteServiceName: 'Custom-Patterned Paint Protection Film',
  },
  {
    id: 'full-body',
    name: 'Full-Body Shield',
    tagline: 'Every exterior Guards Red panel + ceramic wheels',
    startingPrice: 'From $5,950',
    bayTime: '4 Days',
    includedZones: ['front-bumper', 'hood-fenders', 'wheels-calipers', 'rear-quarter'],
    quoteServiceName: 'Custom-Patterned Paint Protection Film',
  },
  {
    id: 'concours-complete',
    name: 'Concours Complete',
    tagline: '2-stage correction, full PPF, wheels & 992 cockpit',
    startingPrice: 'From $7,450',
    bayTime: '5 Days',
    includedZones: [
      'front-bumper',
      'hood-fenders',
      'wheels-calipers',
      'cockpit-cabin',
      'rear-quarter',
    ],
    quoteServiceName: 'Custom-Patterned Paint Protection Film',
  },
];

export interface TransformationCase {
  id: string;
  tabLabel: string;
  vehicle: string;
  packageTitle: string;
  location: string;
  bayDuration: string;
  beforeLabel: string;
  beforeMetric: string;
  afterLabel: string;
  afterMetric: string;
  summary: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterImageClassName?: string;
  afterAlt: string;
}

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'full-restoration',
    tabLabel: 'Full Exterior',
    vehicle: '2024 Porsche 911 GT3 (Guards Red)',
    packageTitle: 'Road-Wear Recovery + Full-Body PPF & 9H Ceramic',
    location: 'Medford, OR',
    bayDuration: '42 Bay Hours',
    beforeLabel: 'Before · Highway Grime, Chips & Brake Dust',
    beforeMetric: '56 GU Hazy Red',
    afterLabel: 'After · Corrected + PPF + 9H Ceramic',
    afterMetric: '98 GU Mirror',
    summary:
      'Same Guards Red 911 GT3 photographed from the matching studio mark—stripped of baked-on ferric brake dust, lower rocker grime, bug splatters, and hazy wash film before sealing in full-body PPF and 9H ceramic.',
    beforeImage: STUDIO_IMAGES.heroBefore,
    beforeAlt:
      'Before restoration — Guards Red Porsche 911 GT3 covered in highway grime, bug splatters, and heavy brake dust on wheels',
    afterImage: STUDIO_IMAGES.heroGt3,
    afterAlt:
      'After full-body PPF and ceramic coating — exact same Guards Red Porsche 911 GT3 gleaming in mirror condition',
  },
  {
    id: 'interior-restoration',
    tabLabel: '992 Cockpit',
    vehicle: '2024 Porsche 911 GT3 Cockpit',
    packageTitle: 'Carbon-Bucket Leather & Race-Tex Restoration',
    location: 'Medford, OR',
    bayDuration: '8 Bay Hours',
    beforeLabel: 'Before · Scuffed Bolster & Gritty Carpet',
    beforeMetric: 'Worn Bolster & Sill',
    afterLabel: 'After · Matte OEM Restoration',
    afterMetric: 'Factory Satin Finish',
    summary:
      'Pixel-matched Guards Red 911 GT3 driver cockpit—abraded outer leather bucket bolster, shiny oiled steering grip, soiled carpet, and dusty door sill restored to crisp factory-matte leather and brushed Race-Tex.',
    beforeImage: STUDIO_IMAGES.interiorBefore,
    beforeAlt:
      'Before interior restoration — Guards Red Porsche 911 GT3 cockpit with scuffed leather bolster, oily steering wheel, and dusty carpet',
    afterImage: STUDIO_IMAGES.interiorAfter,
    afterAlt:
      'After interior restoration — exact same Guards Red Porsche 911 GT3 carbon-bucket cockpit restored to matte OEM perfection',
  },
  {
    id: 'paint-correction',
    tabLabel: 'Swirl & Chip Macro',
    vehicle: '2024 Porsche 911 GT3 Front Quarter',
    packageTitle: '2-Stage Swirl Removal & Leading-Edge Recovery',
    location: 'Medford, OR',
    bayDuration: '28 Bay Hours',
    beforeLabel: 'Before · Automatic Wash Swirls & Rock Chips',
    beforeMetric: '52 GU Under Lamp',
    afterLabel: 'After · Liquid Guards Red Mirror',
    afterMetric: '98 GU + 8.5-Mil PPF',
    summary:
      'Close-up inspection under high-CRI shop lighting showing dense spiderweb car-wash swirls and primer-deep fender chips leveled back to pure, distortion-free Guards Red depth.',
    beforeImage: STUDIO_IMAGES.hoodBefore,
    beforeAlt:
      'Before paint correction — macro close-up of Guards Red Porsche 911 GT3 hood and fender covered in spiderweb swirl marks and rock chips',
    afterImage: STUDIO_IMAGES.hoodAfter,
    afterImageClassName: 'object-[70%_52%] scale-[1.58]',
    afterAlt:
      'After paint correction and PPF — Guards Red Porsche 911 GT3 hood and fender showing flawless mirror studio reflections',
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
    vehicle: '2024 Porsche 911 GT3 (Guards Red)',
    service: 'Concours Complete — Correction + Full PPF',
    date: 'February 2026',
    quote:
      'After a year of Highway 62 runs my Guards Red nose was peppered with road rash and wash swirls. They leveled the clearcoat to glass, wrapped every edge out of sight, and restored my scuffed seat bolster to brand new.',
  },
  {
    id: 'r2',
    author: 'Claire Bennett',
    city: 'Ashland, OR',
    vehicle: '2024 Porsche Macan GTS',
    service: 'Full-Body Optical PPF + Ceramic',
    date: 'January 2026',
    quote:
      'I reached out after hours on a Friday expecting to wait until Monday. Their studio texted back in seconds, answered my questions about film care, and delivered a finish that stops people in parking lots.',
  },
  {
    id: 'r3',
    author: 'Grant Halvorsen',
    city: 'Jacksonville, OR',
    vehicle: '2024 Ford Bronco Wildtrak',
    service: 'Track Front PPF + 9H Ceramic',
    date: 'December 2025',
    quote:
      'We take our Bronco up toward Crater Lake every weekend. Gravel rash used to eat our hood—now bugs and road grit rinse off in minutes and the paint still looks freshly delivered.',
  },
  {
    id: 'r4',
    author: 'David & Sarah Lin',
    city: 'Grants Pass, OR',
    vehicle: '2023 Aston Martin Vantage',
    service: 'Multi-Stage Correction + Concierge Aftercare',
    date: 'November 2025',
    quote:
      'Calm, methodical, zero sales pressure. They walked us through ultrasonic paint-depth readings panel by panel before touching the car, and their quarterly maintenance washes keep it museum-ready.',
  },
];

export const APEX_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Ultrasonic Inspection & Spec Plan',
    subtitle: 'Paint Depth Mapping & Tailored Scope',
    description:
      'Every appointment begins under high-CRI architectural lighting with panel-by-panel ultrasonic clearcoat readings and a documented protection plan tailored to how and where you drive.',
  },
  {
    step: '02',
    title: 'Climate-Controlled Studio Bay',
    subtitle: 'Dust-Filtered Installation & Infrared Curing',
    description:
      'Correction, custom-plotted PPF installation, and multi-layer ceramic curing happen inside sealed, temperature-regulated Medford bays—never rushed, never cut on your paint.',
  },
  {
    step: '03',
    title: '10-Year Warranty & Aftercare',
    subtitle: 'Ongoing Concierge Preservation',
    description:
      'Your protection is registered with full digital documentation, followed by 14-day PPF edge checks and scheduled deionized maintenance washes to sustain peak clarity for a decade.',
  },
];
