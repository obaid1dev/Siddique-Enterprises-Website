import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, MapPin, MessageSquare, Phone } from 'lucide-react';
import {
  BookingPurpose,
  BUSINESS_INFO,
  buildBookingWhatsAppMessage,
  buildQuickWhatsAppMessage,
  buildWhatsAppHref,
} from '../utils/whatsapp';

interface ShowroomFooterProps {
  prefilledService: string;
  prefilledNotes: string;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

const BOOKING_PURPOSES: BookingPurpose[] = [
  'Site Measurement',
  'Consultation & Meeting',
  'Material Sample Visit',
  'Turnkey Project Quote',
];

const SERVICE_OPTIONS = [
  'Travertine Texture (PKR 150 / sq. ft. · 25-Yr Warranty)',
  'Rockwall Texture (PKR 60–80 / sq. ft. · 10/15-Yr Warranty)',
  'Graphy Texture (PKR 50 / sq. ft. · 10-Yr Warranty)',
  'False Ceiling — Gypsum & POP (PKR 120 / sq. ft.)',
  'Imported Ceiling (PKR 90 / sq. ft.)',
  'WPC & Fluted Wall Paneling (On Demand of Owner)',
  'Rang / Paint Work (On Demand of Owner)',
  'Panaflex Signage (PKR 50 / sq. ft. · 10-Yr Warranty)',
  'Complete Exterior & Interior Package',
];

function resolveMatchingServiceOption(incoming: string): string {
  if (!incoming) return SERVICE_OPTIONS[0];
  const lower = incoming.toLowerCase();
  const match = SERVICE_OPTIONS.find((opt) =>
    opt.toLowerCase().startsWith(lower.split('—')[0].trim())
  );
  return match ?? incoming;
}

export const ShowroomFooter: React.FC<ShowroomFooterProps> = ({
  prefilledService,
  prefilledNotes,
  nameInputRef,
}) => {
  const [purpose, setPurpose] = useState<BookingPurpose>('Site Measurement');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState(
    prefilledService ? resolveMatchingServiceOption(prefilledService) : SERVICE_OPTIONS[0]
  );
  const [notes, setNotes] = useState(prefilledNotes || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedWaHref, setSubmittedWaHref] = useState<string | null>(null);
  const [submittedPreviewMsg, setSubmittedPreviewMsg] = useState<string>('');

  const waRedirectAnchorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (prefilledService) {
      setService(resolveMatchingServiceOption(prefilledService));
      setSubmittedWaHref(null);
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
      setSubmittedWaHref(null);
    }
  }, [prefilledNotes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) {
      setErrorMsg(
        'Please enter your full name and city / project location before continuing to WhatsApp.'
      );
      return;
    }

    setErrorMsg('');
    const composedMessage = buildBookingWhatsAppMessage({
      purpose,
      name,
      city,
      service,
      notes,
    });
    const href = buildWhatsAppHref(composedMessage);
    setSubmittedPreviewMsg(composedMessage);
    setSubmittedWaHref(href);

