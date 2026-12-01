'use strict';

function finiteNonNegative(value, label, fallback = 0) {
  const number = value === undefined || value === null || value === '' ? fallback : Number(value);
  if (!Number.isFinite(number) || number < 0) throw new RangeError(`${label} must be a non-negative number`);
  return number;
}

function calculateTotalCost({ months, taxRate = 0, items } = {}) {
  const period = Number(months);
  if (!Number.isInteger(period) || period < 1 || period > 120) {
    throw new RangeError('Months must be an integer from 1 to 120');
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw new RangeError('Add at least one tool to calculate a total');
  }
  const tax = finiteNonNegative(taxRate, 'Tax rate');
  if (tax > 100) throw new RangeError('Tax rate cannot exceed 100 percent');

  let subscription = 0;
  let usage = 0;
  let setup = 0;
  let seatsAcrossMonths = 0;

  for (const [index, item] of items.entries()) {
    if (!item || typeof item !== 'object') throw new TypeError(`Tool ${index + 1} must be an object`);
    const seats = finiteNonNegative(item.seats, `Tool ${index + 1} seats`);
    if (!Number.isInteger(seats) || seats < 1) throw new RangeError('Seats must be a positive whole number');
    const monthlyPrice = finiteNonNegative(item.monthlyPrice, `Tool ${index + 1} monthly price`);
    const annualPrice = finiteNonNegative(item.annualPrice, `Tool ${index + 1} annual price`);
    const monthlyUsage = finiteNonNegative(item.usageMonthly, `Tool ${index + 1} monthly usage`);
    const setupFee = finiteNonNegative(item.setupFee, `Tool ${index + 1} setup fee`);

    if (item.billingCycle === 'monthly') subscription += monthlyPrice * period;
    else if (item.billingCycle === 'annual') subscription += annualPrice * Math.ceil(period / 12);
    else throw new RangeError('Billing cycle must be monthly or annual');

    usage += monthlyUsage * period;
    setup += setupFee;
    seatsAcrossMonths += seats * period;
  }

  const recurring = roundMoney(subscription + usage);
  const setupTotal = roundMoney(setup);
  const taxableSubtotal = recurring + setupTotal;
  const taxTotal = roundMoney(taxableSubtotal * tax / 100);
  const total = roundMoney(taxableSubtotal + taxTotal);

  return Object.freeze({
    months: period,
    subscription: roundMoney(subscription),
    usage: roundMoney(usage),
    recurring,
    setup: setupTotal,
    tax: taxTotal,
    total,
    perSeatPerMonth: seatsAcrossMonths ? roundMoney(total / seatsAcrossMonths, 4) : 0
  });
}

function roundMoney(value, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { calculateTotalCost };
if (typeof window !== 'undefined') window.BENITEZHCostEngine = { calculateTotalCost };
