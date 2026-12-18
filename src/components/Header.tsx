import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/whatsapp';
import { useLang } from '../LangContext';

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLang();

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleLang = () => setLang(lang === 'en' ? 'ur' : 'en');

  const links = [
    { id: 'services', label: t.nav.services },
    { id: 'work', label: t.nav.work },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5F1]/92 backdrop-blur-md border-b border-[#DDD7CB]">
      <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 h-[72px] sm:h-[80px] flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); scrollTo('top'); }}
          className="inline-flex items-center gap-3 shrink-0 group"
        >
          <img
            src={BUSINESS_INFO.logoUrl}
            alt="Siddiqui Enterprises"
            className="w-9 h-9 sm:w-11 sm:h-11 object-contain"
          />
          <div className="leading-none">
            <span className="block font-serif text-[20px] sm:text-[24px] font-medium tracking-[-0.01em] text-[#14181C]">
              Siddiqui Enterprises
            </span>
            <span className="hidden sm:block mt-1 text-[10px] tracking-[0.18em] uppercase text-[#7A6A52]" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
              {lang === 'ur' ? 'اسٹون ٹیکسچر اور فنشنگ' : 'Stone textures & finishing'}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[14px] text-[#4A4E54]" aria-label="Primary">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => scrollTo(l.id)}
              className="py-2 hover:text-[#14181C] transition-colors duration-150 cursor-pointer bg-transparent border-0 relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#8A6A3D] hover:after:w-full after:transition-all after:duration-200"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="px-3 py-2.5 text-[13px] font-medium text-[#14181C] border border-[#D6D0C6] bg-transparent hover:border-[#14181C] transition-colors duration-150 cursor-pointer rounded-none min-w-[52px]"
            aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
          >
            <span className={lang === 'en' ? 'font-urdu text-[14px]' : 'font-sans'}>{t.langLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="hidden sm:inline-flex px-5 py-3 bg-[#14181C] text-[#F7F5F1] text-[13px] font-medium hover:bg-[#2A2F35] transition-colors duration-150 cursor-pointer rounded-none"
          >
            {t.nav.book}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2.5 border border-[#D6D0C6] bg-[#F7F5F1] text-[#14181C] rounded-none cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#DDD7CB] bg-[#F7F5F1] overflow-hidden"
            aria-label="Mobile"
          >
            <div className="px-5 py-4 flex flex-col">
              {links.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className="py-3.5 text-left text-[15px] text-[#14181C] border-b border-[#EAE6DF] last:border-b-0 bg-transparent cursor-pointer"
                >
                  {l.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="mt-5 px-5 py-3.5 bg-[#14181C] text-[#F7F5F1] text-[14px] font-medium rounded-none cursor-pointer"
              >
                {t.nav.book}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
