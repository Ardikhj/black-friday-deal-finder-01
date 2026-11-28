// DealHound's behaviour: hash routes, live search, category chips, store and
// discount filters, and sorting. Everything runs from the data in data.js —
// the site makes no network request of its own.
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with the same product at other stores
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { dealView, listView, missingView } from "./views.js";

const app = document.getElementById("app");
const q = document.getElementById("q");
const storeSel = document.getElementById("store");
const minoffSel = document.getElementById("minoff");
const sortSel = document.getElementById("sort");
const catsEl = document.getElementById("cats");

const pctOff = (d) => Math.round((1 - d.price / d.was) * 100);
const save = (d) => d.was - d.price;

const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();
for (const s of stores) {
  const o = document.createElement("option");
  o.value = s;
  o.textContent = s;
  storeSel.appendChild(o);
}

let activeCat = "";
for (const c of ["", ...categories]) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip" + (c === "" ? " on" : "");
  b.dataset.cat = c;
  b.textContent = c === "" ? `All (${deals.length})` : `${c} (${deals.filter((d) => d.category === c).length})`;
  b.addEventListener("click", () => {
    activeCat = c;
    for (const el of catsEl.querySelectorAll(".chip")) el.classList.toggle("on", el.dataset.cat === c);
    render();
  });
  catsEl.appendChild(b);
}

function state() {
  return {
    q: q.value.trim(),
    cat: activeCat,
    store: storeSel.value,
    minoff: Number(minoffSel.value),
    sort: sortSel.value,
  };
}

function applyFilters(s) {
  const needle = s.q.toLowerCase();
  let shown = deals.filter((d) => {
    if (s.cat && d.category !== s.cat) return false;
    if (s.store && d.store !== s.store) return false;
    if (pctOff(d) < s.minoff) return false;
    if (needle && !`${d.title} ${d.store} ${d.category} ${d.note}`.toLowerCase().includes(needle)) return false;
    return true;
  });
  const by = {
    pct: (a, b) => pctOff(b) - pctOff(a) || save(b) - save(a),
    save: (a, b) => save(b) - save(a) || pctOff(b) - pctOff(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  }[s.sort];
  return [...shown].sort(by);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found
      ? dealView(found, deals.filter((d) => d.title === found.title))
      : missingView();
  } else {
    document.title = "DealHound — Black Friday & Cyber Monday 2026";
    const s = state();
    app.innerHTML = listView(applyFilters(s), deals.length, s);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

q.addEventListener("input", render);
storeSel.addEventListener("change", render);
minoffSel.addEventListener("change", render);
sortSel.addEventListener("change", render);
window.addEventListener("hashchange", render);

// A shareable search link: #/?q=airpods pre-fills the search box on load.
const queryPart = location.hash.split("?")[1];
if (queryPart) {
  const params = new URLSearchParams(queryPart);
  if (params.get("q")) q.value = params.get("q");
}
render();
