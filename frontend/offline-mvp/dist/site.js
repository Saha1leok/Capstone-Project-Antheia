const main = document.querySelector("#content");
const stepLabel = document.querySelector("#step-label");
const views = new Map(
  [...main.querySelectorAll("[data-view]")].map((section) => [section.dataset.view, section]),
);

function updateView(focusHeading) {
  const hash = location.hash.slice(1);
  if (hash === "style-dna") {
    location.replace(new URL("./", location.href));
    return;
  }
  if (hash === "content") {
    main.focus();
    return;
  }

  const view = views.get(hash) ?? views.get("start");
  if (hash && !views.has(hash)) history.replaceState(null, "", "#start");

  for (const section of views.values()) {
    section.hidden = section !== view;
    section.classList.remove("is-entering");
  }
  stepLabel.textContent = view.dataset.step;
  document.title = `Antheia · ${view.dataset.view === "start" ? "Style DNA" : view.querySelector("h1").textContent}`;
  if (focusHeading) {
    view.classList.add("is-entering");
    view.querySelector("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => updateView(true));
updateView(false);
