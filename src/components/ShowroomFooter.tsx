import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone, MapPin } from 'lucide-react';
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
    const message = buildBookingWhatsAppMessage({
      name,
      city,
      service,
      notes,
      lang,
    });
    window.open(buildWhatsAppHref(message), '_blank', 'noopener,noreferrer');
  };

  const serviceOptions = SURFACE_CATALOG.map((s) => ({
    value: lang === 'ur' ? s.titleUr : s.title,
    label: lang === 'ur' ? s.titleUr : s.title,
  }));
  const otherLabel = lang === 'ur' ? 'دیگر / عمومی استفسار' : 'Other / general inquiry';
  serviceOptions.push({ value: otherLabel, label: otherLabel });

  return (
    <footer id="contact" className="bg-[#EFECE6] border-t border-[#E3DDD3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#8A6A3D] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#14181C]">
              {t.contact.title}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.8] text-[#4A4E54] max-w-[520px]">
              {t.contact.body}
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 border border-[#D6D0C6] bg-[#F7F5F1] flex items-center justify-center text-[#6A5A3A]">
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[13px] text-[#6A6E74] mb-1">{t.contact.call} / {t.contact.whatsapp}</p>
                  <a href={`tel:${BUSINESS_INFO.primaryPhoneTel}`} className="block text-[16px] text-[#14181C] font-medium tabular-nums hover:text-[#6A5A3A] transition-colors">
                    {BUSINESS_INFO.primaryPhoneDisplay}
                  </a>
                  <a href={`tel:${BUSINESS_INFO.secondaryPhoneTel}`} className="block text-[16px] text-[#14181C] font-medium tabular-nums hover:text-[#6A5A3A] transition-colors mt-1">
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 border border-[#D6D0C6] bg-[#F7F5F1] flex items-center justify-center text-[#6A5A3A]">
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[13px] text-[#6A6E74] mb-1">{t.contact.office}</p>
                  <p className="text-[15px] text-[#14181C]">{t.contact.officeCity}</p>
                  <p className="mt-1 text-[13px] leading-[1.7] text-[#5A5E64] max-w-[340px]">{t.contact.area}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#D6D0C6]">
              <p className="font-serif text-[20px] text-[#14181C]">Faisal Nadeem Siddiqui</p>
              <p className="text-[13px] text-[#6A5A3A] mt-1">{lang === 'ur' ? 'چیف ایگزیکٹو آفیسر' : 'Chief Executive Officer'}</p>
              <p className="font-serif text-[20px] text-[#14181C] mt-5">Muhammed Waseem Siddiqui</p>
              <p className="text-[13px] text-[#6A5A3A] mt-1">{lang === 'ur' ? 'ڈائریکٹر' : 'Director'}</p>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-[13px] font-medium text-[#14181C] mb-2">{t.contact.name}</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors"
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
                    className="w-full px-4 py-3 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors"
                    placeholder={lang === 'ur' ? 'شہر، علاقہ' : 'City or area'}
                  />
                </label>
              </div>

              <label className="block mt-5">
                <span className="block text-[13px] font-medium text-[#14181C] mb-2">{t.contact.service}</span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors"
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
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-[#D6D0C6] text-[14px] text-[#14181C] rounded-none outline-none focus:border-[#14181C] transition-colors resize-y"
                  placeholder={t.contact.notesPlaceholder}
                />
              </label>

              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1F4A3A] text-[#F7F5F1] text-[14px] font-medium rounded-none hover:bg-[#183A2E] transition-colors duration-150 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  {t.contact.submit}
                </button>
                <p className="text-[12px] text-[#6A6E74] leading-[1.6] max-w-[280px]">
                  {lang === 'ur' ? 'آپ کا پیغام واٹس ایپ پر لکھا ہوا کھلے گا۔' : 'This opens WhatsApp with your message ready to send.'}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-[#D6D0C6]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={BUSINESS_INFO.logoUrl} alt="" className="w-7 h-7 object-contain" aria-hidden="true" />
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
