import { EstimatorSurfaceConfig, EstimatorTierOption } from '../utils/estimator';

export type SurfaceCategory =
  | 'All Services'
  | 'Exterior Textures'
  | 'Interior & Ceilings'
  | 'Signage & Branding';

export interface SurfaceFinish {
  name: string;
  swatchHex: string;
  code: string;
}

export type SpecimenVisualType =
  | 'travertine'
  | 'rockwall'
  | 'graphy'
  | 'ceiling'
  | 'panaflex';

export interface SurfaceItem {
  id: string;
  title: string;
  category: Exclude<SurfaceCategory, 'All Services'>;
  estimatorId: string;
  specLine: string;
  summary: string;
  priceDisplay: string;
  rateCaption: string;
  tiers?: EstimatorTierOption[];
  imageUrl: string;
  specimenType: SpecimenVisualType;
  imageAlt: string;
  finishes: SurfaceFinish[];
  specs: {
    thickness: string;
    weatherOrFireRating: string;
    coreMaterial: string;
    turnaround: string;
    warranty: string;
    application: string;
  };
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitleUrdu?: string;
  location: string;
  category: string;
  posterUrl: string;
  posterAlt: string;
  highlights: string[];
  whatsappTopic: string;
}

export const HERO_IMG_TRAVERTINE = './images/hero-travertine-oak.jpg';
export const IMG_TRAVERTINE = './images/service-travertine-exterior.jpg';
export const IMG_ROCKWALL = './images/service-rockwall-texture.jpg';
export const IMG_GRAPHY = './images/service-graphy-texture.jpg';
export const IMG_FALSE_CEILING = './images/service-false-ceiling.jpg';
export const IMG_IMPORTED_CEILING = './images/service-imported-ceiling.jpg';
export const IMG_PANAFLEX = './images/service-panaflex-signage.jpg';
export const IMG_RANG_PAINT = './images/service-rang-paint.jpg';
export const IMG_FLUTED_WPC = './images/service-wpc-paneling.jpg';
export const IMG_BEFORE_STRUCTURE = './images/before-raw-structure.jpg';

export const ROCKWALL_TIERS: EstimatorTierOption[] = [
  {
    id: 'rockwall-10yr',
    label: '10 Years Warranty · PKR 60 / sq. ft.',
    ratePerSqFt: 60,
    warrantyLabel: '10 Years Warranty',
  },
  {
    id: 'rockwall-15yr',
    label: '15 Years Warranty · PKR 80 / sq. ft.',
    ratePerSqFt: 80,
    warrantyLabel: '15 Years Warranty',
  },
];

export const CATALOG_CATEGORIES: SurfaceCategory[] = [
  'All Services',
  'Exterior Textures',
  'Interior & Ceilings',
  'Signage & Branding',
];

