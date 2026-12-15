const groups = {
  upper: { label: "Upper Body", items: ["Cream blazer", "White T-shirt", "Black jacket", "Oxford shirt"] },
  lower: { label: "Lower Body", items: ["Cream trousers", "Straight jeans", "Tailored pants"] },
  shoes: { label: "Shoes", items: ["White sneakers", "Black boots"] },
  accessories: { label: "Accessories", items: ["Canvas tote", "Silver belt"] },
};

const outfits = {
  Everyday: [
    ["Cream tailored set", ["Cream blazer", "Cream trousers", "White sneakers", "Canvas tote"], "Blazer · trousers · sneakers"],
    ["Denim and layers", ["White T-shirt", "Straight jeans", "Black jacket"]],
    ["Easy monochrome", ["Oxford shirt", "Tailored pants", "Black boots"]],
  ],
  Weekend: [
    ["Weekend denim", ["White T-shirt", "Straight jeans", "White sneakers", "Canvas tote"]],
    ["City layers", ["Black jacket", "Cream trousers", "Black boots"]],
  ],
  Work: [
    ["Polished office look", ["Oxford shirt", "Tailored pants", "Black boots", "Silver belt"]],
    ["Cream and charcoal", ["Cream blazer", "Tailored pants", "Black boots"]],
    ["Friday uniform", ["Oxford shirt", "Straight jeans", "White sneakers"]],
    ["Clean contrast", ["White T-shirt", "Black jacket", "Cream trousers"]],
  ],
  Archive: [
    ["Soft neutrals", ["Cream blazer", "White T-shirt", "Cream trousers"]],
    ["Minimal layers", ["Black jacket", "Tailored pants", "Black boots"]],
    ["Weekend basics", ["White T-shirt", "Straight jeans", "Canvas tote"]],
  ],
};

const closetOutfits = Object.values(outfits).flat();
const feedOutfits = [
  ["Astana Winter Ready", ["Dark jacket", "Camel coat", "Knit layer", "Denim jacket", "Light hat"]],
  ["Everyday Indigo Edit", ["Cool-toned T-shirt", "Indigo denim", "Neutral outer layer", "Sneakers", "Belt", "Everyday tote"]],
  ["Tech Minimalist", ["Textured sweater", "Neutral trousers", "Long coat", "Minimal shoes"]],
];
const allOutfits = [...closetOutfits, ...feedOutfits];
const storageKey = "antheia-closet-v1";
const dialog = document.querySelector("#closet-dialog");
const title = document.querySelector("#dialog-title");
const body = document.querySelector("#dialog-body");
let filter = "Everyday";
let additions = [];
let saved = new Set(closetOutfits.map(([name]) => name));
let storageAvailable = true;

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || "null");
  if (Array.isArray(stored?.additions)) {
    additions = stored.additions.filter(item => typeof item?.name === "string" && Object.hasOwn(groups, item.group));
  }
  if (Array.isArray(stored?.saved)) {
    saved = new Set(stored.saved.filter(name => allOutfits.some(outfit => outfit[0] === name)));
  }
} catch {
  storageAvailable = false;
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ additions, saved: [...saved] }));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}

function element(tag, text, className) {
  const result = document.createElement(tag);
  if (text !== undefined) result.textContent = text;
  if (className) result.className = className;
  return result;
}

function action(label, callback, secondary = false) {
  const button = element("button", label, secondary ? "dialog-button secondary" : "dialog-button");
  button.type = "button";
  button.addEventListener("click", callback);
  return button;
}

function details(items) {
  const list = element("ul", undefined, "detail-list");
  for (const item of items) list.append(element("li", item));
  return list;
}

function openDialog(heading, ...content) {
  const wasOpen = dialog.open;
  title.textContent = heading;
  body.replaceChildren(...content);
  if (!wasOpen) dialog.showModal();
  (body.querySelector("input, button, a") ?? dialog.querySelector(".close")).focus();
}

function updateCounts() {
  document.querySelector("#saved-count").textContent = saved.size;
  for (const button of document.querySelectorAll("[data-favorite]")) {
    const name = button.dataset.favorite;
    const isSaved = saved.has(name);
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute("aria-label", isSaved ? `Remove ${name} from saved outfits` : `Save ${name}`);
  }
  const uploadLabel = document.querySelector("#uploaded");
  if (!uploadLabel) return;
  const uploaded = 7 + additions.length;
  const remaining = Math.max(0, 20 - uploaded);
  uploadLabel.textContent = `${uploaded} / 20 items uploaded`;
  document.querySelector("#progress-copy").textContent = remaining
    ? `Add at least ${remaining} more ${remaining === 1 ? "item" : "items"} and your AI stylist will create stronger outfits.`
    : "Your wardrobe has reached its 20-item target.";
  for (const [key, group] of Object.entries(groups)) {
    document.querySelector(`[data-count="${key}"]`).textContent = `${group.items.length + additions.filter(item => item.group === key).length} items`;
  }
  for (const [id, group, seed] of [["tops", "upper", 3], ["bottoms", "lower", 2]]) {
    const progress = document.getElementById(id);
    const count = seed + additions.filter(item => item.group === group).length;
    progress.value = Math.min(progress.max, count);
    document.getElementById(`${id}-count`).textContent = `${count} / ${progress.max}`;
  }
}

