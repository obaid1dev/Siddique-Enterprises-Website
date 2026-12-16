import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, MessageSquare } from 'lucide-react';
import { SurfaceItem } from '../data/surfaces';
import {
  buildServiceWhatsAppMessage,
  buildWhatsAppHref,
} from '../utils/whatsapp';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';

interface SpecDrawerProps {
  item: SurfaceItem | null;
  onClose: () => void;
  onEstimateMaterial: (item: SurfaceItem, tierId?: string) => void;
}

export const SpecDrawer: React.FC<SpecDrawerProps> = ({
  item,
  onClose,
  onEstimateMaterial,
}) => {
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedFinishIdx(0);
    setSelectedTierIdx(0);
    setImgError(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const activeFinish = item?.finishes[selectedFinishIdx] ?? item?.finishes[0];
  const activeTier =
    item?.tiers && item.tiers.length > 0
      ? item.tiers[selectedTierIdx] ?? item.tiers[0]
      : undefined;

  const rateText = activeTier
    ? `PKR ${activeTier.ratePerSqFt} / sq. ft.`
    : item?.priceDisplay ?? '';

  const warrantyText = activeTier
    ? activeTier.warrantyLabel
    : item?.specs.warranty ?? '';

  const whatsappHref = item
    ? buildWhatsAppHref(
        buildServiceWhatsAppMessage({
          serviceTitle: item.title,
          category: item.category,
          tierLabel: activeTier?.label,
          finishName: activeFinish?.name,
          finishCode: activeFinish?.code,
          rateRange: rateText,
          warranty: warrantyText,
        })
      )
    : '#';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-drawer-title"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-[#121922]/55 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[540px] bg-[#F8F6F1] border-l border-[#E2DDD3] h-full overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Drawer Header */}
              <div className="sticky top-0 z-20 bg-[#F8F6F1] border-b border-[#E2DDD3] px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
                <p className="text-[12px] font-medium text-[#555960] truncate">
                  Technical Specification Sheet <span aria-hidden="true">·</span> {item.category}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close specifications drawer"
                  className="p-2 border border-[#D4CFC4] bg-white text-[#121922] hover:bg-[#121922] hover:text-[#F8F6F1] transition-colors duration-150 rounded-none cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
                {/* Media Preview */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE5] border border-[#E2DDD3]">
                  {!imgError ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover rounded-none"
                    />
                  ) : (
                    <SurfaceSpecimenVisual
                      type={item.specimenType}
                      title={item.title}
                    />
                  )}
                </div>

                {/* Title & PKR Rate */}
                <div>
                  <h2
                    id="spec-drawer-title"
                    className="font-serif text-[28px] sm:text-[32px] font-medium leading-[1.12] text-[#121922]"
                  >
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#555960]">
                    {item.summary}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#E2DDD3] flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[13px] font-medium text-[#9E7830]">
                      {warrantyText}
                    </span>
                    <span className="text-[18px] sm:text-[20px] font-semibold text-[#121922] tabular-nums">
                      {rateText}
                    </span>
                  </div>
                </div>

                {/* Warranty Grade Selector (e.g. Rockwall 10-Yr vs 15-Yr) */}
                {item.tiers && item.tiers.length > 0 && (
                  <div>
                    <span className="block text-[13px] font-medium text-[#121922] mb-3">
                      Select Warranty Grade &amp; Rate
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {item.tiers.map((tier, idx) => {
                        const isSelected = idx === selectedTierIdx;
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => setSelectedTierIdx(idx)}
                            className={`p-3.5 text-left border rounded-none transition-colors duration-150 cursor-pointer ${
                              isSelected
                                ? 'bg-[#121922] text-[#F8F6F1] border-[#121922]'
                                : 'bg-white text-[#121922] border-[#E2DDD3] hover:border-[#121922]'
                            }`}
                          >
                            <p className="text-[13px] font-semibold tabular-nums">
                              PKR {tier.ratePerSqFt} / sq. ft.
                            </p>
                            <p
                              className={`mt-1 text-[11.5px] ${
                                isSelected ? 'text-[#D4AF63]' : 'text-[#555960]'
                              }`}
                            >
                              {tier.warrantyLabel}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Finish Options Selector */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[13px] font-medium text-[#121922]">
                      Select Shade / Finish
                    </span>
                    {activeFinish && (
                      <span className="text-[12px] text-[#555960] tabular-nums">
                        {activeFinish.name} ({activeFinish.code})
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    {item.finishes.map((finish, index) => {
                      const isSelected = index === selectedFinishIdx;
                      return (
                        <button
                          key={finish.code}
                          type="button"
                          onClick={() => setSelectedFinishIdx(index)}
                          className={`p-3 text-left border rounded-none transition-colors duration-150 cursor-pointer flex sm:block items-center gap-3 ${
                            isSelected
                              ? 'border-[#121922] bg-white ring-1 ring-[#121922]'
                              : 'border-[#E2DDD3] bg-white/60 hover:border-[#9E7830]'
                          }`}
                        >
                          <div
                            className="w-8 h-8 sm:w-full sm:h-6 border border-[#121922]/15 sm:mb-2 shrink-0"
                            style={{ backgroundColor: finish.swatchHex }}
                          />
                          <div>
                            <p className="text-[12px] font-medium text-[#121922] leading-tight">
                              {finish.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#555960] tabular-nums">
                              {finish.code}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Technical Specs Table */}
                <div>
                  <h3 className="font-serif text-[20px] font-medium text-[#121922] mb-3">
                    Technical Specifications
                  </h3>
                  <dl className="border-t border-[#E2DDD3] divide-y divide-[#E2DDD3] text-[13px]">
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#555960]">Thickness / Build</dt>
                      <dd className="text-[#121922] font-medium sm:text-right tabular-nums">
                        {item.specs.thickness}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#555960]">Weather &amp; Durability</dt>
                      <dd className="text-[#121922] font-medium sm:text-right tabular-nums">
                        {item.specs.weatherOrFireRating}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#555960]">Material Composition</dt>
                      <dd className="text-[#121922] font-medium sm:text-right tabular-nums">
                        {item.specs.coreMaterial}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#555960]">Execution Turnaround</dt>
                      <dd className="text-[#121922] font-medium sm:text-right tabular-nums">
                        {item.specs.turnaround}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#555960]">Guarantee Coverage</dt>
                      <dd className="text-[#121922] font-medium sm:text-right tabular-nums">
                        {warrantyText}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                      <dt className="text-[#555960]">Ideal Applications</dt>
                      <dd className="text-[#121922] font-medium sm:text-right">
                        {item.specs.application}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* Sticky Drawer Action Footer */}
            <div className="sticky bottom-0 bg-[#EFECE5] border-t border-[#D4CFC4] p-4 sm:p-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onEstimateMaterial(item, activeTier?.id)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#121922] text-[#F8F6F1] text-[13px] font-medium rounded-none hover:bg-[#9E7830] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Estimate Cost (PKR)
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1B4332] text-[#F8F6F1] text-[13px] font-medium rounded-none hover:bg-[#121922] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                Book on WhatsApp
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