export const SURFACE_CATALOG: SurfaceItem[] = [
  {
    id: 'travertine-stone-texture',
    title: 'Travertine Stone Texture',
    category: 'Exterior Textures',
    estimatorId: 'travertine',
    specLine: '25 Years Warranty · Carved Natural Stone Exterior Finish',
    summary:
      'Architectural exterior and feature-wall travertine stone coating engineered to withstand harsh Pakistani summer heat, monsoon rain, and UV exposure.',
    priceDisplay: 'PKR 150 / sq. ft.',
    rateCaption: '25 Years Warranty',
    imageUrl: IMG_TRAVERTINE,
    specimenType: 'travertine',
    imageAlt:
      'Modern residential villa facade finished in carved warm beige Travertine Stone Texture by Siddiqui Enterprises',
    finishes: [
      { name: 'Classic Cream Travertine', swatchHex: '#DFD2BD', code: 'TR-CC01' },
      { name: 'Warm Limestone Beige', swatchHex: '#CBB89D', code: 'TR-LB02' },
      { name: 'Smoked Sand Vein', swatchHex: '#B69F81', code: 'TR-SV03' },
    ],
    specs: {
      thickness: '2.5 – 3.5 mm Carved Mineral Build',
      weatherOrFireRating: '100% Waterproof & UV / Heat Resistant',
      coreMaterial: 'Polymer-Modified Natural Marble & Quartz Dust',
      turnaround: '4 – 7 Working Days (Full Elevation)',
      warranty: '25 Years Written Company Warranty',
      application: 'Villa Front Elevations, Boundary Walls, Columns, Foyers',
    },
  },
  {
    id: 'rockwall-stone-texture',
    title: 'Rockwall Texture',
    category: 'Exterior Textures',
    estimatorId: 'rockwall',
    specLine: '10 & 15 Years Warranty · Natural Crushed Aggregate Shield',
    summary:
      'Heavy-duty crushed stone granule finish providing high-relief texture and weatherproof protection, offered in 10-year and 15-year warranty grades.',
    priceDisplay: 'PKR 60 – 80 / sq. ft.',
    rateCaption: '10 Yrs (PKR 60) · 15 Yrs (PKR 80)',
    tiers: ROCKWALL_TIERS,
    imageUrl: IMG_ROCKWALL,
    specimenType: 'rockwall',
    imageAlt:
      'Architectural exterior porch pillars finished in coarse golden-beige natural aggregate Rockwall Texture',
    finishes: [
      { name: 'Rawalpindi Sandstone Mix', swatchHex: '#C5AD8C', code: 'RW-SS01' },
      { name: 'Margalla Charcoal Grit', swatchHex: '#6E6B64', code: 'RW-MC04' },
      { name: 'Desert Terracotta Stone', swatchHex: '#A87654', code: 'RW-DT06' },
    ],
    specs: {
      thickness: '2.0 – 3.0 mm Crushed Stone Trowel Coat',
      weatherOrFireRating: '100% Weatherproof & Salt-Resistance Tested',
      coreMaterial: 'Natural Colored Silica & Granite Chips in Acrylic Binder',
      turnaround: '3 – 6 Working Days',
      warranty: '10 Years (PKR 60/sq.ft.) or 15 Years (PKR 80/sq.ft.)',
      application: 'House Exteriors, Plaza Facades, Porch Pillars, Boundary Walls',
    },
  },
  {
    id: 'graphy-exterior-texture',
    title: 'Graphy Texture',
    category: 'Exterior Textures',
    estimatorId: 'graphy',
    specLine: '10 Years Warranty · Weatherproof Fine Acrylic Grit',
    summary:
      'Uniform fine-grit exterior architectural texture engineered for crisp modern elevations, crack bridging, and washable thermal protection.',
    priceDisplay: 'PKR 50 / sq. ft.',
    rateCaption: '10 Years Warranty',
    imageUrl: IMG_GRAPHY,
    specimenType: 'graphy',
    imageAlt:
      'Contemporary home exterior elevation finished with fine stippled warm-sand Graphy Texture',
    finishes: [
      { name: 'Alabaster Warm Sand', swatchHex: '#DED6C6', code: 'GR-AW01' },
      { name: 'Chalk Limestone Grey', swatchHex: '#B8B5AD', code: 'GR-CL02' },
      { name: 'Muted Taupe Stone', swatchHex: '#9E9384', code: 'GR-MT05' },
    ],
    specs: {
      thickness: '1.5 – 2.2 mm High-Build Acrylic Grit',
      weatherOrFireRating: 'Heat Reflective & Anti-Fungal Exterior Shield',
      coreMaterial: 'Pure Acrylic Emulsion + Calibrated Silica Grit',
      turnaround: '3 – 5 Working Days',
      warranty: '10 Years Written Company Warranty',
      application: 'Modern Villa Facades, Commercial Buildings, Stairwell Walls',
    },
  },
  {
    id: 'modern-false-ceiling',
    title: 'False Ceiling',
    category: 'Interior & Ceilings',
    estimatorId: 'false-ceiling',
    specLine: 'Gypsum & POP · Recessed LED Coves · GI Framing',
    summary:
      'Laser-leveled Gypsum board and POP false ceilings crafted with concealed warm LED cove lighting, curtain pelmets, and clean architectural recesses.',
    priceDisplay: 'PKR 120 / sq. ft.',
    rateCaption: 'Official Company Guarantee',
    imageUrl: IMG_FALSE_CEILING,
    specimenType: 'ceiling',
    imageAlt:
      'Luxury living room featuring recessed layered Gypsum False Ceiling with warm concealed LED strip lighting',
    finishes: [
      { name: 'Minimalist Warm Cove', swatchHex: '#F3EFE7', code: 'FC-WC01' },
      { name: 'Double-Tray Recessed', swatchHex: '#E8E2D6', code: 'FC-DT02' },
      { name: 'Matte Satin White', swatchHex: '#FAFAFA', code: 'FC-SW03' },
    ],
    specs: {
      thickness: '12.5 mm Moisture-Rated Gypsum / POP',
      weatherOrFireRating: 'Sag-Resistant GI Channel Grid + Thermal Buffer',
      coreMaterial: 'Galvanized Steel Suspension + Fire-Rated Gypsum Board',
      turnaround: '4 – 8 Working Days (Room / Floor)',
      warranty: 'Official Company Workmanship Guarantee',
      application: 'Drawing Rooms, Lounges, Master Bedrooms, Lobbies',
    },
  },
  {
    id: 'imported-ceiling-systems',
    title: 'Imported Ceiling',
    category: 'Interior & Ceilings',
    estimatorId: 'imported-ceiling',
    specLine: 'Modular Acoustic & PVC Grid · Fast Clean Installation',
    summary:
      'Imported modular acoustic and wood-grain PVC ceiling panels installed on precision black or anodized T-grids for offices, showrooms, and modern homes.',
    priceDisplay: 'PKR 90 / sq. ft.',
    rateCaption: 'Official Company Guarantee',
    imageUrl: IMG_IMPORTED_CEILING,
    specimenType: 'ceiling',
    imageAlt:
      'Modern executive interior featuring Imported Ceiling modular wood-grain and charcoal acoustic tiles with linear lighting',
    finishes: [
      { name: 'Walnut Timber & Charcoal Grid', swatchHex: '#6F4E37', code: 'IC-WT01' },
      { name: 'Matte Acoustic Slate', swatchHex: '#434340', code: 'IC-AS02' },
      { name: 'Silk White Mineral Tile', swatchHex: '#F0EEE9', code: 'IC-MW03' },
    ],
    specs: {
      thickness: '8 – 15 mm Imported PVC / Acoustic Panel',
      weatherOrFireRating: 'Moisture-Proof, Washable & Sound-Dampening',
      coreMaterial: 'Imported Virgin PVC / Mineral Fiber + Coated Grid',
      turnaround: '2 – 4 Working Days (Zero-Mess Install)',
      warranty: 'Official Company Workmanship Guarantee',
      application: 'Corporate Offices, Clinics, Showrooms, Kitchens & Basements',
    },
  },
  {
    id: 'wpc-fluted-wall-paneling',
    title: 'WPC & Fluted Wall Paneling',
    category: 'Interior & Ceilings',
    estimatorId: 'wpc-paneling',
    specLine: 'Termite-Proof WPC · UV Marble Sheets · Concealed LED',
    summary:
      'Precision-installed fluted wood-polymer slats and marble feature panels that elevate TV media walls, drawing rooms, and executive suites.',
    priceDisplay: 'On Demand of Owner',
    rateCaption: 'Quoted per design & elevation',
    imageUrl: IMG_FLUTED_WPC,
    specimenType: 'ceiling',
    imageAlt:
      'Curved architectural lounge wall finished in fluted walnut WPC wall paneling with warm cove backlighting',
    finishes: [
      { name: 'Burmese Teak Fluted', swatchHex: '#8E623C', code: 'WP-BT01' },
      { name: 'Dark Walnut Slat', swatchHex: '#593C28', code: 'WP-DW02' },
      { name: 'Charcoal Slate Groove', swatchHex: '#33322F', code: 'WP-CS04' },
    ],
    specs: {
      thickness: '18 – 24 mm Architectural Fluted Profile',
      weatherOrFireRating: 'Moisture-Proof, Termite-Proof & Fire Retardant',
      coreMaterial: 'High-Density Wood-Polymer Composite & PVC Marble',
      turnaround: '2 – 4 Working Days (Clean Installation)',
      warranty: 'Official Company Workmanship Guarantee',
      application: 'TV Media Walls, Drawing Rooms, Executive Cabins, Headboards',
    },
  },
  {
    id: 'rang-paint-work',
    title: 'Rang / Paint Work',
    category: 'Interior & Ceilings',
    estimatorId: 'rang-paint',
    specLine: 'On Demand of Owner · Interior Emulsion & Weather-Shield',
    summary:
      'Bespoke interior and exterior paint execution tailored to owner brand, shade, and coat requirements—including laser putty preparation and primer sealing.',
    priceDisplay: 'On Demand of Owner',
    rateCaption: 'Tailored to paint brand & scope',
    imageUrl: IMG_RANG_PAINT,
    specimenType: 'graphy',
    imageAlt:
      'Luxury Pakistani drawing room interior finished with flawless smooth matte alabaster and warm taupe architectural wall paint',
    finishes: [
      { name: 'Alabaster Silk Matte', swatchHex: '#F4F1EA', code: 'RP-AS01' },
      { name: 'Warm Stone Taupe', swatchHex: '#8D8071', code: 'RP-ST02' },
      { name: 'Ash Weather-Shield Exterior', swatchHex: '#C5C0B6', code: 'RP-WS04' },
    ],
    specs: {
      thickness: 'Putty Prep + Primer + Owner-Specified Finish Coats',
      weatherOrFireRating: 'Washable Interior Matte / UV Weather-Shield',
      coreMaterial: 'Owner-Selected Brand & Architectural Grade Emulsion',
      turnaround: 'Scheduled After On-Site Inspection',
      warranty: 'Official Company Workmanship Guarantee',
      application: 'Full House Interiors, Exterior Walls, Commercial Suites',
    },
  },
  {
    id: 'panaflex-architectural-signage',
    title: 'Panaflex Signage',
    category: 'Signage & Branding',
    estimatorId: 'panaflex',
    specLine: '10 Years Warranty · UV Print · Backlit LED Fascia',
    summary:
      'Custom-fabricated Panaflex fascia boards, backlit commercial signage, and outdoor shopfront lightboxes built for vivid night-and-day clarity.',
    priceDisplay: 'PKR 50 / sq. ft.',
    rateCaption: '10 Years Warranty',
    imageUrl: IMG_PANAFLEX,
    specimenType: 'panaflex',
    imageAlt:
      'Modern commercial storefront at dusk showcasing a crisp backlit Panaflex signboard above glazed showroom doors',
    finishes: [
      { name: 'Backlit Star Flex 510gsm', swatchHex: '#25272C', code: 'PF-BL01' },
      { name: 'Frontlit Matte Fascia', swatchHex: '#3A3D42', code: 'PF-FL02' },
      { name: 'Warm Architectural Lightbox', swatchHex: '#9A7836', code: 'PF-GB03' },
    ],
    specs: {
      thickness: 'Heavy-Duty UV Flex on Galvanized Steel Frame',
      weatherOrFireRating: 'Weather-Sealed Outdoor Print & Waterproof LEDs',
      coreMaterial: 'High-DPI UV Stabilized Flex + Rigid GI Steel Box',
      turnaround: '2 – 4 Working Days (Print & Mount)',
      warranty: '10 Years Written Company Warranty',
      application: 'Commercial Plazas, Showrooms, Clinics, Retail Storefronts',
    },
  },
];

