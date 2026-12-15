function redirectLegacyStylistLink() {
  const hash = location.hash;
  if (hash === "#style-dna") {
    location.replace(new URL("./", location.href));
  } else if (["#start", "#palette", "#calm", "#bold"].includes(hash)) {
    location.replace(new URL(`./color.html${hash}`, location.href));
  }
}

window.addEventListener("hashchange", redirectLegacyStylistLink);
redirectLegacyStylistLink();

const conversation = document.querySelector("#conversation");
const composer = document.querySelector("#stylist-composer");
const question = document.querySelector("#style-question");

function demoReply(prompt) {
  if (/цвет|палитр|palette|color|colour/i.test(prompt)) {
    return "For the Deep Winter example, start with ink or charcoal, then try a cobalt or berry accent. Compare the full palette under Explore color & image.";
  }
  const amount = prompt.match(/(?:under|budget|до|бюджет|лимит)\s*[:=]?\s*([\d][\d\s .,]*)/i)
    ?? prompt.match(/([\d][\d\s .,]*)\s*(?:₸|kzt|тенге)/i);
  if (amount) {
    const limit = Number(amount[1].replace(/[^0-9]/g, ""));
    if (limit < 20000) return "The sample catalog has no complete outfit below that cap. Try increasing the budget or use an ink base and a cool-toned layer you already own.";
    if (limit < 47680) return "Try the 20 000 ₸ sample set: a cool cotton T-shirt, straight-leg jeans and canvas shoes. This is an illustrative total.";
    return "Try the 47 680 ₸ example autumn set: an ink coat, a cobalt knit and dark trousers. The total is illustrative.";
  }
  return "A simple starting point for this example profile is an ink base, an ice-toned top and one cobalt accent. Try asking for a palette or an outfit under a specific budget.";
}

function appendExchange(prompt, reply) {
  const userMessage = document.createElement("p");
  userMessage.className = "message user";
  userMessage.textContent = prompt;
  const response = document.createElement("div");
  response.className = "message assistant";
  const author = document.createElement("span");
  author.className = "message-author";
  author.textContent = "Antheia · Demo reply";
  const text = document.createElement("p");
  text.textContent = reply;
  response.append(author, text);
  conversation.append(userMessage, response);
  conversation.scrollTop = conversation.scrollHeight;
}

composer.addEventListener("submit", event => {
  event.preventDefault();
  const prompt = question.value.trim();
  if (!prompt) return;
  appendExchange(prompt, demoReply(prompt));
  composer.reset();
  question.focus();
});

for (const button of document.querySelectorAll('[data-action="item-advice"]')) {
  button.addEventListener("click", () => {
    const form = document.createElement("form");
    form.className = "dialog-form";
    const label = document.createElement("label");
    label.textContent = "Item description or link";
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 250;
    input.placeholder = "e.g. a cobalt blazer";
    input.required = true;
    label.append(input);
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "dialog-button";
    submit.textContent = "Ask AI Stylist";
    form.append(label, submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!input.value.trim()) return;
      const item = input.value.trim();
      const reply = /^https?:\/\//i.test(item)
        ? "This demo does not open product links. Describe the item’s color and cut to try the item-advice flow."
        : "Try the item against an ink or charcoal base and repeat one cool accent. If the color feels too strong, move it to an accessory.";
      document.querySelector("#closet-dialog").close();
      appendExchange(`How can I style this item? ${item}`, reply);
      question.focus();
    });
    openDialog("Advice on item", form);
  });
}
