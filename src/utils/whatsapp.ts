export const BUSINESS_INFO = {
  companyName: 'Siddiqui Enterprises Private Limited',
  shortName: 'Siddiqui Enterprises',
  urduName: 'صدیقی انٹرپرائزز پرائیویٹ لمیٹڈ',
  location: 'Dina, Punjab, Pakistan',
  serviceArea: 'Dina · Jhelum · Gujrat · Islamabad · Rawalpindi · Lahore',
  primaryPhoneDisplay: '0342 0934418',
  primaryPhoneTel: '+923420934418',
  primaryWhatsAppDigits: '923420934418',
  secondaryPhoneDisplay: '0332 5887952',
  secondaryPhoneTel: '+923325887952',
  secondaryWhatsAppDigits: '923325887952',
  logoUrl: './images/siddiqui-crest.png',
  posterExteriorEnglishUrl: './images/portfolio-exterior-en.jpg',
  posterExteriorUrduUrl: './images/portfolio-travertine-ur.jpg',
  posterInteriorUrduUrl: './images/portfolio-interior-ur.jpg',
} as const;

export type BookingPurpose =
  | 'Site Measurement'
  | 'Consultation & Meeting'
  | 'Material Sample Visit'
  | 'Turnkey Project Quote';

export interface BookingFormPayload {
  purpose: BookingPurpose;
  name: string;
  city: string;
  service: string;
  notes?: string;
}

export interface EstimateWhatsAppPayload {
  surfaceLabel: string;
  tierLabel?: string;
  netAreaSqFt: number;
  rateText: string;
  warrantyLabel: string;
  estimatedTotalText: string;
  executionDays: number;
}

export interface ServiceWhatsAppPayload {
  serviceTitle: string;
  category: string;
  finishName?: string;
  finishCode?: string;
  tierLabel?: string;
  rateRange: string;
  warranty?: string;
}

export function buildWhatsAppHref(
  message: string,
  phoneDigits: string = BUSINESS_INFO.primaryWhatsAppDigits
): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppMessage(payload: BookingFormPayload): string {
  const lines = [
    `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},`,
    `I would like to schedule a *${payload.purpose}*.`,
    ``,
    `• Name: ${payload.name.trim()}`,
    `• City / Location: ${payload.city.trim()}`,
    `• Service Interest: ${payload.service.trim()}`,
  ];

  if (payload.notes && payload.notes.trim().length > 0) {
    lines.push(`• Project Details: ${payload.notes.trim()}`);
  }

  lines.push(``, `Please share your available schedule and consultation details.`);
  return lines.join('\n');
}

export function buildEstimateWhatsAppMessage(
  payload: EstimateWhatsAppPayload
): string {
  const lines = [
    `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},`,
    `I reviewed your rate card on the website and would like to arrange a site measurement & consultation:`,
    ``,
    `• Service: ${payload.surfaceLabel}`,
  ];

  if (payload.tierLabel) {
    lines.push(`• Selected Grade: ${payload.tierLabel}`);
  }

  lines.push(
    `• Estimated Area: ${payload.netAreaSqFt.toLocaleString('en-US')} sq. ft.`,
    `• Listed Rate: ${payload.rateText}`,
    `• Warranty Coverage: ${payload.warrantyLabel}`,
    `• Estimated Timeline: ${payload.executionDays} Working Days`,
    `• Estimated Total: ${payload.estimatedTotalText}`,
    ``,
    `Please confirm site visit availability.`
  );

  return lines.join('\n');
}

export function buildServiceWhatsAppMessage(
  payload: ServiceWhatsAppPayload
): string {
  const lines = [
    `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},`,
    `I would like details and a site consultation for:`,
    ``,
    `• Service: ${payload.serviceTitle} (${payload.category})`,
  ];

  if (payload.tierLabel) {
    lines.push(`• Grade / Option: ${payload.tierLabel}`);
  }

  if (payload.finishName) {
    lines.push(
      `• Preferred Shade: ${payload.finishName}${payload.finishCode ? ` (${payload.finishCode})` : ''}`
    );
  }

  lines.push(`• Rate: ${payload.rateRange}`);
  if (payload.warranty) {
    lines.push(`• Warranty: ${payload.warranty}`);
  }

  lines.push(``, `Please let me know available sample viewing & measurement slots.`);
  return lines.join('\n');
}

export function buildQuickWhatsAppMessage(
  intent: 'measurement' | 'meeting' | 'samples' | 'general'
): string {
  switch (intent) {
    case 'measurement':
      return `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},\nI would like to book a site measurement for my project. Please share your availability and terms.`;
    case 'meeting':
      return `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},\nI would like to schedule a meeting with your team to discuss exterior textures and interior finishing for my property.`;
    case 'samples':
      return `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},\nI would like to view physical material samples (Rockwall, Travertine, Graphy, False Ceiling, Imported Ceiling, or Wall Paneling). Please let me know your schedule.`;
    case 'general':
    default:
      return `Assalam-o-Alaikum ${BUSINESS_INFO.shortName},\nI visited your website and would like to inquire about your architectural finishing services.`;
  }
}