export const ESTIMATOR_SURFACES: EstimatorSurfaceConfig[] = [
  {
    id: 'travertine',
    label: 'Travertine Texture',
    shortLabel: 'Travertine',
    ratePerSqFt: 150,
    warrantyLabel: '25 Years Warranty',
    sqFtPerDay: 450,
    basePrepDays: 2,
  },
  {
    id: 'rockwall',
    label: 'Rockwall Texture',
    shortLabel: 'Rockwall',
    ratePerSqFt: 60,
    warrantyLabel: '10 Years Warranty',
    tiers: ROCKWALL_TIERS,
    sqFtPerDay: 550,
    basePrepDays: 2,
  },
  {
    id: 'graphy',
    label: 'Graphy Texture',
    shortLabel: 'Graphy',
    ratePerSqFt: 50,
    warrantyLabel: '10 Years Warranty',
    sqFtPerDay: 650,
    basePrepDays: 1,
  },
  {
    id: 'false-ceiling',
    label: 'False Ceiling',
    shortLabel: 'False Ceiling',
    ratePerSqFt: 120,
    warrantyLabel: 'Company Guarantee',
    sqFtPerDay: 400,
    basePrepDays: 2,
  },
  {
    id: 'imported-ceiling',
    label: 'Imported Ceiling',
    shortLabel: 'Imported Ceiling',
    ratePerSqFt: 90,
    warrantyLabel: 'Company Guarantee',
    sqFtPerDay: 550,
    basePrepDays: 1,
  },
  {
    id: 'panaflex',
    label: 'Panaflex Signage',
    shortLabel: 'Panaflex',
    ratePerSqFt: 50,
    warrantyLabel: '10 Years Warranty',
    sqFtPerDay: 350,
    basePrepDays: 1,
  },
  {
    id: 'rang-paint',
    label: 'Rang / Paint Work',
    shortLabel: 'Rang / Paint',
    ratePerSqFt: null,
    warrantyLabel: 'On Demand of Owner',
    sqFtPerDay: 850,
    basePrepDays: 2,
  },
  {
    id: 'wpc-paneling',
    label: 'WPC & Fluted Wall Paneling',
    shortLabel: 'Wall Paneling',
    ratePerSqFt: null,
    warrantyLabel: 'On Demand of Owner',
    sqFtPerDay: 450,
    basePrepDays: 1,
  },
];

