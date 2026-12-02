import { test } from 'node:test';
import assert from 'node:assert/strict';
import { split } from '../js/calc.js';

const near = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);
const amounts = (r) => r.shares.map((s) => s.amount);

test('$2,000 by income of $60,000 and $40,000 is $1,200 and $800', () => {
  // Weights 0.6 and 0.4 of 200,000 cents: 120,000 and 80,000 cents.
  const r = split({ rent: 2000, utilities: 0, method: 'income', people: [
    { name: 'Priya', income: 60000 }, { name: 'Owen', income: 40000 },
  ] });
  assert.deepEqual(amounts(r), [1200, 800]);
});

test('$1,000 split three ways equally is $333.34 + $333.33 + $333.33', () => {
  // 100,000 cents / 3 = 33,333.33 each. The spare cent goes to the first share.
  const r = split({ rent: 1000, method: 'equal', people: [{ name: 'A' }, { name: 'B' }, { name: 'C' }] });
  assert.deepEqual(amounts(r), [333.34, 333.33, 333.33]);
  assert.equal(r.sum, 1000);
});

test('common area 20% is split equally, the rest by room size: $580 and $420', () => {
  // Bill 1,000. Common 200 gives 100 each. Remaining 800 by room (150 : 100): 480 and 320.
  const r = split({ rent: 800, utilities: 200, method: 'room', commonPct: 20, people: [
    { name: 'A', sqft: 150 }, { name: 'B', sqft: 100 },
  ] });
  assert.deepEqual(amounts(r), [580, 420]);
});

test('private bath bonus of 10% raises that room weight: $523.81 and $476.19', () => {
  // Weights 110 and 100 out of 210. 1,000 x 110 / 210 = 523.8095, and 476.1905 for the other.
  const r = split({ rent: 1000, method: 'room', people: [
    { name: 'A', sqft: 100, bathBonus: 10 }, { name: 'B', sqft: 100 },
  ] });
  assert.deepEqual(amounts(r), [523.81, 476.19]);
});

test('blend 50 averages income (60%) and room (50%) shares: $1,100 and $900', () => {
  // Blend weight 0.5 x 0.6 + 0.5 x 0.5 = 0.55 and 0.45 of 2,000.
  const r = split({ rent: 2000, method: 'blend', blend: 50, people: [
    { name: 'A', income: 60000, sqft: 100 }, { name: 'B', income: 40000, sqft: 100 },
  ] });
  assert.deepEqual(amounts(r), [1100, 900]);
});

test('shares always add up to the bill to the cent', () => {
  const r = split({ rent: 1234.56, utilities: 0.01, method: 'income', people: [
    { name: 'A', income: 51000 }, { name: 'B', income: 37123 }, { name: 'C', income: 19999 },
  ] });
  assert.equal(r.sum, 1234.57);
  assert.equal(r.shares.reduce((t, s) => t + s.amount, 0).toFixed(2), '1234.57');
});

test('zero bill, no one, or no income data give no NaN', () => {
  assert.equal(split({ rent: 0, method: 'equal', people: [{ name: 'A' }] }).sum, 0);
  assert.deepEqual(split({ rent: 1000, people: [] }).shares, []);
  // Incomes of zero fall back to an equal split.
  assert.deepEqual(amounts(split({ rent: 1000, method: 'income', people: [{ income: 0 }, { income: 0 }] })), [500, 500]);
});
