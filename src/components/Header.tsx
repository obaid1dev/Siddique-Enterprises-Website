import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../utils/whatsapp';

interface HeaderProps {
  onBookMeasurement: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookMeasurement }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E2DDD3] pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 sm:py-3.5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Transparent SE Crest Logo + Single-line Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7830] group"
        >
          <img
            src={BUSINESS_INFO.logoUrl}
            alt="Siddiqui Enterprises"
            referrerPolicy="no-referrer"
            className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span className="font-serif text-[15px] sm:text-[21px] font-semibold tracking-[0.07em] sm:tracking-[0.11em] text-[#121922] leading-none">
            SIDDIQUI ENTERPRISES
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[13.5px] font-medium text-[#555960]"
        >
          <a
            href="#collections"
            className="py-1 hover:text-[#121922] border-b border-transparent hover:border-[#9E7830] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#estimator"
            className="py-1 hover:text-[#121922] border-b border-transparent hover:border-[#9E7830] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Cost Estimator
          </a>
          <a
            href="#installations"
            className="py-1 hover:text-[#121922] border-b border-transparent hover:border-[#9E7830] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Transformations
          </a>
          <a
            href="#booking"
            className="py-1 hover:text-[#121922] border-b border-transparent hover:border-[#9E7830] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBookMeasurement}
            className="px-3.5 sm:px-5 py-2 sm:py-2.5 bg-[#121922] text-[#F8F6F1] text-[12px] sm:text-[13px] font-medium tracking-wide rounded-none hover:bg-[#1B4332] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7830]"
          >
            <span className="sm:hidden">Book Visit</span>
            <span className="hidden sm:inline">Schedule Measurement</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 border border-[#D4CFC4] bg-white text-[#121922] rounded-none hover:border-[#121922] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile Navigation"
            className="md:hidden mt-3 border-t border-[#E2DDD3] bg-[#F8F6F1] px-4 pt-3 pb-1 grid grid-cols-2 gap-2"
          >
            <button
              type="button"
              onClick={() => handleMobileNavClick('collections')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#121922] border border-[#E2DDD3] bg-white hover:border-[#121922] rounded-none"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleMobileNavClick('estimator')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#121922] border border-[#E2DDD3] bg-white hover:border-[#121922] rounded-none"
            >
              Cost Estimator
            </button>
            <button
              type="button"
              onClick={() => handleMobileNavClick('installations')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#121922] border border-[#E2DDD3] bg-white hover:border-[#121922] rounded-none"
            >
              Transformations
            </button>
            <button
              type="button"
              onClick={() => handleMobileNavClick('booking')}
              className="py-2.5 px-3 text-left text-[13px] font-medium text-[#121922] border border-[#E2DDD3] bg-white hover:border-[#121922] rounded-none"
            >
              Contact
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
