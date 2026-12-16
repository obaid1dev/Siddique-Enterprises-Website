import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, MessageSquare } from 'lucide-react';
import { HERO_IMG_TRAVERTINE } from '../data/surfaces';
import {
  BUSINESS_INFO,
  buildQuickWhatsAppMessage,
  buildWhatsAppHref,
} from '../utils/whatsapp';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const meetingWaHref = buildWhatsAppHref(buildQuickWhatsAppMessage('meeting'));

  return (
    <section id="top" className="border-b border-[#E2DDD3] bg-[#F8F6F1]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Focused Editorial Value Proposition (Zero Repetitive Header Lockup) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 px-4 sm:px-6 lg:px-12 py-10 sm:py-14 lg:py-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2DDD3]"
        >
          <div>
            <p className="text-[12.5px] font-medium tracking-wide text-[#9E7830]">
              {BUSINESS_INFO.location} <span aria-hidden="true">·</span> Serving Across Pakistan
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.3rem,4.2vw,3.95rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#121922] text-balance">
              Architectural Stone Textures &amp; Modern Interior Finishes.
            </h1>

            <p className="mt-5 sm:mt-6 text-[15px] lg:text-[16px] leading-[1.68] text-[#555960] max-w-[50ch]">
              Engineered exterior Rockwall, Travertine, and Graphy textures paired with Gypsum False Ceilings, Imported Ceilings, WPC Wall Paneling, Rang Paint Work, and commercial Panaflex—delivered with transparent PKR rates and written warranties.
            </p>

            <div className="mt-8 sm:mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="#estimator"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#121922] text-[#F8F6F1] text-[13px] font-medium tracking-wide rounded-none hover:bg-[#1B4332] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7830]"
              >
                Calculate Project Cost
                <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              </a>
              <a
                href={meetingWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white text-[#121922] border border-[#121922] text-[13px] font-medium tracking-wide rounded-none hover:bg-[#EFECE5] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7830]"
              >
                <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                Book on WhatsApp
              </a>
            </div>
          </div>

          {/* 3-Column Architectural Proof Metrics */}
          <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#E2DDD3] grid grid-cols-3">
            <div className="pr-2.5 sm:pr-4">
              <p className="font-serif text-[21px] sm:text-[27px] lg:text-[32px] font-medium leading-none text-[#121922] tabular-nums">
                25 Yrs
              </p>
              <p className="mt-2 text-[11px] sm:text-[12px] leading-[1.35] text-[#555960]">
                Travertine Written Warranty
              </p>
            </div>
            <div className="px-2.5 sm:px-4 border-l border-[#E2DDD3]">
              <p className="font-serif text-[21px] sm:text-[27px] lg:text-[32px] font-medium leading-none text-[#121922] tabular-nums">
                8 Systems
              </p>
              <p className="mt-2 text-[11px] sm:text-[12px] leading-[1.35] text-[#555960]">
                Textures, Ceilings &amp; Signage
              </p>
            </div>
            <div className="pl-2.5 sm:pl-4 border-l border-[#E2DDD3]">
              <p className="font-serif text-[21px] sm:text-[27px] lg:text-[32px] font-medium leading-none text-[#121922] tabular-nums">
                PKR 50+
              </p>
              <p className="mt-2 text-[11px] sm:text-[12px] leading-[1.35] text-[#555960]">
                Starting Per Sq. Ft. Rate
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Full-Bleed Architectural Showcase + Navy Spec Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col bg-[#EFECE5]"
        >
          <div className="relative flex-1 aspect-[4/3] lg:aspect-auto lg:min-h-[610px] overflow-hidden">
            {!imgError ? (
              <img
                src={HERO_IMG_TRAVERTINE}
                alt="Architectural interior featuring travertine stone surfaces, fluted wood paneling, and recessed ceiling lighting"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full lg:absolute lg:inset-0 object-cover rounded-none"
              />
            ) : (
              <SurfaceSpecimenVisual
                type="travertine"
                title="Travertine Stone & Interior Paneling"
              />
            )}
          </div>

          <div className="px-4 sm:px-6 lg:px-8 py-3.5 bg-[#121922] text-[#F8F6F1] border-t border-[#222C3A] flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <p className="text-[12px] sm:text-[13px] text-[#D7D2C8] tabular-nums">
              Travertine PKR 150 · Rockwall PKR 60–80 · Graphy PKR 50 · False Ceiling PKR 120 · Imported Ceiling PKR 90
            </p>
            <a
              href={`tel:${BUSINESS_INFO.primaryPhoneTel}`}
              className="text-[12px] font-medium text-[#D4AF63] hover:text-white transition-colors tabular-nums shrink-0"
            >
              {BUSINESS_INFO.primaryPhoneDisplay} · {BUSINESS_INFO.secondaryPhoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
