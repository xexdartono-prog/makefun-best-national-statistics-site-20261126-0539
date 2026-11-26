// Small SVG chart builders. No library, no network.
const NS = 'http://www.w3.org/2000/svg';
function el(name, attrs) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}
function text(x, y, value, cls) {
  const t = el('text', { x, y, class: cls || 'tick' });
  t.textContent = value;
  return t;
}

export function barChart(rows, opts) {
  const { width = 640, height = 280, unit = '', color = '#0f766e' } = opts || {};
  const pad = { l: 44, r: 12, t: 16, b: 34 };
  const max = Math.max(...rows.map((r) => r.value), 0);
  const min = Math.min(...rows.map((r) => r.value), 0);
  const span = max - min || 1;
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const y = (v) => pad.t + ((max - v) / span) * ih;
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img' });
  svg.append(el('line', { x1: pad.l, x2: width - pad.r, y1: y(0), y2: y(0), class: 'axis' }));
  svg.append(text(4, y(max) + 4, `${max}${unit}`, 'tick'));
  svg.append(text(4, y(min) + 4, `${min}${unit}`, 'tick'));
  const bw = iw / rows.length;
  rows.forEach((r, i) => {
    const x = pad.l + i * bw + bw * 0.18;
    const top = y(Math.max(r.value, 0));
    const h = Math.abs(y(r.value) - y(0)) || 2;
    svg.append(el('rect', { x, y: top, width: bw * 0.64, height: h, rx: 4, fill: r.value < 0 ? '#b91c1c' : color }));
    svg.append(text(x + bw * 0.32, height - 18, String(r.year ?? r.label), 'tick mid'));
    svg.append(text(x + bw * 0.32, top - 6, `${r.value}${unit}`, 'val mid'));
  });
  return svg;
}

export function lineChart(rows, opts) {
  const { width = 640, height = 280, unit = '', color = '#b45309' } = opts || {};
  const pad = { l: 48, r: 16, t: 18, b: 34 };
  const vals = rows.map((r) => r.value);
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const span = max - min || 1;
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const x = (i) => pad.l + (i / (rows.length - 1)) * iw;
  const y = (v) => pad.t + ((max - v) / span) * ih;
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img' });
  svg.append(el('line', { x1: pad.l, x2: width - pad.r, y1: pad.t + ih, y2: pad.t + ih, class: 'axis' }));
  const points = rows.map((r, i) => `${x(i)},${y(r.value)}`).join(' ');
  svg.append(el('polyline', { points, fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-linejoin': 'round' }));
  rows.forEach((r, i) => {
    svg.append(el('circle', { cx: x(i), cy: y(r.value), r: 4, fill: color }));
    svg.append(text(x(i), height - 18, String(r.year), 'tick mid'));
    svg.append(text(x(i), y(r.value) - 10, `${r.value}${unit}`, 'val mid'));
  });
  return svg;
}

export function donutChart(rows, opts) {
  const { size = 260 } = opts || {};
  const colors = ['#0f766e', '#b45309', '#1d4ed8', '#be185d', '#4d7c0f', '#6d28d9'];
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const r = size / 2 - 14;
  const c = size / 2;
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, class: 'chart donut', role: 'img' });
  let angle = -Math.PI / 2;
  rows.forEach((row, i) => {
    const sweep = (row.value / total) * Math.PI * 2;
    const x1 = c + r * Math.cos(angle);
    const y1 = c + r * Math.sin(angle);
    angle += sweep;
    const x2 = c + r * Math.cos(angle);
    const y2 = c + r * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    svg.append(el('path', {
      d: `M ${c} ${c} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`,
      fill: colors[i % colors.length], class: 'slice',
    }));
  });
  svg.append(el('circle', { cx: c, cy: c, r: r * 0.55, fill: '#fffaf0' }));
  return svg;
}
