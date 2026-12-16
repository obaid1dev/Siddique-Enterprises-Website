import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEstimate,
  clampAreaSqFt,
  formatPKR,
  EstimatorSurfaceConfig,
} from './estimator';
import {
  BUSINESS_INFO,
  buildBookingWhatsAppMessage,
  buildEstimateWhatsAppMessage,
  buildQuickWhatsAppMessage,
  buildServiceWhatsAppMessage,
  buildWhatsAppHref,
} from './whatsapp';

const TRAVERTINE_SURFACE: EstimatorSurfaceConfig = {
  id: 'travertine',
  label: 'Travertine Texture',
  shortLabel: 'Travertine',
  ratePerSqFt: 150,
  warrantyLabel: '25 Years Warranty',
  sqFtPerDay: 450,
  basePrepDays: 2,
};

const ROCKWALL_SURFACE: EstimatorSurfaceConfig = {
  id: 'rockwall',
  label: 'Rockwall Texture',
  shortLabel: 'Rockwall',
  ratePerSqFt: 60,
  warrantyLabel: '10 Years Warranty',
  tiers: [
    {
      id: 'rockwall-10yr',
      label: 'Standard Coat · 10 Years Warranty',
      ratePerSqFt: 60,
      warrantyLabel: '10 Years Warranty',
    },
    {
      id: 'rockwall-15yr',
      label: 'Heavy-Build Coat · 15 Years Warranty',
      ratePerSqFt: 80,
      warrantyLabel: '15 Years Warranty',
    },
  ],
  sqFtPerDay: 550,
  basePrepDays: 2,
};

const RANG_PAINT_SURFACE: EstimatorSurfaceConfig = {
  id: 'rang-paint',
  label: 'Rang / Paint Work',
  shortLabel: 'Rang / Paint',
  ratePerSqFt: null,
  warrantyLabel: 'Custom Specification',
  sqFtPerDay: 850,
  basePrepDays: 2,
};

test('clampAreaSqFt enforces 100 to 10000 bounds', () => {
  assert.equal(clampAreaSqFt(25), 100);
  assert.equal(clampAreaSqFt(25000), 10000);
  assert.equal(clampAreaSqFt(Number.NaN), 100);
  assert.equal(clampAreaSqFt(1850), 1850);
});

test('calculateEstimate computes exact owner PKR totals for fixed and tiered surfaces', () => {
  const travertine = calculateEstimate(TRAVERTINE_SURFACE, 1000);
  assert.equal(travertine.clampedArea, 1000);
  assert.equal(travertine.effectiveRatePerSqFt, 150);
  assert.equal(travertine.isOnDemand, false);
  assert.equal(travertine.totalCost, 150000);
  assert.equal(travertine.warrantyLabel, '25 Years Warranty');
  assert.equal(travertine.executionDays, 5);

  const rockwall10 = calculateEstimate(ROCKWALL_SURFACE, 1000, 'rockwall-10yr');
  assert.equal(rockwall10.effectiveRatePerSqFt, 60);
  assert.equal(rockwall10.totalCost, 60000);
  assert.equal(rockwall10.warrantyLabel, '10 Years Warranty');

  const rockwall15 = calculateEstimate(ROCKWALL_SURFACE, 1000, 'rockwall-15yr');
  assert.equal(rockwall15.effectiveRatePerSqFt, 80);
  assert.equal(rockwall15.totalCost, 80000);
  assert.equal(rockwall15.warrantyLabel, '15 Years Warranty');
});

test('calculateEstimate handles On Demand of Owner surfaces cleanly', () => {
  const paint = calculateEstimate(RANG_PAINT_SURFACE, 1200);
  assert.equal(paint.isOnDemand, true);
  assert.equal(paint.effectiveRatePerSqFt, null);
  assert.equal(paint.totalCost, null);
  assert.equal(paint.clampedArea, 1200);
});

test('formatPKR formats Pakistani Rupee amounts cleanly', () => {
  assert.equal(formatPKR(60000), 'PKR 60,000');
  assert.equal(formatPKR(150000), 'PKR 150,000');
});

test('buildWhatsAppHref targets Siddiqui Enterprises WhatsApp number and omits free/paid wording', () => {
  const msg = buildBookingWhatsAppMessage({
    purpose: 'Site Measurement',
    name: 'Usman Tariq',
    city: 'Dina, Punjab',
    service: 'Rockwall Texture',
    notes: '2400 sq. ft. front elevation',
  });
  const href = buildWhatsAppHref(msg);
  assert.ok(href.startsWith(`https://wa.me/${BUSINESS_INFO.primaryWhatsAppDigits}?text=`));
  const decoded = decodeURIComponent(href.split('?text=')[1]);
  assert.ok(decoded.includes('Site Measurement'));
  assert.ok(decoded.includes('Usman Tariq'));
  assert.ok(decoded.includes('Dina, Punjab'));
  assert.ok(decoded.includes('Rockwall Texture'));
  assert.ok(decoded.includes('2400 sq. ft. front elevation'));
  assert.equal(decoded.toLowerCase().includes('free'), false);
  assert.equal(decoded.toLowerCase().includes('paid'), false);
});

test('service, estimate, and quick WhatsApp messages include expected PKR rates & warranties', () => {
  const estMsg = buildEstimateWhatsAppMessage({
    surfaceLabel: 'Travertine Texture',
    netAreaSqFt: 1000,
    rateText: 'PKR 150 / sq. ft.',
    warrantyLabel: '25 Years Warranty',
    estimatedTotalText: 'PKR 150,000',
    executionDays: 5,
  });
  assert.ok(estMsg.includes('PKR 150,000'));
  assert.ok(estMsg.includes('25 Years Warranty'));
  assert.ok(estMsg.includes('1,000 sq. ft.'));

  const svcMsg = buildServiceWhatsAppMessage({
    serviceTitle: 'Rockwall Texture',
    category: 'Exterior Textures',
    tierLabel: 'Heavy-Build Coat · 15 Years Warranty',
    finishName: 'Rawalpindi Sandstone Mix',
    finishCode: 'RW-SS01',
    rateRange: 'PKR 80 / sq. ft.',
    warranty: '15 Years Warranty',
  });
  assert.ok(svcMsg.includes('Rawalpindi Sandstone Mix (RW-SS01)'));
  assert.ok(svcMsg.includes('PKR 80 / sq. ft.'));
  assert.ok(svcMsg.includes('15 Years Warranty'));

  const quickMsg = buildQuickWhatsAppMessage('meeting');
  assert.ok(quickMsg.includes('schedule a meeting'));
});
