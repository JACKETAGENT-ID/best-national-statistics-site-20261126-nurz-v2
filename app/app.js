// app.js — ASEAN Data Atlas. Hash-router single page: overview, one page
// per country, a side-by-side comparison, the 38 Indonesian provinces,
// and a sources/method page. All data lives in data.js; all charts are
// drawn by charts.js as inline SVG. No network calls anywhere.

import { COUNTRIES, PROVINCES, ISLAND_GROUPS, INDICATORS, SOURCES, COVERAGE, YEARS, densityOf, aseanTotals, islandTotals } from "./data.js";
import { barChart, lineChart } from "./charts.js";

const root = document.getElementById("view");

export function fmtInt(n) { return n.toLocaleString("en-US"); }
export function fmtMoney(b) { return "$" + b.toLocaleString("en-US") + "B"; }

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function link(href, text, cls) {
  return `<a class="${cls || ""}" href="${href}">${text}</a>`;
}

function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code);
}

function indicatorValue(c, key) {
  if (key === "density") return densityOf(c);
  return c[key];
}

function indicatorDisplay(c, key) {
  const v = indicatorValue(c, key);
  if (key === "population") return fmtInt(v);
  if (key === "gdpBillion") return fmtMoney(v);
  if (key === "gdpPerCapita") return "$" + fmtInt(v);
  if (key === "growth") return (v > 0 ? "+" : "") + v.toFixed(1) + "%";
  if (key === "lifeExpectancy") return v + " years";
  if (key === "medianAge") return v.toFixed(1) + " years";
  if (key === "areaKm2") return fmtInt(v) + " km²";
  if (key === "density") return fmtInt(v) + " /km²";
  if (key === "urbanPct") return v + "%";
  return String(v);
}

function rankOf(code, key) {
  const sorted = [...COUNTRIES].sort((a, b) => indicatorValue(b, key) - indicatorValue(a, key));
  return sorted.findIndex((c) => c.code === code) + 1;
}

function coverageBanner() {
  const t = aseanTotals();
  return `<section class="coverage" aria-label="Coverage">
    <div><strong>${COVERAGE.countries}</strong><span>countries</span></div>
    <div><strong>${COVERAGE.indicators}</strong><span>indicators each</span></div>
    <div><strong>${COVERAGE.provinces}</strong><span>provinces</span></div>
    <div><strong>${COVERAGE.seriesYears}-yr</strong><span>growth series</span></div>
    <div><strong>${COVERAGE.figures}+</strong><span>published figures</span></div>
    <div><strong>${(t.pop / 1e6).toFixed(0)}M</strong><span>people covered</span></div>
  </section>`;
}

function countryTable(rows, sortKey) {
  const keys = ["population", "gdpBillion", "gdpPerCapita", "growth", "lifeExpectancy", "medianAge", "density", "urbanPct"];
  const head = keys.map((k) => {
    const ind = INDICATORS.find((i) => i.key === k);
    const arrow = k === sortKey ? " ▼" : "";
    return `<th><a href="#/sort/${k}">${esc(ind.label)}${arrow}</a></th>`;
  }).join("");
  const body = rows.map((c) => `<tr>
    <td class="cname">${link("#/country/" + c.code, esc(c.name))}<span class="sub">${esc(c.capital)}</span></td>
    ${keys.map((k) => `<td>${indicatorDisplay(c, k)}</td>`).join("")}
  </tr>`).join("");
  return `<div class="tablewrap"><table class="data">
    <thead><tr><th>Country</th>${head}</tr></thead><tbody>${body}</tbody>
  </table></div>
  <p class="src">Population, GDP, GDP per capita, growth, life expectancy: World Bank WDI 2024 (life expectancy 2023). Median age, urban share: UN WPP 2024. Density computed from WDI population and area.</p>`;
}

