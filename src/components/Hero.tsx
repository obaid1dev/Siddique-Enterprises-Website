import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Phone } from 'lucide-react';
import { HERO_IMG_TRAVERTINE } from '../data/surfaces';
import { BUSINESS_INFO, buildQuickWhatsAppMessage, buildWhatsAppHref } from '../utils/whatsapp';
import { useLang } from '../LangContext';

export const Hero: React.FC = () => {
  const { t, lang } = useLang();
  const waHref = buildWhatsAppHref(buildQuickWhatsAppMessage('meeting'));

  return (
    <section id="top" className="bg-[#F7F5F1]">
      <div className="max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100svh-80px)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-end px-5 sm:px-8 lg:px-14 xl:px-16 py-12 sm:py-16 lg:py-16 border-b lg:border-b-0 lg:border-r border-[#DDD7CB] bg-[#F7F5F1]"
        >
          <div className="max-w-[620px]">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-[#8A6A3D]" aria-hidden="true" />
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] text-[#7A5C35] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.hero.eyebrow}
              </p>
            </div>

            <p className="font-serif text-[24px] sm:text-[30px] leading-[1.2] text-[#7A5C35] italic mb-5">
              {t.hero.tagline}
            </p>

            <h1 className="font-serif text-[clamp(2.6rem,5.2vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#14181C] text-balance">
              {t.hero.title}
            </h1>

            <p className="mt-7 text-[16px] sm:text-[17px] leading-[1.85] text-[#4A4E54] max-w-[520px]">
              {t.hero.body}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="#work"
                onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#14181C] text-[#F7F5F1] text-[14px] font-medium rounded-none hover:bg-[#2A2F35] transition-colors duration-150 min-w-[180px]"
              >
                {t.hero.ctaPrimary}
                <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-transparent text-[#14181C] border border-[#A9A297] text-[14px] font-medium rounded-none hover:border-[#14181C] hover:bg-[#14181C] hover:text-[#F7F5F1] transition-colors duration-150 min-w-[180px]"
              >
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="mt-14 lg:mt-16 pt-8 border-t border-[#DDD7CB] grid grid-cols-3 gap-4 sm:gap-8 max-w-[620px]">
            <div>
              <p className="font-serif text-[30px] sm:text-[36px] text-[#14181C] leading-none tracking-[-0.02em]">{t.hero.stat1Value}</p>
              <p className="mt-3 text-[12px] sm:text-[13px] leading-[1.6] text-[#5A5E64] max-w-[160px]">{t.hero.stat1Label}</p>
            </div>
            <div className="border-l border-[#DDD7CB] pl-4 sm:pl-8">
              <p className="font-serif text-[30px] sm:text-[36px] text-[#14181C] leading-none tracking-[-0.02em]">{t.hero.stat2Value}</p>
              <p className="mt-3 text-[12px] sm:text-[13px] leading-[1.6] text-[#5A5E64] max-w-[160px]">{t.hero.stat2Label}</p>
            </div>
            <div className="border-l border-[#DDD7CB] pl-4 sm:pl-8">
              <p className="font-serif text-[30px] sm:text-[36px] text-[#14181C] leading-none tracking-[-0.02em]">{t.hero.stat3Value}</p>
              <p className="mt-3 text-[12px] sm:text-[13px] leading-[1.6] text-[#5A5E64] max-w-[160px]">{t.hero.stat3Label}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.01 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative min-h-[56vh] lg:min-h-0 bg-[#DCD6CB]"
        >
          <img
            src={HERO_IMG_TRAVERTINE}
            alt="Finished villa exterior with travertine stone texture by Siddiqui Enterprises"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14181C]/55 via-[#14181C]/0 to-transparent" />
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
            <div className="bg-[#F7F5F1]/92 backdrop-blur-[2px] border border-[#E6E0D6] px-4 py-3 sm:px-5 sm:py-4 max-w-[260px]">
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#7A5C35] font-medium" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {lang === 'ur' ? 'نمایاں کام' : 'Featured finish'}
              </p>
              <p className="mt-2 font-serif text-[22px] leading-[1.15] text-[#14181C]">
                {lang === 'ur' ? 'ٹریورٹائن اسٹون ٹیکسچر' : 'Travertine stone texture'}
              </p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-[#F7F5F1] text-[14px] font-medium">Dina, Punjab</p>
              <p className="text-[#E7E1D7] text-[13px] mt-1">{lang === 'ur' ? 'گھروں اور کمرشل منصوبوں کے لیے بیرونی اور اندرونی فنشنگ' : 'Exterior and interior finishing for homes and commercial projects'}</p>
            </div>
            <a
              href={`tel:${BUSINESS_INFO.primaryPhoneTel}`}
              className="hidden sm:inline-flex items-center gap-2 text-[#F7F5F1] text-[13px] font-medium border border-[#F7F5F1]/35 px-4 py-3 hover:bg-[#F7F5F1] hover:text-[#14181C] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              {BUSINESS_INFO.primaryPhoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
