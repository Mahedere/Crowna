"use strict";

const STYLES = [
  { name: "Knotless Braids", category: "Braids", weeks: "4–6 weeks", maintenance: "low", budget: "medium", vibe: ["protective", "glam"], lengths: ["medium", "long"], faces: ["oval", "round", "heart", "long", "square"], blurb: "Gentle on edges, versatile, and easy to style up or down." },
  { name: "Box Braids", category: "Braids", weeks: "4–6 weeks", maintenance: "low", budget: "low", vibe: ["protective", "bold"], lengths: ["medium", "long", "short"], faces: ["oval", "round", "square", "heart"], blurb: "The classic protective staple with endless length and colour options." },
  { name: "Passion Twists", category: "Protective", weeks: "3–5 weeks", maintenance: "low", budget: "medium", vibe: ["protective", "natural"], lengths: ["medium", "long"], faces: ["oval", "heart", "long", "round"], blurb: "Soft, springy twists with a boho finish that frames the face beautifully." },
  { name: "Faux Locs", category: "Locs", weeks: "4–6 weeks", maintenance: "low", budget: "medium", vibe: ["bold", "protective"], lengths: ["medium", "long"], faces: ["oval", "square", "long", "heart"], blurb: "All the loc look with none of the commitment — lightweight and striking." },
  { name: "Starter Locs", category: "Locs", weeks: "Permanent journey", maintenance: "medium", budget: "low", vibe: ["natural", "bold"], lengths: ["short", "medium", "long"], faces: ["oval", "round", "square", "heart", "long"], blurb: "Begin your loc journey and watch your crown evolve over time." },
  { name: "Twist-Out", category: "Natural", weeks: "3–5 days", maintenance: "high", budget: "low", vibe: ["natural"], lengths: ["short", "medium", "long"], faces: ["oval", "round", "heart"], blurb: "Defined, fluffy curls straight from your own hair — no added hair needed." },
  { name: "Wash and Go", category: "Natural", weeks: "3–7 days", maintenance: "high", budget: "low", vibe: ["natural"], lengths: ["short", "medium", "long"], faces: ["oval", "heart", "round"], blurb: "Your curls in their purest form, defined with gel and confidence." },
  { name: "Silk Press", category: "Natural", weeks: "1–2 weeks", maintenance: "high", budget: "medium", vibe: ["glam"], lengths: ["medium", "long"], faces: ["oval", "long", "square", "heart"], blurb: "Sleek, bouncy, straight hair with a healthy shine — no chemicals." },
  { name: "Cornrows", category: "Braids", weeks: "2–3 weeks", maintenance: "low", budget: "low", vibe: ["protective", "bold"], lengths: ["short", "medium", "long"], faces: ["oval", "round", "square", "long"], blurb: "Sleek braided rows that work solo or as a base for wigs and weaves." },
  { name: "Bantu Knots", category: "Protective", weeks: "1–2 weeks", maintenance: "medium", budget: "low", vibe: ["bold", "natural"], lengths: ["medium", "long"], faces: ["oval", "heart", "round"], blurb: "A timeless statement style that doubles as a curl set when released." },
  { name: "Lace Front Wig", category: "Wigs", weeks: "Daily wear", maintenance: "medium", budget: "high", vibe: ["glam", "bold"], lengths: ["short", "medium", "long"], faces: ["oval", "round", "square", "heart", "long"], blurb: "Switch your whole look in minutes while your hair rests underneath." },
  { name: "Crochet Braids", category: "Protective", weeks: "3–4 weeks", maintenance: "low", budget: "low", vibe: ["protective", "natural"], lengths: ["medium", "long"], faces: ["oval", "round", "heart", "long"], blurb: "Quick to install, gentle on your hair, and full of volume." }
];

const form = document.getElementById("profile-form");
const grid = document.getElementById("style-grid");
const summary = document.getElementById("profile-summary");
const historyList = document.getElementById("history-list");
const historyEmpty = document.getElementById("history-empty");

const plan = { current: null, next: null, upcoming: null };
let activeFilter = "all";

function profile() {
  const data = new FormData(form);
  return {
    hairType: data.get("hairType"),
    length: data.get("length"),
    faceShape: data.get("faceShape"),
    maintenance: data.get("maintenance"),
    vibe: data.get("vibe"),
    budget: data.get("budget")
  };
}

