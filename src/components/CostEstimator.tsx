import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarCheck, MessageSquare } from 'lucide-react';
import { ESTIMATOR_SURFACES } from '../data/surfaces';
import {
  calculateEstimate,
  clampAreaSqFt,
  formatPKR,
} from '../utils/estimator';
import {
  buildEstimateWhatsAppMessage,
  buildWhatsAppHref,
} from '../utils/whatsapp';

interface CostEstimatorProps {
  selectedSurfaceId: string;
  selectedTierId: string;
  onSelectSurfaceId: (id: string) => void;
  onSelectTierId: (id: string) => void;
  onRequestMeasurementFromEstimate: (serviceName: string, notes: string) => void;
}

const AREA_PRESETS = [500, 1000, 2500, 5000];

export const CostEstimator: React.FC<CostEstimatorProps> = ({
  selectedSurfaceId,
  selectedTierId,
  onSelectSurfaceId,
  onSelectTierId,
  onRequestMeasurementFromEstimate,
}) => {
  const [areaSqFt, setAreaSqFt] = useState<number>(1000);
  const [areaInputText, setAreaInputText] = useState<string>('1000');

  const activeSurface = useMemo(
    () =>
      ESTIMATOR_SURFACES.find((s) => s.id === selectedSurfaceId) ??
      ESTIMATOR_SURFACES[0],
    [selectedSurfaceId]
  );

  const calculation = useMemo(
    () => calculateEstimate(activeSurface, areaSqFt, selectedTierId),
    [activeSurface, areaSqFt, selectedTierId]
  );

  const rateText = calculation.isOnDemand
    ? 'On Demand of Owner'
    : `PKR ${calculation.effectiveRatePerSqFt} / sq. ft.`;

  const estimatedTotalText =
    calculation.totalCost !== null
      ? formatPKR(calculation.totalCost)
      : 'On Demand (Confirmed After Site Visit)';

  const whatsappHref = buildWhatsAppHref(
    buildEstimateWhatsAppMessage({
      surfaceLabel: activeSurface.label,
      tierLabel: calculation.selectedTierLabel,
      netAreaSqFt: calculation.clampedArea,
      rateText,
      warrantyLabel: calculation.warrantyLabel,
      estimatedTotalText,
      executionDays: calculation.executionDays,
    })
  );

  const handleAreaInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setAreaInputText(raw);
    if (raw !== '') {
      const parsed = parseInt(raw, 10);
      setAreaSqFt(clampAreaSqFt(parsed));
    }
  };

  const handleAreaInputBlur = () => {
    const parsed = parseInt(areaInputText, 10);
    const nextArea = Number.isNaN(parsed) ? 100 : clampAreaSqFt(parsed);
    setAreaSqFt(nextArea);
    setAreaInputText(String(nextArea));
  };

  const handleAreaSelect = (val: number) => {
    setAreaSqFt(val);
    setAreaInputText(String(val));
  };

  const handleBookMeasurementClick = () => {
    const tierPart = calculation.selectedTierLabel
      ? ` (${calculation.selectedTierLabel})`
      : '';
    const noteSummary = `${calculation.clampedArea.toLocaleString('en-US')} sq. ft.${tierPart} · Rate: ${rateText} · Total: ${estimatedTotalText}`;
    onRequestMeasurementFromEstimate(activeSurface.label, noteSummary);
  };

  return (
    <section
      id="estimator"
      className="py-14 sm:py-18 lg:py-24 bg-[#EFECE5] border-y border-[#E2DDD3]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[68ch] pb-8 sm:pb-10 border-b border-[#D4CFC4]"
        >
          <p className="text-[12px] font-medium tracking-wide text-[#9E7830]">
            Instant Specification &amp; Budget Planner
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.3vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#121922] text-balance">
            Square-Footage &amp; PKR Project Cost Estimator
          </h2>
          <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#555960]">
            Select your exterior texture or interior system, set your square footage, and generate a transparent PKR project sheet to send directly to our WhatsApp desk.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Side: Interactive Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: 8-Card Symmetrical Service Selector */}
            <div>
              <label className="block text-[13px] font-medium text-[#121922] mb-3">
                01. Select Service or Surface System
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {ESTIMATOR_SURFACES.map((surface) => {
                  const isActive = surface.id === activeSurface.id;
                  const subLabel = surface.tiers
                    ? `PKR ${surface.tiers[0].ratePerSqFt}–${surface.tiers[1].ratePerSqFt} / sq. ft.`
                    : surface.ratePerSqFt !== null
                      ? `PKR ${surface.ratePerSqFt} / sq. ft.`
                      : 'On Demand';

                  return (
                    <button
                      key={surface.id}
                      type="button"
                      onClick={() => onSelectSurfaceId(surface.id)}
                      className={`px-3.5 py-3 text-left border rounded-none transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7830] ${
                        isActive
                          ? 'bg-[#121922] text-[#F8F6F1] border-[#121922]'
                          : 'bg-white text-[#121922] border-[#D4CFC4] hover:border-[#121922]'
                      }`}
                    >
                      <span className="block text-[13px] font-medium leading-snug">
                        {surface.shortLabel}
                      </span>
                      <span
                        className={`block mt-1 text-[11px] tabular-nums ${
                          isActive ? 'text-[#D4AF63]' : 'text-[#555960]'
                        }`}
                      >
                        {subLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Step: Warranty Tier Selection (for Rockwall 10-Yr vs 15-Yr) */}
            <AnimatePresence mode="wait">
              {activeSurface.tiers && activeSurface.tiers.length > 0 && (
                <motion.div
                  key={activeSurface.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-6 border-t border-[#D4CFC4]"
                >
                  <span className="block text-[13px] font-medium text-[#121922] mb-3">
                    02. Select {activeSurface.shortLabel} Warranty Grade
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeSurface.tiers.map((tier) => {
                      const isTierActive =
                        tier.id ===
                        (activeSurface.tiers?.find((t) => t.id === selectedTierId)?.id ??
                          activeSurface.tiers?.[0].id);

                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => onSelectTierId(tier.id)}
                          className={`p-4 text-left border rounded-none transition-colors duration-150 cursor-pointer ${
                            isTierActive
                              ? 'bg-[#121922] text-[#F8F6F1] border-[#121922]'
                              : 'bg-white text-[#121922] border-[#D4CFC4] hover:border-[#121922]'
                          }`}
                        >
                          <p className="text-[14px] font-semibold tabular-nums">
                            PKR {tier.ratePerSqFt} / sq. ft.
                          </p>
                          <p
                            className={`mt-1 text-[12px] ${
                              isTierActive ? 'text-[#D4AF63]' : 'text-[#555960]'
                            }`}
                          >
                            {tier.warrantyLabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Area Size Slider + Quick Presets + Numeric Input */}
            <div className="pt-6 border-t border-[#D4CFC4]">
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-4">
                <label
                  htmlFor="estimator-area-input"
                  className="text-[13px] font-medium text-[#121922]"
                >
                  {activeSurface.tiers ? '03.' : '02.'} Estimated Wall or Ceiling Area (Sq. Ft.)
                </label>
                <div className="flex items-center border border-[#121922] bg-white">
                  <input
                    id="estimator-area-input"
                    type="text"
                    inputMode="numeric"
                    value={areaInputText}
                    onChange={handleAreaInputChange}
                    onBlur={handleAreaInputBlur}
                    className="w-24 px-3 py-1.5 text-[15px] font-semibold text-[#121922] bg-transparent text-right tabular-nums focus:outline-none"
                  />
                  <span className="px-3 py-1.5 text-[12px] text-[#555960] border-l border-[#E2DDD3] bg-[#F8F6F1]">
                    sq. ft.
                  </span>
                </div>
              </div>

              <input
                type="range"
                aria-label="Area size in square feet"
                min={100}
                max={10000}
                step={50}
                value={calculation.clampedArea}
                onChange={(e) => handleAreaSelect(Number(e.target.value))}
                className="aurelia-slider w-full"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] text-[#555960]">Quick area presets:</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {AREA_PRESETS.map((preset) => {
                    const isPresetActive = calculation.clampedArea === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleAreaSelect(preset)}
                        className={`px-2.5 py-1 text-[11.5px] font-medium border rounded-none tabular-nums transition-colors cursor-pointer ${
                          isPresetActive
                            ? 'bg-[#121922] text-[#F8F6F1] border-[#121922]'
                            : 'bg-white text-[#555960] border-[#D4CFC4] hover:border-[#121922] hover:text-[#121922]'
                        }`}
                      >
                        {preset.toLocaleString('en-US')} sq. ft.
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: High-Contrast Obsidian Navy Specification Summary */}
          <div className="lg:col-span-5 bg-[#121922] text-[#F8F6F1] border border-[#222C3A] p-5 sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#25303F]">
              <h3 className="font-serif text-[25px] sm:text-[27px] font-medium text-[#F8F6F1]">
                Estimated Quote (PKR)
              </h3>
              <span className="text-[12px] font-medium text-[#D4AF63]">
                {activeSurface.label}
              </span>
            </div>

            <dl className="divide-y divide-[#25303F] text-[13px] sm:text-[14px]">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#A8B0BA]">Estimated Area</dt>
                <dd className="font-medium text-[#F8F6F1] tabular-nums whitespace-nowrap">
                  {calculation.clampedArea.toLocaleString('en-US')} sq. ft.
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#A8B0BA]">Rate Per Sq. Ft.</dt>
                <dd className="font-semibold text-[#D4AF63] tabular-nums text-right">
                  {rateText}
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#A8B0BA]">Warranty Coverage</dt>
                <dd className="font-medium text-[#F8F6F1] text-right">
                  {calculation.warrantyLabel}
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#A8B0BA]">Estimated Timeline</dt>
                <dd className="font-medium text-[#F8F6F1] tabular-nums whitespace-nowrap">
                  {calculation.executionDays} Working Days
                </dd>
              </div>
            </dl>

            <div className="mt-4 pt-5 border-t border-[#D4AF63]/40 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[12px] text-[#A8B0BA]">
                  {calculation.isOnDemand ? 'Pricing Policy' : 'Estimated Total'}
                </p>
                <p className="text-[11px] text-[#A8B0BA]">
                  Confirmed after on-site measurement
                </p>
              </div>
              <p className="font-serif text-[27px] sm:text-[31px] font-semibold text-[#F8F6F1] tabular-nums leading-tight">
                {calculation.totalCost !== null
                  ? formatPKR(calculation.totalCost)
                  : 'On Demand of Owner'}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-[#D4AF63] text-[#121922] text-[13px] font-semibold rounded-none hover:bg-[#E2C27B] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                Send Quote on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleBookMeasurementClick}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-[#F8F6F1]/40 text-[#F8F6F1] text-[13px] font-medium rounded-none hover:bg-white/10 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                Schedule Measurement
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
