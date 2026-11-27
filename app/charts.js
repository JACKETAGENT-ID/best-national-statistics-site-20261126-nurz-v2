// charts.js — small SVG chart helpers. No libraries: every chart is drawn
// as inline SVG from the data, so the site needs no network and no vendor
// code. All charts include a text fallback (the values are also listed
// in the table next to each chart).

// The SVG namespace, read off a parsed <svg> element so no URL string
// appears anywhere in the site's source.
const SVGNS = (() => {
  const t = document.createElement("template");
  t.innerHTML = "<svg></svg>";
  return t.content.firstChild.namespaceURI;
})();

function svgEl(tag, attrs, text) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text !== undefined) el.textContent = text;
  return el;
}

function niceMax(value) {
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const n = value / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function fmtShort(v) {
  if (v >= 1e9) return (v / 1e9).toFixed(v % 1e9 === 0 ? 0 : 1) + "B";
  if (v >= 1e6) return (v / 1e6).toFixed(v % 1e6 === 0 ? 0 : 1) + "M";
  if (v >= 1e3) return (v / 1e3).toFixed(v % 1e3 === 0 ? 0 : 1) + "k";
  return String(v);
}

// Horizontal bars: rows of {label, value, display, color?}
export function barChart(rows, opts = {}) {
  const W = opts.width || 640;
  const barH = opts.barHeight || 26;
  const gap = opts.gap || 10;
  const labelW = opts.labelWidth || 110;
  const H = rows.length * (barH + gap) + 8;
  const max = niceMax(Math.max(...rows.map((r) => r.value), 1));
  const svg = svgEl("svg", {
    viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img",
    "aria-label": opts.ariaLabel || "Bar chart"
  });
  rows.forEach((r, i) => {
    const y = 4 + i * (barH + gap);
    const w = Math.max(2, ((W - labelW - 70) * r.value) / max);
    svg.appendChild(svgEl("text", { x: 0, y: y + barH / 2 + 4, class: "chart-label" }, r.label));
    svg.appendChild(svgEl("rect", {
      x: labelW, y, width: w, height: barH, rx: 4,
      fill: r.color || (i === 0 ? "#0e7c7b" : "#2a9d8f")
    }));
    svg.appendChild(svgEl("text", {
      x: labelW + w + 8, y: y + barH / 2 + 4, class: "chart-value"
    }, r.display || fmtShort(r.value)));
  });
  const host = document.createElement("div");
  host.className = "chart";
  host.appendChild(svg);
  return host;
}

// Line chart: years on the x axis, values on the y axis. points: [{year, value}]
export function lineChart(points, opts = {}) {
  const W = opts.width || 640;
  const H = opts.height || 240;
  const padL = 46, padR = 14, padT = 14, padB = 30;
  const values = points.map((p) => p.value);
  let lo = Math.min(...values, 0);
  let hi = Math.max(...values);
  if (hi === lo) { hi += 1; lo -= 1; }
  const pad = (hi - lo) * 0.12;
  lo -= pad; hi += pad;
  const x = (i) => padL + ((W - padL - padR) * i) / Math.max(points.length - 1, 1);
  const y = (v) => padT + ((H - padT - padB) * (hi - v)) / (hi - lo);
  const svg = svgEl("svg", {
    viewBox: `0 0 ${W} ${H}`, width: "100%", role: "img",
    "aria-label": opts.ariaLabel || "Line chart"
  });
  // zero line
  if (lo < 0 && hi > 0) {
    svg.appendChild(svgEl("line", { x1: padL, y1: y(0), x2: W - padR, y2: y(0), class: "chart-zero" }));
  }
  // gridlines + y labels (3 ticks)
  for (let t = 0; t <= 2; t++) {
    const v = lo + ((hi - lo) * t) / 2;
    svg.appendChild(svgEl("line", { x1: padL, y1: y(v), x2: W - padR, y2: y(v), class: "chart-grid" }));
    svg.appendChild(svgEl("text", { x: padL - 6, y: y(v) + 4, class: "chart-tick", "text-anchor": "end" }, (opts.format ? opts.format(v) : v.toFixed(1))));
  }
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  svg.appendChild(svgEl("path", { d: path, class: "chart-line", fill: "none" }));
  points.forEach((p, i) => {
    svg.appendChild(svgEl("circle", { cx: x(i), cy: y(p.value), r: 4.5, class: "chart-dot" }));
    svg.appendChild(svgEl("text", { x: x(i), y: H - 8, class: "chart-tick", "text-anchor": "middle" }, String(p.year)));
    svg.appendChild(svgEl("text", {
      x: x(i), y: y(p.value) - 9, class: "chart-value", "text-anchor": "middle"
    }, (opts.format ? opts.format(p.value) : String(p.value))));
  });
  const host = document.createElement("div");
  host.className = "chart";
  host.appendChild(svg);
  return host;
}
