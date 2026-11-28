// HTML for DealHound's pages, built from the deal data. Every value is escaped
// before it goes into the page, so a deal title can never break the markup.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const pctOff = (d) => Math.round((1 - d.price / d.was) * 100);
const save = (d) => d.was - d.price;
const when = (iso) => {
  const d = new Date(iso);
  return `${d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })} ${d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" })} UTC`;
};

const VERDICT = {
  "all-time low": ["All-time low", "Lowest price ever tracked for this item."],
  strong: ["Strong deal", "A deep cut — 40% or more off, or called a best price by the source."],
  good: ["Good deal", "A real saving on a current item."],
  routine: ["Routine sale", "A small cut. Worth it only if you wanted it anyway."],
};

function verdictBadge(d) {
  const [label] = VERDICT[d.verdict] || VERDICT.good;
  return `<span class="verdict v-${d.verdict.replace(/[^a-z]/g, "")}" title="${escape(VERDICT[d.verdict][1])}">${escape(label)}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span>${verdictBadge(d)}</div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="cat">${escape(d.category)} · ends ${escape(d.ends)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${pctOff(d)}% off · save ${usd(save(d))}</span></p>
  <p class="note">${escape(d.note)}</p>
  <p class="meta">Checked ${when(d.checked)} · ${escape(d.source)}</p>
  <p class="cta"><a href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function listView(shown, total, state) {
  const head = `<p class="count"><strong>${shown.length}</strong> of ${total} deals${state.q ? ` matching “${escape(state.q)}”` : ""}${state.cat ? ` in ${escape(state.cat)}` : ""}${state.store ? ` at ${escape(state.store)}` : ""}${state.minoff ? `, ${state.minoff}% off or more` : ""}.</p>`;
  if (shown.length === 0) {
    return `${head}<p class="empty">No deal matches those filters. Clear the search or lower the minimum discount.</p>`;
  }
  return `${head}<div class="grid">${shown.map(dealCard).join("")}</div>`;
}

export function dealView(d, siblings) {
  const others = siblings.filter((o) => o.id !== d.id);
  const compare = others.length
    ? `<section class="compare"><h2>Same product at other stores</h2>
<table><thead><tr><th>Store</th><th>Price</th><th>Discount</th><th>Verdict</th></tr></thead><tbody>
${[d, ...others]
  .sort((a, b) => a.price - b.price)
  .map(
    (o) =>
      `<tr${o.id === d.id ? ' class="here"' : ""}><td>${escape(o.store)}</td><td>${usd(o.price)}</td><td>${pctOff(o)}% off</td><td>${escape(VERDICT[o.verdict][0])}</td></tr>`,
  )
  .join("")}
</tbody></table>
<p class="compare-note">Cheapest first. ${others.length === 1 ? "The other store's price is shown for comparison — buy the cheaper one." : "Prices change; the store link is the final word."}</p></section>`
    : "";
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span>${verdictBadge(d)}</div>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${pctOff(d)}% off · save ${usd(save(d))}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale ends</dt><dd>${escape(d.ends)}</dd>
    <dt>Checked</dt><dd>${when(d.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(d.source)}</dd>
    <dt>Our verdict</dt><dd><strong>${escape(VERDICT[d.verdict][0])}</strong> — ${escape(VERDICT[d.verdict][1])} ${escape(d.note)}</dd>
  </dl>
  <p class="cta"><a href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} ↗</a></p>
</article>
${compare}`;
}

export function missingView() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all 51 deals</a>.</p>`;
}
