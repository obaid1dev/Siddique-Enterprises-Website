import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, buildBookingWhatsAppMessage, buildWhatsAppHref } from '../utils/whatsapp';
import { SURFACE_CATALOG } from '../data/surfaces';
import { useLang } from '../LangContext';

interface Props {
  prefilledService: string;
}

export const ShowroomFooter: React.FC<Props> = ({ prefilledService }) => {
  const { t, lang } = useLang();
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (prefilledService) setService(prefilledService);
  }, [prefilledService]);

  useEffect(() => {
    if (!service) {
      setService(lang === 'ur' ? SURFACE_CATALOG[0].titleUr : SURFACE_CATALOG[0].title);
    }
  }, [lang]); // eslint-disable-line

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildBookingWhatsAppMessage({ name, city, service, notes, lang });
    window.open(buildWhatsAppHref(message), '_blank', 'noopener,noreferrer');
  };

  const serviceOptions = SURFACE_CATALOG.map((s) => ({
    value: lang === 'ur' ? s.titleUr : s.title,
    label: lang === 'ur' ? s.titleUr : s.title,
  }));
  const otherLabel = lang === 'ur' ? 'دیگر / عمومی استفسار' : 'Other / general inquiry';
  serviceOptions.push({ value: otherLabel, label: otherLabel });

  return (
    <footer id="contact" className="bg-[#EAE7E0] border-t border-[#D6D0C6]">
      <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#8A6A3D]" aria-hidden="true" />
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] text-[#7A5C35] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.contact.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14181C] max-w-[560px]">
              {t.contact.title}
            </h2>
            <p className="mt-6 text-[16px] leading-[1.85] text-[#4A4E54] max-w-[500px]">
              {t.contact.body}
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 border border-[#D6D0C6] bg-[#F7F5F1] flex items-center justify-center text-[#7A5C35]">
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[12px] text-[#6A6E74] mb-2 tracking-[0.04em]">{t.contact.call} / {t.contact.whatsapp}</p>
                  <a href={`tel:${BUSINESS_INFO.primaryPhoneTel}`} className="block text-[18px] text-[#14181C] font-medium tabular-nums hover:text-[#7A5C35] transition-colors">
                    {BUSINESS_INFO.primaryPhoneDisplay}
                  </a>
                  <a href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`} className="block text-[18px] text-[#14181C] font-medium tabular-nums hover:text-[#7A5C35] transition-colors mt-1">
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 shrink-0 border border-[#D6D0C6] bg-[#F7F5F1] flex items-center justify-center text-[#7A5C35]">
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[12px] text-[#6A6E74] mb-2 tracking-[0.04em]">{t.contact.office}</p>
                  <p className="text-[16px] text-[#14181C]">{t.contact.officeCity}</p>
                  <p className="mt-2 text-[13px] leading-[1.75] text-[#5A5E64] max-w-[340px]">{t.contact.area}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#D0C9BC]">
              <p className="text-[12px] text-[#6A6E74] tracking-[0.1em] uppercase mb-5" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {lang === 'ur' ? 'رابطہ برائے' : 'Direct contact'}
              </p>
              <div className="space-y-4">
                <div>
                  <p className="font-serif text-[24px] text-[#14181C] leading-tight">Faisal Nadeem Siddiqui</p>
                  <p className="text-[13px] text-[#7A5C35] mt-1">{lang === 'ur' ? 'چیف ایگزیکٹو آفیسر' : 'Chief Executive Officer'}</p>
                </div>
                <div>
                  <p className="font-serif text-[24px] text-[#14181C] leading-tight">Muhammed Waseem Siddiqui</p>
                  <p className="text-[13px] text-[#7A5C35] mt-1">{lang === 'ur' ? 'ڈائریکٹر' : 'Director'}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="bg-[#F7F5F1] border border-[#D6D0C6] p-6 sm:p-8 lg:p-10">
              <div className="flex items-start justify-between gap-4 mb-8 pb-6 border-b border-[#E3DDD3]">
                <div>
                  <h3 className="font-serif text-[28px] text-[#14181C] leading-tight">{lang === 'ur' ? 'اپنا منصوبہ بتائیں' : 'Tell us about your project'}</h3>
                  <p className="mt-2 text-[14px] text-[#5A5E64]">{lang === 'ur' ? 'ہم واٹس ایپ پر جواب دیں گے۔' : 'We’ll reply on WhatsApp to confirm the next step.'}</p>
                </div>
                <div className="hidden sm:flex w-11 h-11 border border-[#D6D0C6] items-center justify-center text-[#7A5C35]">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-[13px] font-medium text-[#14181C] mb-2">{t.contact.name}</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3.5 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors"
                    placeholder={lang === 'ur' ? 'آپ کا نام' : 'Your full name'}
                  />
                </label>
                <label className="block">
                  <span className="block text-[13px] font-medium text-[#14181C] mb-2">{t.contact.city}</span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3.5 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors"
                    placeholder={lang === 'ur' ? 'شہر، علاقہ' : 'City or area'}
                  />
                </label>
              </div>

              <label className="block mt-5">
                <span className="block text-[13px] font-medium text-[#14181C] mb-2">{t.contact.service}</span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3.5 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </label>

              <label className="block mt-5">
                <span className="block text-[13px] font-medium text-[#14181C] mb-2">{t.contact.notes}</span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3.5 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors resize-y"
                  placeholder={t.contact.notesPlaceholder}
                />
              </label>

              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#1F4A3A] text-[#F7F5F1] text-[14px] font-medium rounded-none hover:bg-[#183A2E] transition-colors duration-150 cursor-pointer min-w-[220px]"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  {t.contact.submit}
                </button>
                <p className="text-[12px] text-[#6A6E74] leading-[1.7] max-w-[280px]">
                  {lang === 'ur' ? 'آپ کا پیغام واٹس ایپ پر لکھا ہوا کھلے گا۔' : 'This opens WhatsApp with your message ready to send.'}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-[#D0C9BC] bg-[#F7F5F1]">
        <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={BUSINESS_INFO.logoUrl} alt="" className="w-8 h-8 object-contain" aria-hidden="true" />
            <p className="text-[13px] text-[#4A4E54]">
              <span className="font-medium text-[#14181C]">Siddiqui Enterprises</span>
              <span className="mx-2 text-[#A8A49C]">·</span>
              <span>{t.footer.based}</span>
            </p>
          </div>
          <p className="text-[12px] text-[#6A6E74]">© {new Date().getFullYear()} {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
