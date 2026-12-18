export type Lang = 'en' | 'ur';

export const BUSINESS_INFO = {
  companyName: 'Siddiqui Enterprises Private Limited',
  shortName: 'Siddiqui Enterprises',
  location: 'Dina, Punjab, Pakistan',
  serviceArea: 'Dina, Jhelum, Gujrat, Islamabad, Rawalpindi, Lahore and across Pakistan',
  primaryPhoneDisplay: '0342 0934418',
  primaryPhoneTel: '+923420934418',
  primaryWhatsAppDigits: '923420934418',
  secondaryPhoneDisplay: '0332 5887952',
  secondaryPhoneTel: '+923325887952',
  secondaryWhatsAppDigits: '923325887952',
  logoUrl: './images/siddiqui-crest.png',
} as const;

export interface BookingPayload {
  name: string;
  city: string;
  service: string;
  notes?: string;
  lang: Lang;
}

export interface ServiceInquiryPayload {
  serviceTitle: string;
  finishName?: string;
  lang: Lang;
}

export function buildWhatsAppHref(
  message: string,
  phoneDigits: string = BUSINESS_INFO.primaryWhatsAppDigits
): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppMessage(payload: BookingPayload): string {
  if (payload.lang === 'ur') {
    const lines = [
      `السلام علیکم ${BUSINESS_INFO.shortName}،`,
      `مجھے سائٹ وزٹ / میٹنگ بک کرنی ہے۔`,
      ``,
      `نام: ${payload.name.trim()}`,
      `شہر / جگہ: ${payload.city.trim()}`,
      `سروس: ${payload.service.trim()}`,
    ];
    if (payload.notes && payload.notes.trim()) lines.push(`تفصیل: ${payload.notes.trim()}`);
    lines.push(``, `براہ کرم دستیاب وقت بتا دیں۔`);
    return lines.join('\n');
  }

  const lines = [
    `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},`,
    `I would like to book a site visit / meeting.`,
    ``,
    `Name: ${payload.name.trim()}`,
    `City / location: ${payload.city.trim()}`,
    `Service: ${payload.service.trim()}`,
  ];
  if (payload.notes && payload.notes.trim()) lines.push(`Project details: ${payload.notes.trim()}`);
  lines.push(``, `Please share your available time.`);
  return lines.join('\n');
}

export function buildServiceWhatsAppMessage(payload: ServiceInquiryPayload): string {
  if (payload.lang === 'ur') {
    const lines = [
      `السلام علیکم ${BUSINESS_INFO.shortName}،`,
      `مجھے اس سروس کے بارے میں معلومات چاہیے:`,
      ``,
      `سروس: ${payload.serviceTitle}`,
    ];
    if (payload.finishName) lines.push(`پسندیدہ فنش: ${payload.finishName}`);
    lines.push(``, `براہ کرم سائٹ وزٹ یا سیمپل کا وقت بتا دیں۔`);
    return lines.join('\n');
  }
  const lines = [
    `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},`,
    `I would like to know more about this service:`,
    ``,
    `Service: ${payload.serviceTitle}`,
  ];
  if (payload.finishName) lines.push(`Preferred finish: ${payload.finishName}`);
  lines.push(``, `Please let me know a time for a site visit or sample viewing.`);
  return lines.join('\n');
}

export function buildQuickWhatsAppMessage(intent: 'meeting' | 'general'): string {
  if (intent === 'meeting') {
    return `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},\nI would like to schedule a meeting to discuss a project. Please share your availability.`;
  }
  return `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},\nI visited your website and would like to inquire about your services.`;
}
