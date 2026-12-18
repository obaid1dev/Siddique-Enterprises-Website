import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';
import { IMG_BEFORE_STRUCTURE, IMG_FLUTED_WPC, PROJECT_PHOTOS } from '../data/surfaces';
import { useLang } from '../LangContext';

export const ProjectsShowcase: React.FC = () => {
  const { t, lang } = useLang();
  const [sliderPos, setSliderPos] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePosition(e.clientX);
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };
  const handlePointerUp = () => setIsDragging(false);

  return (
    <section id="work" className="py-16 sm:py-24 lg:py-28 bg-[#EFECE6] border-y border-[#E3DDD3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[720px]"
        >
          <p className="text-[13px] font-medium tracking-[0.06em] text-[#8A6A3D] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
            {t.work.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#14181C]">
            {t.work.title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.75] text-[#4A4E54] max-w-[620px]">
            {t.work.body}
          </p>
        </motion.div>

        {/* Before / after - the one rich moment */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#D6D0C6] bg-[#E6E2DA] select-none cursor-ew-resize touch-none"
              role="region"
              aria-label="Before and after project comparison"
            >
              <img
                src={IMG_FLUTED_WPC}
                alt="Completed interior with fluted WPC wall paneling and ceiling work"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
                <img
                  src={IMG_BEFORE_STRUCTURE}
                  alt="Raw unfinished structure before finishing work"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-4 left-4 z-10 px-3 py-1.5 bg-[#14181C]/85 text-[#F7F5F1] text-[11px] font-medium tracking-wide pointer-events-none">
                {lang === 'ur' ? 'پہلے' : 'Before'}
              </span>
              <span className="absolute bottom-4 right-4 z-10 px-3 py-1.5 bg-[#14181C]/85 text-[#F7F5F1] text-[11px] font-medium tracking-wide pointer-events-none">
                {lang === 'ur' ? 'بعد میں' : 'After'}
              </span>
              <div className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#F7F5F1] pointer-events-none" style={{ left: `${sliderPos}%` }}>
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#14181C] text-[#F7F5F1] border border-[#F7F5F1]/40 flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="text-[12px] text-[#6A6E74]">
                {lang === 'ur' ? 'موازنہ دیکھنے کے لیے سلائیڈر کھینچیں' : 'Drag to compare'}
              </span>
              <input
                type="range"
                aria-label="Comparison slider"
                min={4}
                max={96}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-40 accent-[#14181C]"
              />
            </div>
          </div>

          <div className="lg:col-span-4 pb-2">
            <p className="text-[12px] text-[#6A6E74] tracking-[0.04em]">
              {lang === 'ur' ? 'دینہ و جہلم، پنجاب' : 'Dina & Jhelum, Punjab'}
            </p>
            <h3 className="mt-3 font-serif text-[28px] sm:text-[32px] font-medium leading-[1.2] text-[#14181C]">
              {lang === 'ur' ? 'کچی تعمیر سے مکمل اندرونی فنش تک' : 'From bare structure to finished interior'}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#4A4E54]">
              {lang === 'ur'
                ? 'ایک کچی کنکریٹ ساخت کو جپسم فالس سیلنگ، فلوٹڈ WPC وال پینلنگ اور ہموار پینٹ ورک کے ساتھ مکمل رہائشی اندرونی جگہ میں بدل دیا گیا۔'
                : 'A bare concrete structure turned into a finished living space with gypsum false ceiling, fluted WPC wall paneling, and smooth paint work — measured, built, and handed over by our team.'}
            </p>
          </div>
        </div>

        {/* Project photo gallery */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#D6D0C6]">
          <div className="max-w-[640px]">
            <h3 className="font-serif text-[28px] sm:text-[32px] font-medium leading-[1.2] text-[#14181C]">{t.work.galleryTitle}</h3>
            <p className="mt-3 text-[15px] leading-[1.75] text-[#4A4E54]">{t.work.galleryBody}</p>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {PROJECT_PHOTOS.map((photo, i) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.25) }}
                className={[
                  'group relative overflow-hidden bg-[#E6E2DA] border border-[#E3DDD3]',
                  photo.span === 'wide' ? 'col-span-2 aspect-[4/3]' : 'col-span-1 aspect-[3/4]',
                ].join(' ')}
              >
                <img
                  src={photo.src}
                  alt={lang === 'ur' ? photo.altUr : photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#14181C]/65 to-transparent px-3 py-3 sm:px-4 sm:py-4">
                  <span className="text-[11px] sm:text-[12px] text-[#F7F5F1] font-medium">
                    {lang === 'ur' ? photo.captionUr : photo.caption}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
