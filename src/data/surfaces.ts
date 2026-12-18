
export type SurfaceCategory =
  | 'All Services'
  | 'Exterior Textures'
  | 'Interior & Ceilings'
  | 'Signage & Branding';

export interface SurfaceFinish {
  name: string;
  nameUr: string;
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
  titleUr: string;
  category: Exclude<SurfaceCategory, 'All Services'>;
  specLine: string;
  specLineUr: string;
  summary: string;
  summaryUr: string;
  warrantyLabel: string;
  warrantyLabelUr: string;
  imageUrl: string;
  specimenType: SpecimenVisualType;
  imageAlt: string;
  finishes: SurfaceFinish[];
  specs: {
    thickness: string;
    thicknessUr: string;
    weatherOrFireRating: string;
    weatherOrFireRatingUr: string;
    coreMaterial: string;
    coreMaterialUr: string;
    turnaround: string;
    turnaroundUr: string;
    warranty: string;
    warrantyUr: string;
    application: string;
    applicationUr: string;
  };
}

export interface ProjectPhoto {
  src: string;
  alt: string;
  altUr: string;
  caption: string;
  captionUr: string;
  span?: 'wide' | 'tall';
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

export const CATALOG_CATEGORIES: { id: SurfaceCategory; en: string; ur: string }[] = [
  { id: 'All Services', en: 'All services', ur: 'تمام سروسز' },
  { id: 'Exterior Textures', en: 'Exterior textures', ur: 'بیرونی ٹیکسچر' },
  { id: 'Interior & Ceilings', en: 'Interior & ceilings', ur: 'اندرونی اور سیلنگ' },
  { id: 'Signage & Branding', en: 'Signage & branding', ur: 'سائن بورڈ اور برانڈنگ' },
];

export const SURFACE_CATALOG: SurfaceItem[] = [
  {
    id: 'travertine-stone-texture',
    title: 'Travertine stone texture',
    titleUr: 'ٹریورٹائن اسٹون ٹیکسچر',
    category: 'Exterior Textures',
    specLine: 'Carved stone finish for exterior walls',
    specLineUr: 'بیرونی دیواروں کے لیے تراشیدہ پتھر کا فنش',
    summary: 'A hand-carved stone coating for front elevations and feature walls, built to handle heat, rain, and sun without fading.',
    summaryUr: 'سامنے کی دیواروں کے لیے ہاتھ سے تراشیدہ اسٹون کوٹنگ، جو گرمی، بارش اور دھوپ میں بھی برقرار رہتی ہے۔',
    warrantyLabel: '25-year written warranty',
    warrantyLabelUr: '25 سال کی تحریری وارنٹی',
    imageUrl: IMG_TRAVERTINE,
    specimenType: 'travertine',
    imageAlt: 'Villa front elevation finished in warm beige travertine stone texture',
    finishes: [
      { name: 'Classic cream travertine', nameUr: 'کلاسک کریم ٹریورٹائن', swatchHex: '#DFD2BD', code: 'TR-CC01' },
      { name: 'Warm limestone beige', nameUr: 'وارم لائم اسٹون بیج', swatchHex: '#CBB89D', code: 'TR-LB02' },
      { name: 'Smoked sand vein', nameUr: 'اسموکڈ سینڈ وین', swatchHex: '#B69F81', code: 'TR-SV03' },
    ],
    specs: {
      thickness: '2.5 – 3.5 mm carved mineral build',
      thicknessUr: '2.5 – 3.5 ملی میٹر تراشیدہ منرل لیئر',
      weatherOrFireRating: 'Waterproof and UV / heat resistant',
      weatherOrFireRatingUr: 'واٹر پروف اور دھوپ / گرمی مزاحم',
      coreMaterial: 'Polymer-modified natural marble and quartz',
      coreMaterialUr: 'پولیمر مکس قدرتی ماربل اور کوارٹز',
      turnaround: '4 – 7 working days for a full elevation',
      turnaroundUr: 'مکمل فرنٹ کے لیے 4 – 7 ورکنگ دن',
      warranty: '25-year written company warranty',
      warrantyUr: '25 سال کی تحریری کمپنی وارنٹی',
      application: 'Villa elevations, boundary walls, columns, foyers',
      applicationUr: 'گھر کا فرنٹ، باؤنڈری وال، کالم، foyer',
    },
  },
  {
    id: 'rockwall-stone-texture',
    title: 'Rockwall texture',
    titleUr: 'راک وال ٹیکسچر',
    category: 'Exterior Textures',
    specLine: 'Crushed-stone finish with deep texture',
    specLineUr: 'گہرے ٹیکسچر کے ساتھ کرشڈ اسٹون فنش',
    summary: 'A tough crushed-stone coating that gives walls a natural, high-relief look and stands up to weather year after year.',
    summaryUr: 'مضبوط کرشڈ اسٹون کوٹنگ جو دیواروں کو قدرتی اور ابھرا ہوا look دیتی ہے اور موسم کی مار سہتی ہے۔',
    warrantyLabel: '10 or 15-year written warranty',
    warrantyLabelUr: '10 یا 15 سال کی تحریری وارنٹی',
    imageUrl: IMG_ROCKWALL,
    specimenType: 'rockwall',
    imageAlt: 'Exterior porch pillars finished in coarse golden-beige rockwall texture',
    finishes: [
      { name: 'Rawalpindi sandstone mix', nameUr: 'راولپنڈی سینڈ اسٹون مکس', swatchHex: '#C5AD8C', code: 'RW-SS01' },
      { name: 'Margalla charcoal grit', nameUr: 'مارگلہ چارکول گرٹ', swatchHex: '#6E6B64', code: 'RW-MC04' },
      { name: 'Desert terracotta stone', nameUr: 'ڈیزرٹ ٹیراکوٹا اسٹون', swatchHex: '#A87654', code: 'RW-DT06' },
    ],
    specs: {
      thickness: '2.0 – 3.0 mm crushed stone trowel coat',
      thicknessUr: '2.0 – 3.0 ملی میٹر کرشڈ اسٹون کوٹ',
      weatherOrFireRating: 'Weatherproof and salt-resistance tested',
      weatherOrFireRatingUr: 'موسم مزاحم اور نمک مزاحم ٹیسٹڈ',
      coreMaterial: 'Natural coloured silica and granite chips in acrylic binder',
      coreMaterialUr: 'قدرتی رنگین سلیکا اور گرینائٹ چپس، ایکریلک بائنڈر میں',
      turnaround: '3 – 6 working days',
      turnaroundUr: '3 – 6 ورکنگ دن',
      warranty: '10-year or 15-year written company warranty (by grade)',
      warrantyUr: '10 یا 15 سال کی تحریری کمپنی وارنٹی (گریڈ کے مطابق)',
      application: 'House exteriors, plaza facades, porch pillars, boundary walls',
      applicationUr: 'گھر کی بیرونی دیواریں، پلازہ فرنٹ، پورچ پلار، باؤنڈری وال',
    },
  },
  {
    id: 'graphy-exterior-texture',
    title: 'Graphy texture',
    titleUr: 'گرافی ٹیکسچر',
    category: 'Exterior Textures',
    specLine: 'Fine-grit finish for clean modern elevations',
    specLineUr: 'صاف جدید فرنٹ کے لیے فائن گرٹ فنش',
    summary: 'A uniform, fine-grit exterior coating for modern homes. It bridges hairline cracks and keeps the surface washable.',
    summaryUr: 'جدید گھروں کے لیے یکساں فائن گرٹ بیرونی کوٹنگ۔ باریک دراڑیں بھرتی ہے اور سطح دھلنے کے قابل رہتی ہے۔',
    warrantyLabel: '10-year written warranty',
    warrantyLabelUr: '10 سال کی تحریری وارنٹی',
    imageUrl: IMG_GRAPHY,
    specimenType: 'graphy',
    imageAlt: 'Contemporary home exterior finished with fine stippled graphy texture',
    finishes: [
      { name: 'Alabaster warm sand', nameUr: 'ایلباسٹر وارم سینڈ', swatchHex: '#DED6C6', code: 'GR-AW01' },
      { name: 'Chalk limestone grey', nameUr: 'چاک لائم اسٹون گرے', swatchHex: '#B8B5AD', code: 'GR-CL02' },
      { name: 'Muted taupe stone', nameUr: 'میوٹڈ ٹاپ اسٹون', swatchHex: '#9E9384', code: 'GR-MT05' },
    ],
    specs: {
      thickness: '1.5 – 2.2 mm high-build acrylic grit',
      thicknessUr: '1.5 – 2.2 ملی میٹر ہائی بلڈ ایکریلک گرٹ',
      weatherOrFireRating: 'Heat reflective and anti-fungal',
      weatherOrFireRatingUr: 'گرمی ریفلیکٹ کرنے والا اور اینٹی فنگل',
      coreMaterial: 'Pure acrylic emulsion with calibrated silica grit',
      coreMaterialUr: 'خالص ایکریلک ایمولشن اور کیلیبریٹڈ سلیکا گرٹ',
      turnaround: '3 – 5 working days',
      turnaroundUr: '3 – 5 ورکنگ دن',
      warranty: '10-year written company warranty',
      warrantyUr: '10 سال کی تحریری کمپنی وارنٹی',
      application: 'Modern villa facades, commercial buildings, stairwell walls',
      applicationUr: 'جدید ولا فرنٹ، کمرشل عمارتیں، سیڑھیوں کی دیواریں',
    },
  },
  {
    id: 'modern-false-ceiling',
    title: 'False ceiling',
    titleUr: 'فالس سیلنگ',
    category: 'Interior & Ceilings',
    specLine: 'Gypsum and POP ceilings with LED coves',
    specLineUr: 'جپسم اور POP سیلنگ، LED کوو لائٹنگ کے ساتھ',
    summary: 'Levelled gypsum and POP ceilings with clean recesses, hidden LED coves, and neat pelmets for a finished room.',
    summaryUr: 'لیول جپسم اور POP سیلنگ، صاف recesses، چھپی ہوئی LED کوو لائٹنگ اور صاف pelmets کے ساتھ۔',
    warrantyLabel: 'Company workmanship guarantee',
    warrantyLabelUr: 'کمپنی ورک مین شپ گارنٹی',
    imageUrl: IMG_FALSE_CEILING,
    specimenType: 'ceiling',
    imageAlt: 'Living room with recessed layered gypsum false ceiling and warm LED cove lighting',
    finishes: [
      { name: 'Warm cove recess', nameUr: 'وارم کوو recess', swatchHex: '#F3EFE7', code: 'FC-WC01' },
      { name: 'Double-tray recessed', nameUr: 'ڈبل ٹرے recessed', swatchHex: '#E8E2D6', code: 'FC-DT02' },
      { name: 'Matte satin white', nameUr: 'میٹ سیٹن وائٹ', swatchHex: '#FAFAFA', code: 'FC-SW03' },
    ],
    specs: {
      thickness: '12.5 mm moisture-rated gypsum / POP',
      thicknessUr: '12.5 ملی میٹر moisture-rated جپسم / POP',
      weatherOrFireRating: 'Sag-resistant GI channel grid, thermal buffer',
      weatherOrFireRatingUr: 'جھکنے سے محفوظ GI چینل گرڈ، تھرمل بفر',
      coreMaterial: 'Galvanised steel suspension with fire-rated gypsum board',
      coreMaterialUr: 'جستی اسٹیل سسپنشن اور فائر ریٹڈ جپسم بورڈ',
      turnaround: '4 – 8 working days per room or floor',
      turnaroundUr: 'فی کمرہ یا فلور 4 – 8 ورکنگ دن',
      warranty: 'Official company workmanship guarantee',
      warrantyUr: 'آفیشل کمپنی ورک مین شپ گارنٹی',
      application: 'Drawing rooms, lounges, bedrooms, lobbies',
      applicationUr: 'ڈرائنگ روم، لانج، بیڈ روم، لابی',
    },
  },
  {
    id: 'imported-ceiling-systems',
    title: 'Imported ceiling',
    titleUr: 'امپورٹڈ سیلنگ',
    category: 'Interior & Ceilings',
    specLine: 'Modular acoustic and PVC panels',
    specLineUr: 'ماڈیولر acoustic اور PVC پینلز',
    summary: 'Imported modular panels on a clean grid for offices, showrooms, and homes. Fast to install and easy to maintain.',
    summaryUr: 'دفاتر، شو رومز اور گھروں کے لیے امپورٹڈ ماڈیولر پینلز۔ جلد لگتے ہیں اور دیکھ بھال آسان ہے۔',
    warrantyLabel: 'Company workmanship guarantee',
    warrantyLabelUr: 'کمپنی ورک مین شپ گارنٹی',
    imageUrl: IMG_IMPORTED_CEILING,
    specimenType: 'ceiling',
    imageAlt: 'Modern interior with imported modular ceiling panels and linear lighting',
    finishes: [
      { name: 'Walnut timber and charcoal grid', nameUr: 'اخروٹ ٹمبر اور چارکول گرڈ', swatchHex: '#6F4E37', code: 'IC-WT01' },
      { name: 'Matte acoustic slate', nameUr: 'میٹ acoustic سلیٹ', swatchHex: '#434340', code: 'IC-AS02' },
      { name: 'Silk white mineral tile', nameUr: 'سلک وائٹ منرل ٹائل', swatchHex: '#F0EEE9', code: 'IC-MW03' },
    ],
    specs: {
      thickness: '8 – 15 mm imported PVC / acoustic panel',
      thicknessUr: '8 – 15 ملی میٹر امپورٹڈ PVC / acoustic پینل',
      weatherOrFireRating: 'Moisture-proof, washable, sound-dampening',
      weatherOrFireRatingUr: 'نمی مزاحم، دھلنے کے قابل، آواز کم کرنے والا',
      coreMaterial: 'Imported virgin PVC / mineral fibre with coated grid',
      coreMaterialUr: 'امپورٹڈ virgin PVC / منرل فائبر، کوٹڈ گرڈ کے ساتھ',
      turnaround: '2 – 4 working days (clean install)',
      turnaroundUr: '2 – 4 ورکنگ دن (صاف تنصیب)',
      warranty: 'Official company workmanship guarantee',
      warrantyUr: 'آفیشل کمپنی ورک مین شپ گارنٹی',
      application: 'Offices, clinics, showrooms, kitchens, basements',
      applicationUr: 'دفاتر، کلینک، شو رومز، کچن، بیسمنٹ',
    },
  },
  {
    id: 'wpc-fluted-wall-paneling',
    title: 'WPC and fluted wall paneling',
    titleUr: 'WPC اور فلوٹڈ وال پینلنگ',
    category: 'Interior & Ceilings',
    specLine: 'Fluted and marble panels for feature walls',
    specLineUr: 'فیچر وال کے لیے فلوٹڈ اور ماربل پینلز',
    summary: 'Fluted wood-polymer panels and marble sheets for TV walls, drawing rooms, and offices. Clean lines, no termite worry.',
    summaryUr: 'TV وال، ڈرائنگ روم اور دفاتر کے لیے فلوٹڈ ووڈ پولیمر پینلز اور ماربل شیٹس۔ صاف لائنیں، دیمک کی فکر نہیں۔',
    warrantyLabel: 'Company workmanship guarantee',
    warrantyLabelUr: 'کمپنی ورک مین شپ گارنٹی',
    imageUrl: IMG_FLUTED_WPC,
    specimenType: 'ceiling',
    imageAlt: 'Lounge wall finished in fluted walnut WPC paneling with warm backlighting',
    finishes: [
      { name: 'Burmese teak fluted', nameUr: 'برمی ٹیک فلوٹڈ', swatchHex: '#8E623C', code: 'WP-BT01' },
      { name: 'Dark walnut slat', nameUr: 'ڈارک اخروٹ سلیٹ', swatchHex: '#593C28', code: 'WP-DW02' },
      { name: 'Charcoal slate groove', nameUr: 'چارکول سلیٹ گروو', swatchHex: '#33322F', code: 'WP-CS04' },
    ],
    specs: {
      thickness: '18 – 24 mm fluted profile',
      thicknessUr: '18 – 24 ملی میٹر فلوٹڈ پروفائل',
      weatherOrFireRating: 'Moisture-proof, termite-proof, fire retardant',
      weatherOrFireRatingUr: 'نمی مزاحم، دیمک مزاحم، فائر ریٹارڈنٹ',
      coreMaterial: 'High-density wood-polymer composite and PVC marble',
      coreMaterialUr: 'ہائی ڈینسٹی ووڈ پولیمر کمپوزٹ اور PVC ماربل',
      turnaround: '2 – 4 working days (clean install)',
      turnaroundUr: '2 – 4 ورکنگ دن (صاف تنصیب)',
      warranty: 'Official company workmanship guarantee',
      warrantyUr: 'آفیشل کمپنی ورک مین شپ گارنٹی',
      application: 'TV media walls, drawing rooms, offices, headboards',
      applicationUr: 'TV میڈیا وال، ڈرائنگ روم، دفتر، ہیڈ بورڈ',
    },
  },
  {
    id: 'rang-paint-work',
    title: 'Paint work',
    titleUr: 'پینٹ ورک',
    category: 'Interior & Ceilings',
    specLine: 'Interior and exterior paint with proper prep',
    specLineUr: 'مکمل تیاری کے ساتھ اندرونی اور بیرونی پینٹ',
    summary: 'Full prep, putty, primer, and finish coats in the shade and brand you choose. Smooth walls, clean lines, no mess left behind.',
    summaryUr: 'مکمل تیاری، putty، پرائمر اور فنش کوٹ — آپ کی پسند کے شیڈ اور برانڈ میں۔ ہموار دیواریں، صاف لائنیں۔',
    warrantyLabel: 'Company workmanship guarantee',
    warrantyLabelUr: 'کمپنی ورک مین شپ گارنٹی',
    imageUrl: IMG_RANG_PAINT,
    specimenType: 'graphy',
    imageAlt: 'Drawing room interior finished with smooth matte alabaster and warm taupe wall paint',
    finishes: [
      { name: 'Alabaster silk matte', nameUr: 'ایلباسٹر سلک میٹ', swatchHex: '#F4F1EA', code: 'RP-AS01' },
      { name: 'Warm stone taupe', nameUr: 'وارم اسٹون ٹاپ', swatchHex: '#8D8071', code: 'RP-ST02' },
      { name: 'Ash weather-shield exterior', nameUr: 'ایش ویدر شیلڈ ایکسٹیریئر', swatchHex: '#C5C0B6', code: 'RP-WS04' },
    ],
    specs: {
      thickness: 'Putty prep + primer + finish coats as specified',
      thicknessUr: 'putty تیاری + پرائمر + فنش کوٹس (حسب ضرورت)',
      weatherOrFireRating: 'Washable interior matte / UV weather-shield exterior',
      weatherOrFireRatingUr: 'دھلنے کے قابل اندرونی میٹ / UV ویدر شیلڈ بیرونی',
      coreMaterial: 'Owner-selected brand and grade',
      coreMaterialUr: 'مالک کی پسند کا برانڈ اور گریڈ',
      turnaround: 'Scheduled after site visit',
      turnaroundUr: 'سائٹ وزٹ کے بعد شیڈول طے ہوتا ہے',
      warranty: 'Official company workmanship guarantee',
      warrantyUr: 'آفیشل کمپنی ورک مین شپ گارنٹی',
      application: 'Full house interiors, exterior walls, commercial suites',
      applicationUr: 'پورے گھر کا اندرونی حصہ، بیرونی دیواریں، کمرشل اسپیس',
    },
  },
  {
    id: 'panaflex-architectural-signage',
    title: 'Panaflex signage',
    titleUr: 'پینافلیکس سائن بورڈ',
    category: 'Signage & Branding',
    specLine: 'Backlit and frontlit boards for shopfronts',
    specLineUr: 'دکانوں کے لیے بیک لٹ اور فرنٹ لٹ بورڈ',
    summary: 'Custom panaflex boards, lightboxes, and shopfront fascias built to stay bright and readable day and night.',
    summaryUr: 'حسب ضرورت پینافلیکس بورڈ، لائٹ باکس اور شاپ فرنٹ فیشیا — دن اور رات صاف نظر آئیں۔',
    warrantyLabel: '10-year written warranty',
    warrantyLabelUr: '10 سال کی تحریری وارنٹی',
    imageUrl: IMG_PANAFLEX,
    specimenType: 'panaflex',
    imageAlt: 'Commercial storefront at dusk with a backlit panaflex signboard',
    finishes: [
      { name: 'Backlit star flex 510gsm', nameUr: 'بیک لٹ اسٹار فلیکس 510gsm', swatchHex: '#25272C', code: 'PF-BL01' },
      { name: 'Frontlit matte fascia', nameUr: 'فرنٹ لٹ میٹ فیشیا', swatchHex: '#3A3D42', code: 'PF-FL02' },
      { name: 'Warm lightbox', nameUr: 'وارم لائٹ باکس', swatchHex: '#9A7836', code: 'PF-GB03' },
    ],
    specs: {
      thickness: 'Heavy-duty UV flex on galvanised steel frame',
      thicknessUr: 'جستی اسٹیل فریم پر ہیوی ڈیوٹی UV فلیکس',
      weatherOrFireRating: 'Weather-sealed outdoor print and waterproof LEDs',
      weatherOrFireRatingUr: 'موسم سے محفوظ آؤٹ ڈور پرنٹ اور واٹر پروف LED',
      coreMaterial: 'High-DPI UV stabilised flex with rigid GI steel box',
      coreMaterialUr: 'ہائی DPI UV سٹیبلائزڈ فلیکس اور مضبوط GI اسٹیل باکس',
      turnaround: '2 – 4 working days (print and mount)',
      turnaroundUr: '2 – 4 ورکنگ دن (پرنٹ اور تنصیب)',
      warranty: '10-year written company warranty',
      warrantyUr: '10 سال کی تحریری کمپنی وارنٹی',
      application: 'Plazas, showrooms, clinics, retail storefronts',
      applicationUr: 'پلازہ، شو روم، کلینک، ریٹیل اسٹور فرنٹ',
    },
  },
];

export const PROJECT_PHOTOS: ProjectPhoto[] = [
  { src: './images/projects/1000721626.jpg', alt: 'Finished exterior elevation with stone texture work', altUr: 'اسٹون ٹیکسچر کے ساتھ مکمل بیرونی فرنٹ', caption: 'Exterior stone texture finish', captionUr: 'بیرونی اسٹون ٹیکسچر فنش', span: 'wide' },
  { src: './images/projects/1000721627.jpg', alt: 'Front elevation with decorative stone texture', altUr: 'ڈیکوریٹو اسٹون ٹیکسچر کے ساتھ فرنٹ', caption: 'Front elevation texture work', captionUr: 'فرنٹ الیویشن ٹیکسچر ورک' },
  { src: './images/projects/1000721630.jpg', alt: 'House exterior finished with textured coating', altUr: 'ٹیکسچر کوٹنگ کے ساتھ گھر کا بیرونی حصہ', caption: 'Residential exterior finish', captionUr: 'رہائشی بیرونی فنش' },
  { src: './images/projects/1000721631.jpg', alt: 'Stone texture detail on exterior wall', altUr: 'بیرونی دیوار پر اسٹون ٹیکسچر کی تفصیل', caption: 'Stone texture detail', captionUr: 'اسٹون ٹیکسچر ڈیٹیل' },
  { src: './images/projects/1000721628.jpg', alt: 'Siddiqui Enterprises project board', altUr: 'صدیقی انٹرپرائزز پروجیکٹ بورڈ', caption: 'Project board', captionUr: 'پروجیکٹ بورڈ' },
  { src: './images/projects/1000721629.jpg', alt: 'Interior ceiling and finishing work', altUr: 'اندرونی سیلنگ اور فنشنگ ورک', caption: 'Interior ceiling work', captionUr: 'اندرونی سیلنگ ورک' },
  { src: './images/projects/1000721632.jpg', alt: 'Completed wall texture project', altUr: 'مکمل وال ٹیکسچر پروجیکٹ', caption: 'Completed wall texture', captionUr: 'مکمل وال ٹیکسچر' },
  { src: './images/projects/1000721633.jpg', alt: 'Exterior finishing project', altUr: 'بیرونی فنشنگ پروجیکٹ', caption: 'Exterior finishing', captionUr: 'بیرونی فنشنگ' },
  { src: './images/projects/1000721634.jpg', alt: 'Stone texture applied on boundary wall', altUr: 'باؤنڈری وال پر اسٹون ٹیکسچر', caption: 'Boundary wall texture', captionUr: 'باؤنڈری وال ٹیکسچر' },
  { src: './images/projects/1000721635.jpg', alt: 'Project site photo', altUr: 'پروجیکٹ سائٹ کی تصویر', caption: 'On-site work', captionUr: 'سائٹ پر کام' },
  { src: './images/projects/1000721636.jpg', alt: 'Finished project detail', altUr: 'مکمل پروجیکٹ کی تفصیل', caption: 'Finished detail', captionUr: 'مکمل تفصیل' },
];

export const TEAM = [
  {
    name: 'Faisal Nadeem Siddiqui',
    nameUr: 'فیصل ندیم صدیقی',
    role: 'Chief Executive Officer',
    roleUr: 'چیف ایگزیکٹو آفیسر',
    initials: 'FS',
  },
  {
    name: 'Muhammed Waseem Siddiqui',
    nameUr: 'محمد وسیم صدیقی',
    role: 'Director',
    roleUr: 'ڈائریکٹر',
    initials: 'WS',
  },
] as const;