function showFilter(nextFilter) {
  filter = nextFilter;
  const [name, items, summary] = outfits[filter][0];
  document.querySelector("#look-name").textContent = name;
  document.querySelector("#look-summary").textContent = summary ?? items.slice(0, 3).join(" · ");
  document.querySelector("#look-count").textContent = `${items.length} items`;
  document.querySelector(".filters").classList.add("was-used");
  for (const button of document.querySelectorAll("[data-filter]")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  document.querySelector("#outfit-status").textContent = `${filter}, ${outfits[filter].length} outfits. Showing ${name}.`;
}

function showOutfit(list, index = 0) {
  const [name, items] = list[index];
  const actions = element("div", undefined, "dialog-actions");
  const saveAction = action(saved.has(name) ? "Remove from saved" : "Save outfit", () => {
    toggleSaved(name);
    saveAction.textContent = saved.has(name) ? "Remove from saved" : "Save outfit";
  });
  actions.append(saveAction);
  if (list.length > 1) actions.append(action("Next outfit", () => showOutfit(list, (index + 1) % list.length), true));
  const content = [details(items), actions];
  if (feedOutfits.some(outfit => outfit[0] === name)) {
    content.unshift(element("p", "Example pieces for this prototype outfit.", "muted"));
  }
  openDialog(name, ...content);
}

function toggleSaved(name) {
  if (saved.has(name)) saved.delete(name);
  else saved.add(name);
  persist();
  updateCounts();
}

function showSaved() {
  const entries = allOutfits.filter(([name]) => saved.has(name));
  const content = element("div", undefined, "dialog-actions");
  entries.forEach(([name], index) => content.append(action(name, () => showOutfit(entries, index), true)));
  openDialog("Saved outfits", entries.length ? content : element("p", "No saved outfits yet."));
}

function addItem(defaultGroup = "upper") {
  const form = element("form", undefined, "dialog-form");
  const nameLabel = element("label", "Item name");
  const nameInput = element("input");
  nameInput.required = true;
  nameInput.maxLength = 64;
  nameInput.placeholder = "e.g. Cotton blazer";
  nameLabel.append(nameInput);
  const groupLabel = element("label", "Category");
  const select = element("select");
  for (const [key, group] of Object.entries(groups)) {
    const option = element("option", group.label);
    option.value = key;
    select.append(option);
  }
  select.value = defaultGroup;
  groupLabel.append(select);
  const submit = element("button", "Add to closet", "dialog-button");
  submit.type = "submit";
  form.append(nameLabel, groupLabel, submit);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.setCustomValidity("Enter an item name.");
      nameInput.reportValidity();
      return;
    }
    additions.push({ name, group: select.value });
    persist();
    updateCounts();
    dialog.close();
    document.querySelector("#wardrobe-status").textContent = storageAvailable
      ? `${name} added to ${groups[select.value].label}.`
      : `${name} added for this session. Browser storage is unavailable.`;
  });
  nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
  openDialog("Add item", element("p", "Add an item by name. It will be saved in this browser."), form);
}

function showCategory(key) {
  const group = groups[key];
  const names = [...group.items, ...additions.filter(item => item.group === key).map(item => item.name)];
  openDialog(group.label, details(names), action("Add an item", () => addItem(key)));
}

for (const control of document.querySelectorAll("button[data-action], button[data-filter], button[data-category], button[data-favorite], button[data-look]")) {
  control.addEventListener("click", () => {
    switch (control.dataset.action) {
      case "add": addItem(); break;
      case "outfit": showOutfit(outfits[filter]); break;
      case "saved": showSaved(); break;
      case "shop": openDialog("My Shop", element("p", "Store listings are not connected in this demo.")); break;
      default:
        if (control.dataset.filter) showFilter(control.dataset.filter);
        if (control.dataset.category) showCategory(control.dataset.category);
        if (control.dataset.favorite) toggleSaved(control.dataset.favorite);
        if (control.dataset.look) {
          const position = feedOutfits.findIndex(([name]) => name === control.dataset.look);
          if (position !== -1) showOutfit(feedOutfits, position);
        }
    }
  });
}

updateCounts();