    if (waRedirectAnchorRef.current) {
      waRedirectAnchorRef.current.href = href;
      waRedirectAnchorRef.current.click();
    }
  };

  const quickMeetingHref = buildWhatsAppHref(buildQuickWhatsAppMessage('meeting'));
  const quickSampleHref = buildWhatsAppHref(buildQuickWhatsAppMessage('samples'));

  return (
    <footer id="booking" className="bg-[#EFECE5] border-t border-[#E2DDD3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-14 sm:py-18 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Direct Office Contact Desk (No Website URL row) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-7 sm:space-y-8"
          >
            <div>
              <p className="text-[12px] font-medium tracking-wide text-[#9E7830]">
                Direct Site Consultation &amp; Measurement Desk
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.1vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#121922] text-balance">
                {BUSINESS_INFO.shortName}
              </h2>
              <p
                dir="rtl"
                lang="ur"
                className="mt-1.5 text-[14px] text-[#555960] font-medium text-left"
              >
                {BUSINESS_INFO.urduName}
              </p>
            </div>

            <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#555960]">
              Book a site measurement, material sample consultation, or architectural project meeting directly with our team in Dina, Punjab. We inspect elevations, review texture boards, and confirm exact schedule and terms straight with you.
            </p>

            <div className="pt-6 border-t border-[#D4CFC4] space-y-4 text-[14px]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9E7830] shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <p className="font-medium text-[#121922]">Head Office: {BUSINESS_INFO.location}</p>
                  <p className="mt-0.5 text-[#555960] text-[13px]">
                    Serving {BUSINESS_INFO.serviceArea}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D4CFC4] flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                <span className="font-medium text-[#121922]">Primary Phone &amp; WhatsApp</span>
                <a
                  href={`tel:${BUSINESS_INFO.primaryPhoneTel}`}
                  className="text-[#121922] font-semibold tabular-nums hover:text-[#9E7830] transition-colors"
                >
                  {BUSINESS_INFO.primaryPhoneDisplay}
                </a>
              </div>

              <div className="pt-4 border-t border-[#D4CFC4] flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                <span className="font-medium text-[#121922]">Secondary Phone &amp; WhatsApp</span>
                <a
                  href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`}
                  className="text-[#121922] font-semibold tabular-nums hover:text-[#9E7830] transition-colors"
                >
                  {BUSINESS_INFO.secondaryPhoneDisplay}
                </a>
              </div>
            </div>

            {/* Direct Quick-Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <a
                href={quickMeetingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1B4332] text-[#F8F6F1] text-[13px] font-medium rounded-none hover:bg-[#121922] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                Book Meeting on WhatsApp
              </a>
              <a
                href={quickSampleHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#121922] bg-white text-[#121922] text-[13px] font-medium rounded-none hover:bg-[#F8F6F1] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                Request Sample Visit
              </a>
              <a
                href={`tel:${BUSINESS_INFO.primaryPhoneTel}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#D4CFC4] bg-[#F8F6F1] text-[#121922] text-[13px] font-medium rounded-none hover:border-[#121922] transition-colors duration-150 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                Call {BUSINESS_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Schedule a Site Measurement / Consultation (No Phone Field, Redirects to WhatsApp) */}
          <div className="lg:col-span-7 bg-white border border-[#E2DDD3] p-5 sm:p-7 lg:p-10">
            <h3 className="font-serif text-[25px] sm:text-[29px] font-medium leading-[1.15] text-[#121922]">
              Schedule a Measurement or Meeting
            </h3>
            <p className="mt-2 text-[14px] text-[#555960]">
              Fill in your project details below—your message will be pre-written and opened directly in WhatsApp ({BUSINESS_INFO.primaryPhoneDisplay}) so you can discuss schedule and terms straight with our team.
            </p>

            {/* Hidden anchor for user-initiated new-tab WhatsApp navigation on submit */}
            <a
              ref={waRedirectAnchorRef}
              href={submittedWaHref ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden"
              aria-hidden="true"
              tabIndex={-1}
            >
              WhatsApp Redirect
            </a>

            {submittedWaHref ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 p-5 sm:p-6 bg-[#F8F6F1] border border-[#1B4332] space-y-4"
              >
                <div className="flex items-center gap-2.5 text-[#1B4332]">
                  <Check className="w-5 h-5 shrink-0" strokeWidth={2} />
                  <span className="text-[14px] font-semibold">
                    WhatsApp Message Ready for {BUSINESS_INFO.shortName}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-[13px] leading-[1.6] text-[#121922] bg-white border border-[#E2DDD3] p-4">
                  {submittedPreviewMsg}
                </pre>
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={submittedWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1B4332] text-[#F8F6F1] text-[13px] font-medium rounded-none hover:bg-[#121922] transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                    Open WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedWaHref(null)}
                    className="px-5 py-3 text-[13px] font-medium border border-[#121922] text-[#121922] rounded-none hover:bg-[#EFECE5] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Edit Details
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 sm:mt-7 space-y-5" noValidate>
                {/* Booking Type Selector */}
                <div>
                  <span className="block text-[12px] font-medium text-[#121922] mb-2">
                    What would you like to book?
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {BOOKING_PURPOSES.map((option) => {
                      const active = purpose === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPurpose(option)}
                          className={`px-3 py-2.5 text-[12px] font-medium border rounded-none text-center transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#121922] text-[#F8F6F1] border-[#121922]'
                              : 'bg-[#F8F6F1] text-[#121922] border-[#D4CFC4] hover:border-[#121922]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[12px] font-medium text-[#121922] mb-1.5"
                    >
                      Your Full Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="booking-name"
                      type="text"
                      required
                      placeholder="e.g. Tariq Mahmood"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 text-[14px] bg-[#F8F6F1] border border-[#D4CFC4] text-[#121922] placeholder:text-[#555960]/70 rounded-none focus:outline-none focus:border-[#121922]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-city"
                      className="block text-[12px] font-medium text-[#121922] mb-1.5"
                    >
                      City &amp; Project Location
                    </label>
                    <input
                      id="booking-city"
                      type="text"
                      required
                      placeholder="e.g. Dina, Jhelum, Gujrat, Islamabad"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 text-[14px] bg-[#F8F6F1] border border-[#D4CFC4] text-[#121922] placeholder:text-[#555960]/70 rounded-none focus:outline-none focus:border-[#121922]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[12px] font-medium text-[#121922] mb-1.5"
                  >
                    Service / Finishing System
                  </label>
                  <select
                    id="booking-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 text-[14px] bg-[#F8F6F1] border border-[#D4CFC4] text-[#121922] rounded-none focus:outline-none focus:border-[#121922]"
                  >
                    {!SERVICE_OPTIONS.includes(service) && (
                      <option value={service}>{service}</option>
                    )}
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-[12px] font-medium text-[#121922] mb-1.5"
                  >
                    House / Plot Size or Specific Requirements (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="e.g. 10 Marla house front elevation Travertine + drawing room False Ceiling"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 text-[14px] bg-[#F8F6F1] border border-[#D4CFC4] text-[#121922] placeholder:text-[#555960]/70 rounded-none focus:outline-none focus:border-[#121922] resize-y"
                  />
                </div>

                {errorMsg && (
                  <p className="text-[13px] font-medium text-[#9E7830]" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#121922] text-[#F8F6F1] text-[13px] font-medium tracking-wide rounded-none hover:bg-[#1B4332] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                    Continue to WhatsApp
                  </button>
                  <span className="text-[12px] text-[#555960]">
                    Pre-fills your inquiry directly for {BUSINESS_INFO.primaryPhoneDisplay}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Quiet Bottom Footer Strip with Transparent Crest */}
      <div className="bg-[#121922] text-[#F8F6F1] border-t border-[#25303F]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#A8B0BA]">
          <div className="flex flex-wrap items-center gap-3">
            <img
              src={BUSINESS_INFO.logoUrl}
              alt="Siddiqui Enterprises crest"
              referrerPolicy="no-referrer"
              className="w-7 h-7 object-contain shrink-0"
            />
            <span className="font-serif text-[15px] sm:text-[16px] tracking-[0.1em] text-[#F8F6F1]">
              SIDDIQUI ENTERPRISES PRIVATE LIMITED
            </span>
            <span className="text-[#5E6875] hidden sm:inline">·</span>
            <span>Dina, Punjab, Pakistan</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#collections" className="hover:text-[#F8F6F1] transition-colors">
              Services
            </a>
            <a href="#estimator" className="hover:text-[#F8F6F1] transition-colors">
              Cost Estimator
            </a>
            <a href="#installations" className="hover:text-[#F8F6F1] transition-colors">
              Transformations
            </a>
            <span className="tabular-nums">
              © {new Date().getFullYear()} {BUSINESS_INFO.companyName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