function matchScore(style, p) {
  let score = 55;
  if (style.lengths.includes(p.length)) score += 12;
  if (style.faces.includes(p.faceShape)) score += 10;
  if (style.vibe.includes(p.vibe)) score += 12;
  if (style.maintenance === p.maintenance) score += 8;
  else if (p.maintenance === "high" && style.maintenance === "medium") score += 4;
  const order = { low: 0, medium: 1, high: 2 };
  if (order[style.budget] <= order[p.budget]) score += 3;
  return Math.min(score, 99);
}

function renderSummary(p) {
  const labels = {
    hairType: { "4c": "4C coils", "4b": "4B coils", "4a": "4A coils", "3c": "3C curls", "3b": "3B curls", relaxed: "relaxed hair" },
    length: { short: "short", medium: "medium-length", long: "long" },
    vibe: { protective: "protective & practical", glam: "glam & polished", natural: "natural & free", bold: "bold & statement" }
  };
  summary.textContent = "Your profile: " + labels.length[p.length] + " " + labels.hairType[p.hairType] + ", " + p.faceShape + " face, " + p.maintenance + " maintenance, " + labels.vibe[p.vibe] + " vibe. Matches below are scored for you.";
}

function renderStyles() {
  const p = profile();
  renderSummary(p);
  const visible = STYLES
    .filter((s) => activeFilter === "all" || s.category === activeFilter)
    .map((s) => ({ style: s, score: matchScore(s, p) }))
    .sort((a, b) => b.score - a.score);

  grid.innerHTML = "";
  visible.forEach(({ style, score }) => {
    const card = document.createElement("article");
    card.className = "style-card";
    card.innerHTML =
      "<h3>" + style.name + "</h3>" +
      '<div class="style-meta"><span class="pill">' + style.category + "</span><span>" + style.weeks + "</span><span>" + style.maintenance + " maintenance</span></div>" +
      "<p>" + style.blurb + "</p>" +
      '<div class="match-row"><div class="match-bar"><div class="match-fill" style="width:' + score + '%"></div></div><span class="match-score">' + score + "% match</span></div>" +
      '<div class="slot-picker">' +
      '<button type="button" data-add="current">Set as Current</button>' +
      '<button type="button" data-add="next">Set as Next</button>' +
      '<button type="button" data-add="upcoming">Set as Upcoming</button>' +
      "</div>";
    card.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        plan[btn.dataset.add] = style.name;
        renderPlan();
        document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
      });
    });
    grid.appendChild(card);
  });
}

function renderPlan() {
  document.querySelectorAll(".slot").forEach((slotEl) => {
    const key = slotEl.dataset.slot;
    const body = slotEl.querySelector(".slot-body");
    const empty = slotEl.querySelector(".slot-empty");
    if (plan[key]) {
      empty.style.display = "none";
      body.innerHTML = '<p class="slot-style">' + plan[key] + '</p><p class="slot-note">Tap a style in the library to change this slot.</p><button class="slot-remove" type="button">Remove</button>';
      body.querySelector(".slot-remove").addEventListener("click", () => {
        plan[key] = null;
        renderPlan();
      });
    } else {
      empty.style.display = "";
      body.innerHTML = "";
    }
  });
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem("crowna-history") || "[]");
  } catch (e) {
    return [];
  }
}

function renderHistory() {
  const history = loadHistory();
  historyList.innerHTML = "";
  historyEmpty.style.display = history.length ? "none" : "";
  history.forEach((entry) => {
    const li = document.createElement("li");
    const parts = [];
    if (entry.current) parts.push("Current: " + entry.current);
    if (entry.next) parts.push("Next: " + entry.next);
    if (entry.upcoming) parts.push("Upcoming: " + entry.upcoming);
    li.innerHTML = "<time>" + new Date(entry.savedAt).toLocaleString() + "</time>" + parts.join(" · ");
    historyList.appendChild(li);
  });
}

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    activeFilter = chip.dataset.filter;
    renderStyles();
  });
});

form.addEventListener("change", renderStyles);

document.getElementById("save-plan").addEventListener("click", () => {
  if (!plan.current && !plan.next && !plan.upcoming) {
    summary.textContent = "Add at least one style to your planner before saving.";
    return;
  }
  const history = loadHistory();
  history.unshift({ ...plan, savedAt: Date.now() });
  localStorage.setItem("crowna-history", JSON.stringify(history.slice(0, 20)));
  renderHistory();
});

document.getElementById("clear-plan").addEventListener("click", () => {
  plan.current = plan.next = plan.upcoming = null;
  renderPlan();
});

renderStyles();
renderPlan();
renderHistory();
