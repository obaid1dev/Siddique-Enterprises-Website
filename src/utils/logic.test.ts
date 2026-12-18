import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_INFO,
  buildBookingWhatsAppMessage,
  buildServiceWhatsAppMessage,
  buildQuickWhatsAppMessage,
  buildWhatsAppHref,
} from './whatsapp';

test('buildWhatsAppHref targets primary WhatsApp number', () => {
  const href = buildWhatsAppHref('hello');
  assert.ok(href.startsWith(`https://wa.me/${BUSINESS_INFO.primaryWhatsAppDigits}?text=`));
  assert.ok(href.includes('hello'));
});

test('buildBookingWhatsAppMessage includes name, city, service (en)', () => {
  const msg = buildBookingWhatsAppMessage({
    name: 'Usman Tariq',
    city: 'Dina, Punjab',
    service: 'Rockwall texture',
    notes: 'Front elevation 10 marla',
    lang: 'en',
  });
  assert.ok(msg.includes('Usman Tariq'));
  assert.ok(msg.includes('Dina, Punjab'));
  assert.ok(msg.includes('Rockwall texture'));
  assert.ok(msg.includes('Front elevation 10 marla'));
  assert.ok(msg.toLowerCase().includes('site visit'));
});

test('buildBookingWhatsAppMessage works in Urdu', () => {
  const msg = buildBookingWhatsAppMessage({
    name: 'عثمان',
    city: 'دینہ',
    service: 'راک وال',
    lang: 'ur',
  });
  assert.ok(msg.includes('عثمان'));
  assert.ok(msg.includes('دینہ'));
  assert.ok(msg.includes('سائٹ وزٹ'));
});

test('buildServiceWhatsAppMessage includes service and finish', () => {
  const msg = buildServiceWhatsAppMessage({
    serviceTitle: 'Travertine stone texture',
    finishName: 'Classic cream travertine',
    lang: 'en',
  });
  assert.ok(msg.includes('Travertine stone texture'));
  assert.ok(msg.includes('Classic cream travertine'));
});

test('buildQuickWhatsAppMessage meeting', () => {
  const msg = buildQuickWhatsAppMessage('meeting');
  assert.ok(msg.toLowerCase().includes('meeting'));
  assert.ok(msg.includes(BUSINESS_INFO.shortName));
});
