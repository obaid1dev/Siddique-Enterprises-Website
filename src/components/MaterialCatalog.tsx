import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CATALOG_CATEGORIES, SURFACE_CATALOG, SurfaceCategory, SurfaceItem } from '../data/surfaces';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';
import { useLang } from '../LangContext';

interface Props {
  activeCategory: SurfaceCategory;
  onSelectCategory: (c: SurfaceCategory) => void;
  onInspectItem: (item: SurfaceItem) => void;
}

export const MaterialCatalog: React.FC<Props> = ({ activeCategory, onSelectCategory, onInspectItem }) => {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const { t, lang } = useLang();

  const filtered = activeCategory === 'All Services'
    ? SURFACE_CATALOG
    : SURFACE_CATALOG.filter((i) => i.category === activeCategory);

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F7F5F1]">
      <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-[#DDD7CB] pb-10 sm:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#8A6A3D]" aria-hidden="true" />
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] text-[#7A5C35] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.services.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14181C] max-w-[760px]">
              {t.services.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 text-[16px] leading-[1.85] text-[#4A4E54] max-w-[520px] lg:justify-self-end"
          >
            {t.services.body}
          </motion.p>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-2 gap-y-2" role="tablist" aria-label="Service categories">
          {CATALOG_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            const label = lang === 'ur' ? cat.ur : cat.en;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2.5 text-[13px] font-medium rounded-none border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#14181C] text-[#F7F5F1] border-[#14181C]'
                    : 'bg-transparent text-[#5A5E64] border-transparent hover:text-[#14181C] hover:border-[#D6D0C6]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-10 lg:gap-y-12">
          {filtered.map((item, idx) => {
            const hasImg = !failed[item.id];
            const title = lang === 'ur' ? item.titleUr : item.title;
            const summary = lang === 'ur' ? item.summaryUr : item.summary;
            const warranty = lang === 'ur' ? item.warrantyLabelUr : item.warrantyLabel;
            const catLabel = CATALOG_CATEGORIES.find((c) => c.id === item.category);
            const catText = catLabel ? (lang === 'ur' ? catLabel.ur : catLabel.en) : '';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onInspectItem(item)}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-[#DCD6CB] cursor-pointer text-left"
                  aria-label={`${t.services.viewDetails}: ${title}`}
                >
                  {hasImg ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      loading="lazy"
                      onError={() => setFailed((p) => ({ ...p, [item.id]: true }))}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <SurfaceSpecimenVisual type={item.specimenType} title={title} />
                  )}
                  <div className="absolute inset-0 bg-[#14181C]/0 group-hover:bg-[#14181C]/8 transition-colors duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex px-3 py-1.5 bg-[#F7F5F1]/92 text-[11px] text-[#4A4E54] tracking-[0.02em]">
                      {catText}
                    </span>
                  </div>
                </button>

                <div className="mt-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-[26px] sm:text-[28px] leading-[1.15] text-[#14181C] font-medium">
                      {title}
                    </h3>
                    <span className="mt-2 text-[11px] text-[#8A6A3D] tabular-nums shrink-0">0{idx + 1}</span>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.75] text-[#4A4E54] max-w-[34ch]">
                    {summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#DDD7CB] flex items-center justify-between gap-4">
                    <span className="text-[12px] text-[#6A5A3A]">{warranty}</span>
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#14181C] hover:text-[#7A5C35] transition-colors duration-150 cursor-pointer bg-transparent border-0 p-0"
                    >
                      <span>{t.services.viewDetails}</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
