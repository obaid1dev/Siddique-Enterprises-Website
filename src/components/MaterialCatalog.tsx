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
    <section id="services" className="py-16 sm:py-24 lg:py-28 bg-[#F7F5F1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[720px]"
        >
          <p className="text-[13px] font-medium tracking-[0.06em] text-[#8A6A3D] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
            {t.services.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#14181C]">
            {t.services.title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.75] text-[#4A4E54] max-w-[620px]">
            {t.services.body}
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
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
                    : 'bg-transparent text-[#4A4E54] border-[#D6D0C6] hover:border-[#14181C] hover:text-[#14181C]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-12">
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
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onInspectItem(item)}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAE6DF] border border-[#E3DDD3] cursor-pointer text-left"
                  aria-label={`${t.services.viewDetails}: ${title}`}
                >
                  {hasImg ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      loading="lazy"
                      onError={() => setFailed((p) => ({ ...p, [item.id]: true }))}
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    />
                  ) : (
                    <SurfaceSpecimenVisual type={item.specimenType} title={title} />
                  )}
                </button>

                <div className="mt-4 flex flex-col flex-1">
                  <p className="text-[12px] text-[#6A6E74] tracking-[0.02em]">{catText}</p>
                  <h3 className="mt-2 font-serif text-[24px] leading-[1.2] text-[#14181C] font-medium">
                    {title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#4A4E54]">
                    {summary}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#E3DDD3] flex items-center justify-between gap-4">
                    <span className="text-[12px] text-[#6A5A3A] font-medium">{warranty}</span>
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#14181C] hover:text-[#6A5A3A] transition-colors duration-150 cursor-pointer bg-transparent border-0 p-0"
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
