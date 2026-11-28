// Rendering and filtering for the Black Friday Deal Finder.
// One job: turn data.js into a working, filterable list. No network calls.
import { deals, comparisons, CHECKED } from "./data.js";

function money(n) { return "$" + n.toFixed(2).replace(/\.00$/, ""); }
function pct(d) { return Math.round(((d.regular - d.sale) / d.regular) * 100); }
function signal(d) {
  const p = pct(d);
  if (d.low) return ["All-time low — best price tracked", "sig-excellent"];
  if (p >= 50) return ["Excellent deal — deep discount", "sig-excellent"];
  if (p >= 30) return ["Strong deal", "sig-strong"];
  if (p >= 20) return ["Good deal", "sig-good"];
  return ["Modest discount — check before buying", "sig-modest"];
}
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function card(d) {
  const s = signal(d);
  const checked2 = d.doubleChecked ? `<p class="double">Double-checked by 2 sources</p>` : "";
  return `<article class="card"><div class="card-top"><span class="badge">-${pct(d)}%</span><span class="cat">${esc(d.category)}</span></div><h3>${esc(d.title)}</h3><p class="store">${esc(d.store)}</p><p class="prices"><span class="sale">${money(d.sale)}</span> <span class="regular"><s>${money(d.regular)}</s></span> <span class="save">Save ${money(d.regular - d.sale)}</span></p><p class="signal ${s[1]}">${esc(s[0])}</p>${checked2}<p class="evidence">${esc(d.evidence)}</p><p class="checked">Price checked: ${esc(d.checked)} · Source: ${esc(d.source)}</p><p class="links"><a href="${esc(d.storeUrl)}" target="_blank" rel="noopener">Shop at ${esc(d.store)} &rarr;</a> <a href="${esc(d.sourceUrl)}" target="_blank" rel="noopener">Source</a></p></article>`;
}

function compareHtml() {
  return comparisons.map((c) => `<section class="compare"><h2>Compare: ${esc(c.title)}</h2><table><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Source</th></tr>${c.rows.map((r) => `<tr><td>${esc(r.store)}</td><td>${money(r.sale)}</td><td>${money(r.regular)}</td><td>${esc(r.source)}</td></tr>`).join("")}</table><p class="verdict">${esc(c.verdict)}</p></section>`).join("");
}

function top5Html() {
  const top = [...deals].sort((a, b) => pct(b) - pct(a)).slice(0, 5);
  return `<section class="top5"><h2>Top 5 best deals — by discount</h2><ol>${top.map((d) => `<li>${esc(d.title)} — <strong>${money(d.sale)}</strong> <s>${money(d.regular)}</s> <span class="badge">-${pct(d)}%</span> at ${esc(d.store)}</li>`).join("")}</ol></section>`;
}

function render() {
  const q = document.getElementById("q").value.toLowerCase();
  const cat = document.getElementById("cat").value;
  const store = document.getElementById("store").value;
  const disc = Number(document.getElementById("disc").value || 0);
  const sort = document.getElementById("sort").value;
  let list = deals.filter((d) => (!cat || d.category === cat) && (!store || d.store === store) && pct(d) >= disc && (!q || (d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)));
  if (sort === "discount") list.sort((a, b) => pct(b) - pct(a));
  else if (sort === "savings") list.sort((a, b) => (b.regular - b.sale) - (a.regular - a.sale));
  else if (sort === "price-asc") list.sort((a, b) => a.sale - b.sale);
  else if (sort === "price-desc") list.sort((a, b) => b.sale - a.sale);
  else if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title));
  document.getElementById("grid").innerHTML = list.map(card).join("\n");
  document.getElementById("empty").hidden = list.length !== 0;
  document.getElementById("count").textContent = `${list.length} of ${deals.length} deals · Prices checked ${CHECKED}`;
}

const params = new URLSearchParams(location.search);
for (const id of ["q", "cat", "store", "disc", "sort"]) {
  if (params.get(id) !== null) document.getElementById(id).value = params.get(id);
}
document.getElementById("compare").innerHTML = compareHtml();
document.getElementById("top5").innerHTML = top5Html();
if (params.get("view") === "compare") {
  const main = document.querySelector("main");
  main.insertBefore(document.getElementById("compare"), document.getElementById("grid"));
}
["q", "cat", "store", "disc", "sort"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("input", render);
  el.addEventListener("change", render);
});
render();
if (location.hash === "#compare") {
  document.getElementById("compare").scrollIntoView();
}
