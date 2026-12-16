import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  SURFACE_CATALOG,
  SurfaceCategory,
  SurfaceItem,
} from '../data/surfaces';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';

interface MaterialCatalogProps {
  activeCategory: SurfaceCategory;
  onSelectCategory: (category: SurfaceCategory) => void;
  onInspectItem: (item: SurfaceItem) => void;
}

export const MaterialCatalog: React.FC<MaterialCatalogProps> = ({
  activeCategory,
  onSelectCategory,
  onInspectItem,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeCategory === 'All Services'
      ? SURFACE_CATALOG
      : SURFACE_CATALOG.filter((item) => item.category === activeCategory);

  const gridClass =
    filteredItems.length === 1
      ? 'grid grid-cols-1 border-t border-l border-[#E2DDD3]'
      : filteredItems.length === 3
        ? 'grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E2DDD3]'
        : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border-t border-l border-[#E2DDD3]';

  return (
    <section id="collections" className="py-14 sm:py-18 lg:py-24 bg-[#F8F6F1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8"
        >
          <div>
            <p className="text-[12px] font-medium tracking-wide text-[#9E7830]">
              Official Rate Card &amp; Specifications
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.3vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#121922] text-balance">
              Architectural Surfaces &amp; Finishing Services
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#555960] max-w-[64ch]">
              Complete exterior weatherproof stone textures, gypsum false ceilings, imported modular ceilings, WPC wall paneling, custom paint work, and Panaflex branding—quoted cleanly in PKR per square foot.
            </p>
          </div>
          <p className="text-[13px] text-[#555960] tabular-nums shrink-0">
            Showing {filteredItems.length} of {SURFACE_CATALOG.length} services
          </p>
        </motion.div>

        {/* Smooth Sliding Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 pb-7 sm:pb-9"
          role="tablist"
          aria-label="Filter service categories"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category)}
                className={`relative px-4 py-2 sm:py-2.5 text-[12px] sm:text-[13px] font-medium rounded-none border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7830] ${
                  isSelected
                    ? 'text-[#F8F6F1] border-[#121922]'
                    : 'bg-white text-[#555960] border-[#E2DDD3] hover:border-[#121922] hover:text-[#121922]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="catalogActiveTab"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-[#121922] z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Symmetrical Hairline Grid with Uniform Card Baselines */}
        <div className={gridClass}>
          {filteredItems.map((item, idx) => {
            const hasImage = !failedImages[item.id];
            const isSingleWide = filteredItems.length === 1;

            return (
              <motion.article
                key={`${activeCategory}-${item.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(idx * 0.035, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`border-r border-b border-[#E2DDD3] p-5 sm:p-6 bg-white group hover:bg-[#FCFBF8] transition-colors duration-200 ${
                  isSingleWide
                    ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center'
                    : 'flex flex-col justify-between'
                }`}
              >
                <div className={isSingleWide ? 'lg:col-span-5' : ''}>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE5] border border-[#E2DDD3]/70">
                    {hasImage ? (
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover rounded-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    ) : (
                      <SurfaceSpecimenVisual
                        type={item.specimenType}
                        title={item.title}
                      />
                    )}
                  </div>
                </div>

                <div
                  className={
                    isSingleWide
                      ? 'lg:col-span-7 flex flex-col justify-between h-full'
                      : 'flex flex-col flex-1 justify-between'
                  }
                >
                  <div className={isSingleWide ? '' : 'mt-5'}>
                    <p className="text-[11.5px] text-[#555960] leading-snug">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[22px] sm:text-[24px] font-medium leading-[1.16] text-[#121922]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#555960]">
                      {item.summary}
                    </p>
                  </div>

                  {/* Uniform Two-Row Card Footer: Price/Warranty above full-width aligned CTA */}
                  <div className="mt-6 pt-4 border-t border-[#E2DDD3] space-y-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[15.5px] sm:text-[16px] font-semibold text-[#121922] tabular-nums leading-snug">
                        {item.priceDisplay}
                      </span>
                      <span className="text-[11.5px] text-[#9E7830] font-medium leading-tight">
                        {item.rateCaption}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 text-[12.5px] font-medium text-[#121922] border border-[#121922] bg-transparent rounded-none hover:bg-[#121922] hover:text-[#F8F6F1] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7830]"
                    >
                      <span>Inspect Specs &amp; Book</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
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
