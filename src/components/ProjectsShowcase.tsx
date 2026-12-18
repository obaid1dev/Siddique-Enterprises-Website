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
    <section id="work" className="py-20 sm:py-28 bg-[#14181C] text-[#F7F5F1]">
      <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 sm:pb-12 border-b border-[#F7F5F1]/12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#C8A97A]" aria-hidden="true" />
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] text-[#C8A97A] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.work.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#F7F5F1] max-w-[760px]">
              {t.work.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 text-[16px] leading-[1.85] text-[#CFC9BF] max-w-[520px] lg:justify-self-end"
          >
            {t.work.body}
          </motion.p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#F7F5F1]/10 bg-[#2A2E33] select-none cursor-ew-resize touch-none"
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
                  className="absolute inset-0 w-full h-full object-cover grayscale-[15%]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#14181C]/45 to-transparent pointer-events-none" />
              <span className="absolute bottom-4 left-4 z-10 px-3 py-1.5 bg-[#14181C]/80 text-[#F7F5F1] text-[11px] font-medium tracking-[0.06em] pointer-events-none">
                {lang === 'ur' ? 'پہلے' : 'Before'}
              </span>
              <span className="absolute bottom-4 right-4 z-10 px-3 py-1.5 bg-[#F7F5F1]/92 text-[#14181C] text-[11px] font-medium tracking-[0.06em] pointer-events-none">
                {lang === 'ur' ? 'بعد میں' : 'After'}
              </span>
              <div className="absolute top-0 bottom-0 z-20 w-px bg-[#F7F5F1] pointer-events-none" style={{ left: `${sliderPos}%` }}>
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-[#F7F5F1] text-[#14181C] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="text-[12px] text-[#B8B2A8]">
                {lang === 'ur' ? 'موازنہ دیکھنے کے لیے گھسیٹیں' : 'Drag to compare the transformation'}
              </span>
              <input
                type="range"
                aria-label="Comparison slider"
                min={4}
                max={96}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-40 accent-[#C8A97A]"
              />
            </div>
          </div>

          <div className="lg:col-span-4 pb-2">
            <p className="text-[12px] text-[#C8A97A] tracking-[0.12em] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
              {lang === 'ur' ? 'دینہ و جہلم، پنجاب' : 'Dina & Jhelum, Punjab'}
            </p>
            <h3 className="mt-4 font-serif text-[30px] sm:text-[36px] font-medium leading-[1.15] text-[#F7F5F1]">
              {lang === 'ur' ? 'کچی تعمیر سے مکمل اندرونی فنش تک' : 'From bare structure to finished interior'}
            </h3>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#CFC9BF]">
              {lang === 'ur'
                ? 'ایک کچی کنکریٹ ساخت کو جپسم فالس سیلنگ، فلوٹڈ WPC وال پینلنگ اور ہموار پینٹ ورک کے ساتھ مکمل رہائشی اندرونی جگہ میں بدل دیا گیا۔'
                : 'A bare concrete structure turned into a finished living space with gypsum false ceiling, fluted WPC wall paneling, and smooth paint work — measured, built, and handed over by our team.'}
            </p>
            <div className="mt-8 pt-6 border-t border-[#F7F5F1]/12 grid grid-cols-2 gap-6">
              <div>
                <p className="font-serif text-[28px] text-[#F7F5F1]">01</p>
                <p className="mt-2 text-[13px] leading-[1.7] text-[#B8B2A8]">{lang === 'ur' ? 'سائٹ وزٹ اور پیمائش' : 'Site visit and measurement'}</p>
              </div>
              <div>
                <p className="font-serif text-[28px] text-[#F7F5F1]">02</p>
                <p className="mt-2 text-[13px] leading-[1.7] text-[#B8B2A8]">{lang === 'ur' ? 'مواد اور فنش کی منتخبی' : 'Material and finish selection'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 pt-10 border-t border-[#F7F5F1]/12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <h3 className="font-serif text-[30px] sm:text-[36px] font-medium leading-[1.2] text-[#F7F5F1]">{t.work.galleryTitle}</h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#B8B2A8] max-w-[560px]">{t.work.galleryBody}</p>
            </div>
            <p className="text-[12px] text-[#8E8A84] tabular-nums">{PROJECT_PHOTOS.length} {lang === 'ur' ? 'تصاویر' : 'photos'}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {PROJECT_PHOTOS.map((photo, i) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.25) }}
                className={[
                  'group relative overflow-hidden bg-[#2A2E33] border border-[#F7F5F1]/8',
                  photo.span === 'wide' ? 'col-span-2 aspect-[16/10]' : 'col-span-1 aspect-[4/5]',
                ].join(' ')}
              >
                <img
                  src={photo.src}
                  alt={lang === 'ur' ? photo.altUr : photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14181C]/70 via-transparent to-transparent opacity-80" />
                <figcaption className="absolute bottom-0 left-0 right-0 px-4 py-4 sm:px-5">
                  <span className="text-[12px] sm:text-[13px] text-[#F7F5F1] font-medium">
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
