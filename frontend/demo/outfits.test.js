const test = require("node:test");
const assert = require("node:assert/strict");
const { findOutfits } = require("./outfits.js");
const request = { style: "casual", occasion: "everyday", budget: 25000 };

test("itemized prices sum to the 20,000 KZT subtotal", () => {
  const { matching } = findOutfits(request);
  assert.equal(matching.length, 1);
  assert.deepEqual(matching[0].items.map(({ price }) => price), [5000, 9000, 6000]);
  assert.equal(matching[0].subtotal, 20000);
});

test("a hard cap rejects over-budget outfits and allows an exact match", () => {
  assert.equal(findOutfits({ ...request, budget: 15000 }).matching.length, 0);
  assert.equal(findOutfits({ ...request, budget: 20000 }).matching.length, 1);
});

test("no match for an occasion outside the sample catalog", () => {
  assert.deepEqual(findOutfits({ ...request, occasion: "formal" }).matching, []);
});

test("missing prices exclude the outfit from a hard-cap request", () => {
  const fixture = [{ ...request, items: [{ name: "Unknown price", price: null }] }];
  assert.deepEqual(findOutfits(request, fixture), { matching: [], hasMissingPrices: true });
});

test("invalid budgets are rejected", () => {
  for (const budget of [0, -1, 1.5, NaN, Infinity]) {
    assert.throws(() => findOutfits({ ...request, budget }), RangeError);
  }
});
