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
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-80px)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-center px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20 border-b lg:border-b-0 lg:border-r border-[#E3DDD3]"
        >
          <p className="text-[13px] font-medium tracking-[0.06em] text-[#8A6A3D] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-6 font-serif text-[clamp(2.2rem,4.8vw,4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14181C] max-w-[680px]">
            {t.hero.title}
          </h1>

          <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.75] text-[#4A4E54] max-w-[560px]">
            {t.hero.body}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#14181C] text-[#F7F5F1] text-[14px] font-medium rounded-none hover:bg-[#2A2F35] transition-colors duration-150"
            >
              {t.hero.ctaPrimary}
              <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent text-[#14181C] border border-[#14181C] text-[14px] font-medium rounded-none hover:bg-[#14181C] hover:text-[#F7F5F1] transition-colors duration-150"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              {t.hero.ctaSecondary}
            </a>
          </div>

          <div className="mt-14 pt-8 border-t border-[#E3DDD3] grid grid-cols-3 gap-6">
            <div>
              <p className="font-serif text-[28px] sm:text-[32px] text-[#14181C] leading-none">{t.hero.stat1Value}</p>
              <p className="mt-2 text-[12px] sm:text-[13px] leading-[1.5] text-[#5A5E64]">{t.hero.stat1Label}</p>
            </div>
            <div>
              <p className="font-serif text-[28px] sm:text-[32px] text-[#14181C] leading-none">{t.hero.stat2Value}</p>
              <p className="mt-2 text-[12px] sm:text-[13px] leading-[1.5] text-[#5A5E64]">{t.hero.stat2Label}</p>
            </div>
            <div>
              <p className="font-serif text-[28px] sm:text-[32px] text-[#14181C] leading-none">{t.hero.stat3Value}</p>
              <p className="mt-2 text-[12px] sm:text-[13px] leading-[1.5] text-[#5A5E64]">{t.hero.stat3Label}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative min-h-[52vh] lg:min-h-0"
        >
          <img
            src={HERO_IMG_TRAVERTINE}
            alt="Finished villa exterior with travertine stone texture by Siddiqui Enterprises"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#14181C]/70 via-[#14181C]/20 to-transparent p-6 sm:p-8 lg:p-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[#F7F5F1] text-[13px] font-medium tracking-[0.04em]">Travertine stone texture</p>
                <p className="text-[#D9D4CA] text-[13px] mt-1">Residential elevation, Punjab</p>
              </div>
              <a
                href={`tel:${BUSINESS_INFO.primaryPhoneTel}`}
                className="hidden sm:inline-flex text-[#F7F5F1] text-[13px] font-medium border-b border-[#F7F5F1]/40 pb-0.5 hover:border-[#F7F5F1] transition-colors tabular-nums"
              >
                {BUSINESS_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