function overviewView(sortKey = "population") {
  const sorted = [...COUNTRIES].sort((a, b) => indicatorValue(b, sortKey) - indicatorValue(a, sortKey));
  const t = aseanTotals();
  const gdpRows = [...COUNTRIES].sort((a, b) => b.gdpBillion - a.gdpBillion)
    .map((c) => ({ label: c.short, value: c.gdpBillion, display: fmtMoney(c.gdpBillion), color: c.code === "IDN" ? "#0e7c7b" : "#7fb8b5" }));
  const capRows = [...COUNTRIES].sort((a, b) => b.gdpPerCapita - a.gdpPerCapita)
    .map((c) => ({ label: c.short, value: c.gdpPerCapita, display: "$" + fmtInt(c.gdpPerCapita), color: c.code === "SGP" ? "#f2a33c" : "#2a9d8f" }));
  root.innerHTML = `
  <section class="hero">
    <p class="kicker">Southeast Asia · 11 nations · data to 2024</p>
    <h1>Eleven nations,<br>one region, in numbers.</h1>
    <p class="lede">Every ASEAN country compared on the same twelve indicators — population, economy, health and cities — with six years of growth history and a full breakdown of Indonesia's 38 provinces. Every figure names its source and year.</p>
    <p class="cta-row">
      <a class="btn" href="#/compare/IDN/VNM/THA">Compare Indonesia, Vietnam &amp; Thailand</a>
      <a class="btn ghost" href="#/provinces">Indonesia's 38 provinces</a>
    </p>
  </section>
  ${coverageBanner()}
  <section class="panel">
    <h2>ASEAN at a glance — ${t.count} countries, ${(t.pop / 1e6).toFixed(0)} million people, $${fmtInt(Math.round(t.gdp))}B combined GDP</h2>
    <p class="hint">Click any column heading to sort. Click a country name for its full profile, charts and sources.</p>
    ${countryTable(sorted, sortKey)}
    <p><button class="btn small" id="csvBtn" type="button">Download this table as CSV</button></p>
  </section>
  <section class="grid2">
    <div class="panel"><h2>GDP 2024 — total, US$ billion</h2><div id="gdpChart"></div>
      <p class="src">World Bank WDI 2024. Indonesia alone is about 37% of ASEAN GDP.</p></div>
    <div class="panel"><h2>GDP per capita 2024 — US$</h2><div id="capChart"></div>
      <p class="src">World Bank WDI 2024. Singapore ($90,674) is 18× Indonesia ($4,925) per person.</p></div>
  </section>
  <section class="panel">
    <h2>Fastest growers, 2024</h2>
    <p class="lede">Vietnam grew 7.1% and Cambodia 6.0% — the region's two fastest economies. Myanmar was the only ASEAN economy to shrink (−1.0%). Thailand grew slowest among the large economies at 2.5%.</p>
    <p><a href="#/sources">How the figures were gathered →</a></p>
  </section>`;
  document.getElementById("gdpChart").appendChild(barChart(gdpRows, { ariaLabel: "GDP by country, 2024" }));
  document.getElementById("capChart").appendChild(barChart(capRows, { ariaLabel: "GDP per capita by country, 2024" }));
  document.getElementById("csvBtn").addEventListener("click", () => downloadCsv("asean-2024.csv", aseanCsv(sorted)));
}

function aseanCsv(rows) {
  const keys = ["population", "gdpBillion", "gdpPerCapita", "growth", "lifeExpectancy", "medianAge", "areaKm2", "urbanPct"];
  const head = ["Country", "Capital", ...keys.map((k) => INDICATORS.find((i) => i.key === k).label)];
  const lines = [head.join(",")];
  for (const c of rows) {
    lines.push([`"${c.name}"`, `"${c.capital}"`, ...keys.map((k) => indicatorValue(c, k))].join(","));
  }
  return lines.join("\n");
}