export const OFFICIAL_SERVICE_BOARDS: ProjectCaseStudy[] = [
  {
    id: 'exterior-rockwall-travertine',
    title: 'Premium Exterior Rockwall & Stone Textures',
    location: 'Dina, Jhelum & Across Punjab',
    category: 'Rockwall (PKR 60–80) · Travertine (PKR 150) · Graphy (PKR 50)',
    posterUrl: './images/portfolio-exterior-en.jpg',
    posterAlt:
      'Siddiqui Enterprises Private Limited poster showcasing luxury Pakistani villa with Exterior Rockwall, Travertine, and Graphy Textures',
    highlights: [
      'Travertine Texture at PKR 150 / sq. ft. with 25-year written warranty',
      'Rockwall Texture at PKR 60 (10-yr) or PKR 80 / sq. ft. (15-yr warranty)',
      'Graphy Texture at PKR 50 / sq. ft. with 10-year weatherproof warranty',
    ],
    whatsappTopic: 'Exterior Rockwall, Travertine & Graphy Textures',
  },
  {
    id: 'exterior-travertine-urdu',
    title: 'Architectural Exterior Travertine Stone Finish',
    subtitleUrdu: 'پریمیم ایکسٹیریئر ٹریورٹائن اسٹون ٹیکسچر',
    location: 'Residential Villas & Commercial Plazas',
    category: 'Travertine · Rockwall · Graphy',
    posterUrl: './images/portfolio-travertine-ur.jpg',
    posterAlt:
      'Siddiqui Enterprises Urdu architectural brochure showcasing modern villa in Travertine Stone Texture',
    highlights: [
      'Seamless hand-carved travertine stone lines across facades',
      'Matched sample boards inspected on-site before execution',
      '100% waterproof, heat-resistant protective exterior coating',
    ],
    whatsappTopic: 'Exterior Travertine Stone Texture (PKR 150 / sq. ft.)',
  },
  {
    id: 'interior-ceiling-paneling-paint',
    title: 'False Ceiling, Imported Ceiling, Paneling & Paint',
    subtitleUrdu: 'پریمیم انٹیریئر ڈیزائن اور وال فنشنگ',
    location: 'Homes, Offices & Showrooms',
    category: 'False Ceiling (PKR 120) · Imported Ceiling (PKR 90) · Rang Paint',
    posterUrl: './images/portfolio-interior-ur.jpg',
    posterAlt:
      'Siddiqui Enterprises brochure showcasing False Ceiling, WPC Wall Paneling, and Interior Paint services',
    highlights: [
      'Gypsum & POP False Ceiling at PKR 120 / sq. ft. with LED coves',
      'Imported Modular & Acoustic Ceiling at PKR 90 / sq. ft.',
      'Rang / Paint Work & WPC Wall Paneling tailored on owner demand',
    ],
    whatsappTopic: 'False Ceiling, Imported Ceiling, Wall Paneling & Rang Paint Work',
  },
];
