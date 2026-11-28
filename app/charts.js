// charts.js — draws the donut and the 6-month bar chart as inline SVG.
// No libraries, no network: pure string building from data.js figures.
import { categories, trend, totalSpent, money0 } from './data.js';

export function donutSVG(liveCats) {
  const cats = liveCats || categories;
  const total = cats.reduce((s, c) => s + c.spent, 0);
  const R = 80, C = 2 * Math.PI * R;
  let offset = 0;
  const segs = cats.map((c) => {
    const frac = c.spent / total;
    const dash = frac * C;
    const s = `<circle r="${R}" cx="110" cy="110" fill="none" stroke="${c.color}" stroke-width="34" stroke-dasharray="${dash.toFixed(1)} ${(C - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += dash;
    return s;
  }).join('');
  return `<svg class="chart" viewBox="0 0 220 220" role="img" aria-label="Donut chart of spending by category">
    <circle r="${R}" cx="110" cy="110" fill="none" stroke="#f1f5f9" stroke-width="34" />
    ${segs}
    <text x="110" y="104" text-anchor="middle" font-size="24" font-weight="800" fill="#1e293b">${money0(total)}</text>
    <text x="110" y="126" text-anchor="middle" font-size="12" fill="#64748b">spent in November</text>
  </svg>`;
}

export function legendHTML(liveCats) {
  return (liveCats || categories).map((c) =>
    `<span><i style="background:${c.color}"></i>${c.name} ${money0(c.spent)}</span>`).join('');
}

export function trendSVG() {
  const W = 640, H = 260, base = 230, max = 6500;
  const bw = 34, gap = 22;
  let bars = '';
  trend.forEach((t, i) => {
    const x = 20 + i * (bw * 2 + gap);
    const ih = (t.income / max) * 200, sh = (t.spent / max) * 200;
    bars += `<rect x="${x}" y="${(base - ih).toFixed(0)}" width="${bw}" height="${ih.toFixed(0)}" rx="4" fill="#0f766e" />`
      + `<rect x="${x + bw + 4}" y="${(base - sh).toFixed(0)}" width="${bw}" height="${sh.toFixed(0)}" rx="4" fill="#f59e0b" />`
      + `<text x="${x + bw}" y="250" text-anchor="middle" font-size="13" fill="#475569">${t.month}</text>`
      + `<text x="${x + bw}" y="${(base - ih - 6).toFixed(0)}" text-anchor="middle" font-size="11" fill="#0f766e" font-weight="700">${money0(t.income)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of income versus spending, June to November">
    <line x1="10" y1="${base}" x2="${W - 10}" y2="${base}" stroke="#cbd5e1" stroke-width="1.5" />
    ${bars}
  </svg>
  <div class="legend"><span><i style="background:#0f766e"></i>Income</span><span><i style="background:#f59e0b"></i>Spending</span><span>Saved every month — best month: September, $1,320</span></div>`;
}
