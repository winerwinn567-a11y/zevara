const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateTotalCost } = require('../cost-calculator/cost-engine.js');

test('calculates monthly subscription, usage and one-time setup over a year', () => {
  const result = calculateTotalCost({
    months: 12,
    taxRate: 0,
    items: [{ name: 'CRM', billingCycle: 'monthly', monthlyPrice: 20, annualPrice: 0, usageMonthly: 5, setupFee: 100, seats: 5 }]
  });
  assert.equal(result.recurring, 300);
  assert.equal(result.setup, 100);
  assert.equal(result.tax, 0);
  assert.equal(result.total, 400);
  assert.equal(result.perSeatPerMonth, 400 / 60);
});

test('counts annual invoices for periods longer than one year', () => {
  const result = calculateTotalCost({
    months: 13,
    items: [{ name: 'Analytics', billingCycle: 'annual', monthlyPrice: 0, annualPrice: 120, usageMonthly: 0, setupFee: 0, seats: 2 }]
  });
  assert.equal(result.recurring, 240);
  assert.equal(result.total, 240);
});

test('supports several tools and applies tax to recurring plus setup costs', () => {
  const result = calculateTotalCost({
    months: 6,
    taxRate: 10,
    items: [
      { name: 'A', billingCycle: 'monthly', monthlyPrice: 10, annualPrice: 0, usageMonthly: 2, setupFee: 20, seats: 1 },
      { name: 'B', billingCycle: 'monthly', monthlyPrice: 15, annualPrice: 0, usageMonthly: 0, setupFee: 0, seats: 3 }
    ]
  });
  assert.equal(result.recurring, 162);
  assert.equal(result.setup, 20);
  assert.equal(result.tax, 18.2);
  assert.equal(result.total, 200.2);
});

test('rejects negative costs, invalid periods and empty tool lists', () => {
  assert.throws(() => calculateTotalCost({ months: 0, items: [] }), /months/i);
  assert.throws(() => calculateTotalCost({ months: 12, items: [] }), /at least one/i);
  assert.throws(() => calculateTotalCost({ months: 12, items: [{ billingCycle: 'monthly', monthlyPrice: -1, seats: 1 }] }), /non-negative/i);
});

test('rejects unknown billing cycles and zero seats', () => {
  assert.throws(() => calculateTotalCost({ months: 12, items: [{ billingCycle: 'weekly', seats: 1 }] }), /billing cycle/i);
  assert.throws(() => calculateTotalCost({ months: 12, items: [{ billingCycle: 'monthly', monthlyPrice: 10, seats: 0 }] }), /seats/i);
});
