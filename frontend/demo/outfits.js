const outfits = [
  {
    name: "Everyday casual",
    style: "casual",
    occasion: "everyday",
    items: [
      { name: "Cotton T-shirt", price: 5000 },
      { name: "Straight-leg jeans", price: 9000 },
      { name: "Canvas shoes", price: 6000 },
    ],
  },
  {
    name: "Minimal office",
    style: "minimal",
    occasion: "office",
    items: [
      { name: "White shirt", price: 7500 },
      { name: "Black trousers", price: 12500 },
      { name: "Loafers", price: 11000 },
    ],
  },
];

function findOutfits({ style, occasion, budget }, catalog = outfits) {
  if (!Number.isSafeInteger(budget) || budget <= 0) {
    throw new RangeError("Enter a positive whole-number budget in KZT.");
  }
  const matching = [];
  let hasMissingPrices = false;
  for (const outfit of catalog) {
    if (outfit.style !== style || outfit.occasion !== occasion) continue;
    const unknown = outfit.items.some(
      ({ price }) => !Number.isSafeInteger(price) || price < 0,
    );
    if (unknown) {
      hasMissingPrices = true;
      continue;
    }
    const subtotal = outfit.items.reduce((total, item) => total + item.price, 0);
    if (subtotal <= budget) matching.push({ ...outfit, subtotal });
  }
  return { matching, hasMissingPrices };
}

if (typeof module !== "undefined") module.exports = { findOutfits };
