import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, MoveHorizontal, Check } from 'lucide-react';
import {
  IMG_BEFORE_STRUCTURE,
  IMG_FLUTED_WPC,
  OFFICIAL_SERVICE_BOARDS,
} from '../data/surfaces';
import {
  buildServiceWhatsAppMessage,
  buildWhatsAppHref,
} from '../utils/whatsapp';

export const ProjectsShowcase: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section id="installations" className="py-14 sm:py-18 lg:py-24 bg-[#F8F6F1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-8 sm:pb-10 border-b border-[#E2DDD3]"
        >
          <div>
            <p className="text-[12px] font-medium tracking-wide text-[#9E7830]">
              Executed Site Transformations
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.3vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#121922] text-balance">
              Before &amp; After Site Transformations
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#555960] max-w-[62ch]">
              From raw grey structures to completed False Ceilings, Imported Ceilings, WPC Wall Paneling, exterior Travertine &amp; Rockwall stone textures, and Rang Paint executed across Punjab.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSliderPos(12)}
              className="px-3 py-1.5 text-[12px] font-medium border border-[#D4CFC4] bg-white text-[#555960] hover:border-[#121922] hover:text-[#121922] rounded-none transition-colors cursor-pointer"
            >
              Raw Structure
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(50)}
              className="px-3 py-1.5 text-[12px] font-medium border border-[#D4CFC4] bg-white text-[#555960] hover:border-[#121922] hover:text-[#121922] rounded-none transition-colors cursor-pointer"
            >
              50 / 50 Split
            </button>
            <button
              type="button"
              onClick={() => setSliderPos(88)}
              className="px-3 py-1.5 text-[12px] font-medium border border-[#D4CFC4] bg-white text-[#555960] hover:border-[#121922] hover:text-[#121922] rounded-none transition-colors cursor-pointer"
            >
              Finished Interior
            </button>
          </div>
        </motion.div>

        {/* Interactive Before & After Comparison Feature */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 sm:pb-14 border-b border-[#E2DDD3]">
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#D4CFC4] bg-[#EFECE5] select-none cursor-ew-resize touch-none"
              role="region"
              aria-label="Before and after false ceiling and WPC wall paneling transformation"
            >
              {/* After Image */}
              <img
                src={IMG_FLUTED_WPC}
                alt="Completed interior with fluted walnut WPC wall paneling, recessed LED false ceiling, and smooth wall paint"
                referrerPolicy="no-referrer"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover rounded-none"
              />

              {/* Before Image */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={IMG_BEFORE_STRUCTURE}
                  alt="Raw unfinished concrete grey structure prior to false ceiling framing, wall paneling, and interior finishing"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover rounded-none"
                />
              </div>

              {/* Bottom Corner Labels */}
              <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 px-2.5 sm:px-3 py-1 bg-[#121922]/90 text-[#F8F6F1] text-[10px] sm:text-[11px] font-medium tracking-wide pointer-events-none">
                Before <span className="hidden sm:inline">· Raw Grey Structure</span>
              </span>
              <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 px-2.5 sm:px-3 py-1 bg-[#121922]/90 text-[#F8F6F1] text-[10px] sm:text-[11px] font-medium tracking-wide pointer-events-none">
                After <span className="hidden sm:inline">· Ceiling, Paneling &amp; Paint</span>
              </span>

              {/* Vertical Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#F8F6F1] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-[#121922] text-[#D4AF63] border border-[#D4AF63] flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
              <span className="text-[12px] text-[#555960]">
                Drag comparison handle across interior shell
              </span>
              <input
                type="range"
                aria-label="Adjust before and after comparison slider"
                min={4}
                max={96}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="aurelia-slider w-full sm:w-44"
              />
            </div>
          </div>

          {/* Right Narrative & Testimonial */}
          <div className="lg:col-span-4 flex flex-col justify-between py-1">
            <div>
              <p className="text-[12px] text-[#555960] tabular-nums">
                Dina &amp; Jhelum, Punjab <span aria-hidden="true">·</span> 2,400 Sq. Ft. <span aria-hidden="true">·</span> 10-Day Turnkey
              </p>
              <h3 className="mt-3 font-serif text-[26px] sm:text-[30px] font-medium leading-[1.15] text-[#121922]">
                Raw Structure to Turnkey Wall Paneling &amp; False Ceiling
              </h3>
              <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-[#555960]">
                Transformed an exposed concrete grey structure by suspending moisture-rated Gypsum false ceilings (PKR 120 / sq. ft.) with warm cove lighting, mounting curved fluted WPC wall slats, and sealing walls with smooth matte architectural paint.
              </p>
            </div>

            <blockquote className="mt-6 sm:mt-8 pt-6 border-t border-[#E2DDD3]">
              <p className="font-serif italic text-[19px] sm:text-[20px] leading-[1.45] text-[#121922]">
                “Siddiqui Enterprises completed our exterior Travertine texture with 25-year warranty and delivered our interior False Ceilings and Wall Paneling cleanly on schedule.”
              </p>
              <footer className="mt-4 text-[13px]">
                <span className="font-medium text-[#121922]">Tariq Mahmood</span>
                <span className="text-[#555960]"> · Homeowner, Jhelum Cantt</span>
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Official Exterior & Interior Service Showcase Boards */}
        <div className="mt-12 sm:mt-14">
          <div className="pb-6">
            <h3 className="font-serif text-[26px] sm:text-[30px] font-medium text-[#121922]">
              Exterior &amp; Interior Finishing Portfolios
            </h3>
            <p className="mt-2 text-[14px] text-[#555960] max-w-[60ch]">
              Explore our official Exterior Rockwall, Travertine Stone, Graphy Texture, False Ceiling, Imported Ceiling &amp; Wall Paneling brochures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {OFFICIAL_SERVICE_BOARDS.map((board, idx) => {
              const waHref = buildWhatsAppHref(
                buildServiceWhatsAppMessage({
                  serviceTitle: board.whatsappTopic,
                  category: board.category,
                  rateRange: 'Official Rate Card (PKR 50 – 150 / sq. ft.)',
                })
              );

              return (
                <motion.article
                  key={board.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border border-[#E2DDD3] bg-white flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[3/4] w-full bg-[#121922] overflow-hidden border-b border-[#E2DDD3]">
                      <img
                        src={board.posterUrl}
                        alt={board.posterAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <p className="text-[12px] text-[#555960] leading-snug">
                        {board.category}
                      </p>
                      <h4 className="mt-2 font-serif text-[22px] font-medium leading-[1.2] text-[#121922]">
                        {board.title}
                      </h4>
                      {board.subtitleUrdu && (
                        <p
                          dir="rtl"
                          lang="ur"
                          className="mt-1.5 text-[14px] text-[#9E7830] font-medium text-left"
                        >
                          {board.subtitleUrdu}
                        </p>
                      )}
                      <ul className="mt-4 space-y-2 text-[13px] text-[#555960]">
                        {board.highlights.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#1B4332] shrink-0 mt-1" strokeWidth={2} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#E2DDD3]">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#121922] text-[#F8F6F1] text-[12px] font-medium rounded-none hover:bg-[#1B4332] transition-colors duration-150 whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Inquire on WhatsApp
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
