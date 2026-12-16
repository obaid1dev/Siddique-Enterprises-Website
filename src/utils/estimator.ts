export interface EstimatorTierOption {
  id: string;
  label: string;
  ratePerSqFt: number;
  warrantyLabel: string;
}

export interface EstimatorSurfaceConfig {
  id: string;
  label: string;
  shortLabel: string;
  ratePerSqFt: number | null;
  warrantyLabel: string;
  tiers?: EstimatorTierOption[];
  sqFtPerDay: number;
  basePrepDays: number;
}

export interface EstimateCalculation {
  clampedArea: number;
  effectiveRatePerSqFt: number | null;
  warrantyLabel: string;
  selectedTierLabel?: string;
  isOnDemand: boolean;
  totalCost: number | null;
  executionDays: number;
}

export function clampAreaSqFt(areaSqFt: number): number {
  if (!Number.isFinite(areaSqFt)) return 100;
  return Math.max(100, Math.min(10000, Math.round(areaSqFt)));
}

export function calculateEstimate(
  surface: EstimatorSurfaceConfig,
  rawAreaSqFt: number,
  selectedTierId?: string
): EstimateCalculation {
  const clampedArea = clampAreaSqFt(rawAreaSqFt);
  const matchedTier =
    surface.tiers && surface.tiers.length > 0
      ? surface.tiers.find((tier) => tier.id === selectedTierId) ?? surface.tiers[0]
      : undefined;

  const effectiveRatePerSqFt = matchedTier
    ? matchedTier.ratePerSqFt
    : surface.ratePerSqFt;
  const warrantyLabel = matchedTier
    ? matchedTier.warrantyLabel
    : surface.warrantyLabel;
  const isOnDemand = effectiveRatePerSqFt === null;
  const totalCost =
    effectiveRatePerSqFt !== null ? clampedArea * effectiveRatePerSqFt : null;

  const executionDays =
    surface.basePrepDays + Math.ceil(clampedArea / surface.sqFtPerDay);

  return {
    clampedArea,
    effectiveRatePerSqFt,
    warrantyLabel,
    selectedTierLabel: matchedTier?.label,
    isOnDemand,
    totalCost,
    executionDays,
  };
}

export function formatPKR(amount: number): string {
  const rounded = Math.round(amount);
  return `PKR ${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(rounded)}`;
}
