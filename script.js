// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Selectable services
const picks = document.querySelectorAll(".pick");
const chosenList = document.getElementById("chosenList");
const chosenEmpty = document.getElementById("chosenEmpty");
const selBar = document.getElementById("selBar");
const selCount = document.getElementById("selCount");
const selected = []; // [{group, label}]

function isSelected(group, label) {
  return selected.findIndex(s => s.group === group && s.label === label);
}

function render() {
  picks.forEach(p => {
    p.setAttribute("aria-pressed", isSelected(p.dataset.group, p.textContent) > -1);
  });
  chosenList.innerHTML = "";
  selected.forEach(s => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = s.label;
    chip.setAttribute("aria-label", "Remove " + s.label);
    chip.addEventListener("click", () => toggle(s.group, s.label));
    chosenList.appendChild(chip);
  });
  chosenEmpty.hidden = selected.length > 0;
  selBar.hidden = selected.length === 0;
  document.body.classList.toggle("has-selection", selected.length > 0);
  selCount.textContent = selected.length + (selected.length === 1 ? " option selected" : " options selected");
}

function toggle(group, label) {
  const i = isSelected(group, label);
  if (i > -1) selected.splice(i, 1);
  else {
    selected.push({ group, label });
    // Show the matching sample when a website option is chosen
    const SHOW = {
      "E-commerce store": ["website", "ecommerce"], "Custom responsive website": ["website", "business"],
      "Flyers and posters": ["design", "flyer"], "Business cards": ["design", "card"], "Brand identity and logo": ["design", "logo"],
      "AI-generated promo": ["video", "promo"], "Explainer video": ["video", "promo"], "Dynamic social media content": ["video", "reel"]
    };
    if (window.ElSample && SHOW[label]) ElSample.show(SHOW[label][0], SHOW[label][1]);
  }
  render();
}

picks.forEach(p => p.addEventListener("click", () => toggle(p.dataset.group, p.textContent)));
render();

// "I want this site" on the sample: add it to the request and jump to the form
document.addEventListener("sample:use", e => {
  const MAP = {
    ecommerce: ["Website development", "E-commerce store"],
    flyer: ["Graphic design", "Flyers and posters"], card: ["Graphic design", "Business cards"], logo: ["Graphic design", "Brand identity and logo"],
    promo: ["AI videos and animation", "AI-generated promo"], reel: ["AI videos and animation", "Dynamic social media content"]
  };
  const [group, label] = MAP[e.detail.type] || ["Website development", "Custom responsive website"];
  if (isSelected(group, label) < 0) selected.push({ group, label });
  render();
  const note = "Sample brief: " + e.detail.name + (e.detail.prompt ? " - " + e.detail.prompt : "");
  document.querySelector("#quoteForm [name=message]").value = note;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// Contact form: opens WhatsApp with the request filled in
const WHATSAPP_NUMBER = "2348168837621";
const formError = document.getElementById("formError");
document.getElementById("quoteForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const message = (f.get("message") || "").trim();
  if (!selected.length && !message) { formError.hidden = false; return; }
  formError.hidden = true;

  let text = "Hello EL Graphics, my name is " + f.get("name") + ".\n";
  if (selected.length) {
    text += "\nI would like:\n";
    const groups = [...new Set(selected.map(s => s.group))];
    groups.forEach(g => {
      const items = selected.filter(s => s.group === g).map(s => s.label).join(", ");
      text += "- " + g + ": " + items + "\n";
    });
  }
  if (message) text += "\n" + message;
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
