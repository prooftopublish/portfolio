// Fictional quote calculator demonstration; no client or production code.
import test from 'node:test';
import assert from 'node:assert/strict';

const nonnegative = value => Number.isSafeInteger(value) && value >= 0;

export function quote({ quantity, tiers, fixedFeeCents = 0 } = {}) {
  if (!Number.isSafeInteger(quantity) || quantity < 1 ||
      !nonnegative(fixedFeeCents) || !Array.isArray(tiers) || !tiers.length) {
    throw new RangeError('Invalid quote inputs');
  }
  if (tiers.some(tier => !tier ||
      !Number.isSafeInteger(tier.minQuantity) || tier.minQuantity < 1 ||
      !nonnegative(tier.unitCents))) {
    throw new RangeError('Invalid pricing tier');
  }
  const sorted = [...tiers].sort((a, b) => a.minQuantity - b.minQuantity);
  if (sorted[0].minQuantity !== 1 ||
      sorted.some((tier, index) => index > 0 &&
        sorted[index - 1].minQuantity === tier.minQuantity)) {
    throw new RangeError('Pricing tiers must begin at one and be unique');
  }
  const tier = sorted.filter(t => t.minQuantity <= quantity).at(-1);
  const subtotalCents = quantity * tier.unitCents;
  const totalCents = subtotalCents + fixedFeeCents;
  if (!Number.isSafeInteger(subtotalCents) || !Number.isSafeInteger(totalCents)) {
    throw new RangeError('Quote exceeds safe integer range');
  }
  return { quantity, unitCents: tier.unitCents, subtotalCents, fixedFeeCents, totalCents };
}

const tiers = [{ minQuantity: 1, unitCents: 1200 }, { minQuantity: 10, unitCents: 1000 }];
test('base tier', () => assert.equal(quote({ quantity: 9, tiers }).totalCents, 10800));
test('exact tier boundary', () => assert.equal(quote({ quantity: 10, tiers }).totalCents, 10000));
test('fixed fee', () => assert.deepEqual(quote({ quantity: 10, tiers, fixedFeeCents: 500 }),
  { quantity: 10, unitCents: 1000, subtotalCents: 10000, fixedFeeCents: 500, totalCents: 10500 }));
test('unsorted tiers without mutation', () => {
  const reversed = [...tiers].reverse();
  assert.equal(quote({ quantity: 10, tiers: reversed }).unitCents, 1000);
  assert.equal(reversed[0].minQuantity, 10);
});
test('invalid quantities', () => {
  for (const quantity of [0, -1, 1.5, NaN, '10']) assert.throws(() => quote({ quantity, tiers }), RangeError);
});
test('invalid fixed fees', () => {
  for (const fixedFeeCents of [-1, 1.5, Infinity]) assert.throws(() => quote({ quantity: 1, tiers, fixedFeeCents }), RangeError);
});
test('missing base tier', () => assert.throws(() => quote({ quantity: 10, tiers: [tiers[1]] }), RangeError));
test('duplicate tiers', () => assert.throws(() => quote({ quantity: 1, tiers: [tiers[0], tiers[0]] }), RangeError));
test('malformed tiers', () => {
  for (const invalid of [null, { minQuantity: 0, unitCents: 100 }, { minQuantity: 1, unitCents: -1 }])
    assert.throws(() => quote({ quantity: 1, tiers: [invalid] }), RangeError);
});
test('unsafe total', () => assert.throws(() => quote({ quantity: Number.MAX_SAFE_INTEGER, tiers }), RangeError));