function downloadCsv(filename, text) {
  const blob = new Blob([text], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function countryView(code) {
  const c = countryByCode(code);
  if (!c) { root.innerHTML = `<p class="lede">Unknown country code. <a href="#/">Back to the overview</a>.</p>`; return; }
  const others = COUNTRIES.filter((x) => x.code !== code).slice(0, 3);
  const cmpPair = ["SGP", "VNM", "IDN"].filter((code) => code !== c.code).slice(0, 2);
  const cmpNames = cmpPair.map((code) => countryByCode(code).short).join(" &amp; ");
  const rows = INDICATORS.map((ind) => `<tr>
    <th scope="row">${esc(ind.label)}</th>
    <td><strong>${indicatorDisplay(c, ind.key)}</strong></td>
    <td>#${["capital", "language", "currency"].includes(ind.key) ? "—" : rankOf(c.code, ind.key)} of 11</td>
    <td>${esc(ind.year)}</td><td>${esc(ind.source)}</td>
  </tr>`).join("");
  root.innerHTML = `
  <nav class="crumbs"><a href="#/">ASEAN overview</a> › ${esc(c.name)}</nav>
  <section class="hero slim">
    <p class="kicker">${esc(c.member)}</p>
    <h1>${esc(c.name)}</h1>
    <p class="lede">${esc(c.note)}</p>
  </section>
  <section class="kpis">
    <div><strong>${fmtInt(c.population)}</strong><span>Population (2024)</span></div>
    <div><strong>${fmtMoney(c.gdpBillion)}</strong><span>GDP (2024)</span></div>
    <div><strong>$${fmtInt(c.gdpPerCapita)}</strong><span>GDP per capita (2024)</span></div>
    <div><strong>${c.growth > 0 ? "+" : ""}${c.growth.toFixed(1)}%</strong><span>GDP growth (2024)</span></div>
    <div><strong>${c.lifeExpectancy} yrs</strong><span>Life expectancy (2023)</span></div>
    <div><strong>${fmtInt(densityOf(c))}/km²</strong><span>Population density</span></div>
  </section>
  <section class="grid2">
    <div class="panel"><h2>GDP growth, 2019–2024 (% per year)</h2><div id="growthChart"></div>
      <p class="src">World Bank WDI${c.code === "TLS" ? " / IMF WEO" : ""}. The 2020 dip is the COVID-19 recession; every ASEAN economy except Myanmar recovered by 2021–2022.</p></div>
    <div class="panel"><h2>Where ${esc(c.short)} ranks in ASEAN</h2>
      <p class="lede">Largest population: #${rankOf(c.code, "population")} of 11 · Largest GDP: #${rankOf(c.code, "gdpBillion")} of 11 · GDP per capita: #${rankOf(c.code, "gdpPerCapita")} of 11 · Longest life: #${rankOf(c.code, "lifeExpectancy")} of 11 · Most urban: #${rankOf(c.code, "urbanPct")} of 11.</p>
      <p>Compare with: ${others.map((o) => link("#/compare/" + c.code + "/" + o.code, esc(o.short))).join(" · ")}</p>
      <p><a href="#/compare/${c.code}/${cmpPair[0]}/${cmpPair[1]}">Compare with ${cmpNames} →</a></p></div>
  </section>
  <section class="panel">
    <h2>All 12 indicators — ${esc(c.name)}</h2>
    <div class="tablewrap"><table class="data">
      <thead><tr><th>Indicator</th><th>Value</th><th>ASEAN rank</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  ${c.code === "IDN" ? `<section class="panel"><h2>Inside Indonesia: 38 provinces</h2>
    <p class="lede">West Java alone holds 50.35 million people — more than Malaysia and Singapore combined. Java holds 56% of the nation on 7% of its land. <a href="#/provinces">See all 38 provinces →</a></p>
    <div id="idnPopChart"></div></section>` : ""}
  ${c.populationSeries ? `<section class="panel"><h2>Indonesia's population, 2020–2024 (millions)</h2><div id="popChart"></div>
    <p class="src">BPS (Statistics Indonesia). The population grows by roughly 2.5 million people a year.</p></section>` : ""}`;
  document.getElementById("growthChart").appendChild(lineChart(
    YEARS.map((y, i) => ({ year: y, value: c.growthSeries[i] })),
    { ariaLabel: "GDP growth " + c.name + " 2019 to 2024", format: (v) => v.toFixed(1) + "%" }));
  if (c.code === "IDN") {
    document.getElementById("idnPopChart").appendChild(barChart(
      [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
        .map((p) => ({ label: p.name, value: p.pop, display: p.pop.toFixed(2) + "M", color: "#0e7c7b" })),
      { ariaLabel: "Ten most populous Indonesian provinces" }));
    document.getElementById("popChart").appendChild(lineChart(
      c.populationSeriesYears.map((y, i) => ({ year: y, value: c.populationSeries[i] })),
      { ariaLabel: "Indonesia population 2020 to 2024", format: (v) => v.toFixed(1) + "M" }));
  }
}

function compareView(codes) {
  const picked = codes.map(countryByCode).filter(Boolean);
  const optionsFor = (sel) => COUNTRIES.map((c) => `<option value="${c.code}" ${sel === c.code ? "selected" : ""}>${esc(c.name)}</option>`).join("");
  const sel1 = picked[0] ? picked[0].code : "IDN";
  const sel2 = picked[1] ? picked[1].code : "VNM";
  const sel3 = picked[2] ? picked[2].code : "THA";
  const keys = ["population", "gdpBillion", "gdpPerCapita", "growth", "lifeExpectancy", "medianAge", "areaKm2", "density", "urbanPct"];
  const head = picked.map((c) => `<th>${link("#/country/" + c.code, esc(c.short))}</th>`).join("");
  const body = keys.map((k) => {
    const ind = INDICATORS.find((i) => i.key === k);
    const best = picked.reduce((b, c) => (indicatorValue(c, k) > indicatorValue(b, k) ? c : b), picked[0]);
    return `<tr><th scope="row">${esc(ind.label)} <span class="sub">${esc(ind.year)}</span></th>
      ${picked.map((c) => `<td class="${c.code === best.code ? "best" : ""}">${indicatorDisplay(c, k)}${c.code === best.code ? " ★" : ""}</td>`).join("")}</tr>`;
  }).join("");
  root.innerHTML = `
  <nav class="crumbs"><a href="#/">ASEAN overview</a> › Compare</nav>
  <section class="hero slim"><h1>Compare countries</h1>
    <p class="lede">Pick two or three countries. The highest value in each row is marked ★. All figures are 2024 unless the row says otherwise.</p></section>
  <section class="panel">
    <form id="cmpForm" class="compare-form">
      <label>Country 1 <select name="c1">${optionsFor(sel1)}</select></label>
      <label>Country 2 <select name="c2">${optionsFor(sel2)}</select></label>
      <label>Country 3 <select name="c3">${optionsFor(sel3)}</select></label>
      <button class="btn small" type="submit">Compare</button>
    </form>
    ${picked.length >= 2 ? `<div class="tablewrap"><table class="data compare">
      <thead><tr><th>Indicator</th>${head}</tr></thead><tbody>${body}</tbody></table></div>
      <div id="cmpChart"></div>
      <p class="src">Sources: World Bank WDI 2024 (life expectancy 2023); UN WPP 2024 for median age and urban share.</p>`
    : `<p class="lede">Choose at least two different countries above.</p>`}
  </section>`;
  document.getElementById("cmpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const chosen = [...new Set([f.get("c1"), f.get("c2"), f.get("c3")].filter(Boolean))];
    location.hash = "#/compare/" + chosen.join("/");
  });
  if (picked.length >= 2) {
    document.getElementById("cmpChart").appendChild(barChart(
      picked.map((c, i) => ({ label: c.short + " GDP/cap", value: c.gdpPerCapita, display: "$" + fmtInt(c.gdpPerCapita), color: ["#0e7c7b", "#f2a33c", "#2a9d8f"][i % 3] })),
      { ariaLabel: "GDP per capita of compared countries" }));
  }
}

function provincesView() {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const groups = islandTotals();
  const rows = [...PROVINCES].sort((a, b) => b.pop - a.pop).map((p, i) => `<tr>
    <td>${i + 1}</td><td class="cname">${esc(p.name)}<span class="sub">${esc(p.capital)}</span></td>
    <td>${esc(p.island)}</td><td>${p.pop.toFixed(2)}M</td>
    <td>${(p.pop / total * 100).toFixed(1)}%</td>
    <td>${fmtInt(p.area)}</td><td>${fmtInt(Math.round(p.pop * 1e6 / p.area))}</td>
  </tr>`).join("");
  const groupRows = groups.map((g) => `<tr><td>${esc(g.group)}</td><td>${g.provinces}</td>
    <td>${g.pop.toFixed(2)}M</td><td>${(g.pop / total * 100).toFixed(1)}%</td><td>${fmtInt(g.area)}</td></tr>`).join("");
  root.innerHTML = `
  <nav class="crumbs"><a href="#/">ASEAN overview</a> › <a href="#/country/IDN">Indonesia</a> › Provinces</nav>
  <section class="hero slim"><h1>Indonesia's 38 provinces</h1>
    <p class="lede">BPS mid-2024 estimates. Together the provinces hold ${total.toFixed(1)} million people — the BPS 2024 national total of about 281.6 million, within rounding. Java's six provinces hold 56% of Indonesians on 7% of the land; Papua's six provinces hold 2% on 22% of it.</p></section>
  <section class="panel"><h2>Ten most populous provinces</h2><div id="provChart"></div>
    <p class="src">BPS, Statistics Indonesia, mid-2024 estimates.</p></section>
  <section class="grid2">
    <div class="panel"><h2>By island group</h2>
      <div class="tablewrap"><table class="data"><thead><tr><th>Island group</th><th>Provinces</th><th>Population</th><th>Share</th><th>Area km²</th></tr></thead>
      <tbody>${groupRows}</tbody></table></div></div>
    <div class="panel"><h2>Reading the table</h2>
      <p class="lede">Density is people per km², computed from the population and area columns. Jakarta is the densest province by far — about 15,900 people per km² — while South Papua is the sparsest at about 5. West Java (50.35M) is larger than every ASEAN country except Indonesia, Vietnam and the Philippines.</p>
      <p><button class="btn small" id="provCsv" type="button">Download provinces as CSV</button></p></div>
  </section>
  <section class="panel"><h2>All 38 provinces, ranked by population</h2>
    <div class="tablewrap"><table class="data">
      <thead><tr><th>#</th><th>Province</th><th>Island group</th><th>Population</th><th>Share</th><th>Area km²</th><th>Density /km²</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="src">Source: BPS (Statistics Indonesia), mid-2024 estimates. Areas: BPS / provincial statistical offices. Figures rounded; provincial populations sum to the national total.</p></section>`;
  document.getElementById("provChart").appendChild(barChart(
    [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
      .map((p) => ({ label: p.name, value: p.pop, display: p.pop.toFixed(2) + "M", color: p.island === "Java" ? "#0e7c7b" : "#7fb8b5" })),
    { ariaLabel: "Ten most populous Indonesian provinces" }));
  document.getElementById("provCsv").addEventListener("click", () => {
    const lines = ["Province,Capital,Island group,Population (millions),Area (km2)"]
      .concat(PROVINCES.map((p) => `"${p.name}","${p.capital}","${p.island}",${p.pop},${p.area}`));
    downloadCsv("indonesia-provinces-2024.csv", lines.join("\n"));
  });
}

function sourcesView() {
  const cards = SOURCES.map((s) => `<div class="panel"><h2>${esc(s.name)}</h2>
    <p class="lede">${esc(s.covers)}</p><p class="src">${esc(s.note)}</p></div>`).join("");
  root.innerHTML = `
  <nav class="crumbs"><a href="#/">ASEAN overview</a> › Sources &amp; method</nav>
  <section class="hero slim"><h1>Sources &amp; method</h1>
    <p class="lede">This atlas republishes published official figures; it collects no data itself and fetches nothing at runtime. Every figure on this site comes from one of the five sources below, and every country page names the source and year of each indicator.</p></section>
  <section class="grid2">${cards}</section>
  <section class="panel"><h2>Method notes</h2>
    <ul class="notes">
      <li>GDP is nominal, in current US dollars, 2024. GDP per capita divides that GDP by the same year's population.</li>
      <li>Density is computed: population divided by land area. Shares are computed from the totals shown.</li>
      <li>Life expectancy is the 2023 WDI value, the latest published for most countries when this atlas was built in November 2026.</li>
      <li>Indonesia's provincial populations are BPS mid-2024 estimates, rounded to two decimals; they sum to about 281.8 million, the BPS national total of 281.6 million within rounding.</li>
      <li>Timor-Leste joined ASEAN in October 2025 as its 11th member; its growth series uses World Bank / IMF estimates.</li>
      <li>Coverage: ${COVERAGE.countries} countries × ${COVERAGE.indicators} indicators, ${COVERAGE.seriesYears}-year growth series for each country, and ${COVERAGE.provinces} provinces — ${COVERAGE.figures}+ published figures in all.</li>
    </ul></section>`;
}

function route() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/").filter(Boolean);
  document.querySelectorAll("nav.main a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#/" + (parts[0] || "")));
  if (parts.length === 0) return overviewView();
  if (parts[0] === "sort") return overviewView(parts[1] || "population");
  if (parts[0] === "country") return countryView(parts[1]);
  if (parts[0] === "compare") return compareView(parts.slice(1));
  if (parts[0] === "provinces") return provincesView();
  if (parts[0] === "sources") return sourcesView();
  return overviewView();
}

function initSearch() {
  const input = document.getElementById("search");
  const box = document.getElementById("searchResults");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { box.innerHTML = ""; box.hidden = true; return; }
    const hits = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q))
      .concat(PROVINCES.filter((p) => p.name.toLowerCase().includes(q)).map((p) => ({ name: p.name + " (province, Indonesia)", code: "IDN", province: true })));
    box.innerHTML = hits.slice(0, 8).map((h) => h.province
      ? `<a href="#/provinces">${esc(h.name)}</a>`
      : `<a href="#/country/${h.code}">${esc(h.name)} — ${esc(h.capital)}</a>`).join("")
      || `<span class="noresult">No match — try a country or province name.</span>`;
    box.hidden = false;
  });
  input.addEventListener("blur", () => setTimeout(() => { box.hidden = true; }, 200));
  input.addEventListener("focus", () => { if (box.innerHTML) box.hidden = false; });
}

window.addEventListener("hashchange", route);
initSearch();
route();
