const form = document.querySelector("#preferences");
const results = document.querySelector("#results");
const money = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "KZT",
  currencyDisplay: "code",
  maximumFractionDigits: 0,
});

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  results.replaceChildren();
  const inputs = new FormData(form);
  const budget = Number(inputs.get("budget"));
  if (!Number.isSafeInteger(budget) || budget <= 0) {
    addText(results, "p", "Enter a positive whole-number budget in KZT.");
    return;
  }
  const { matching, hasMissingPrices } = findOutfits({
    style: inputs.get("style"),
    occasion: inputs.get("occasion"),
    budget,
  });
  if (!matching.length) {
    addText(results, "p", "No outfits match your selections and budget.");
  }
  if (hasMissingPrices) {
    addText(results, "p", "Outfits with missing prices are excluded.");
  }
  for (const outfit of matching) {
    const card = document.createElement("article");
    addText(card, "h2", outfit.name);
    const list = document.createElement("ul");
    for (const item of outfit.items) {
      addText(list, "li", `${item.name}: ${money.format(item.price)}`);
    }
    card.append(list);
    addText(card, "strong", `Subtotal: ${money.format(outfit.subtotal)}`);
    results.append(card);
  }
});
