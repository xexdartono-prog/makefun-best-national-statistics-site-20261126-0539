import { AGE_GROUPS, COMPARE, GDP_GROWTH, HEADLINE, POPULATION_TREND, REGIONS, SECTORS, SOURCES } from './data.js';
import { barChart, donutChart, lineChart } from './charts.js';

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('[data-route]')];
let growthYears = 6;
let regionSort = 'population';
let compareCountry = 'Malaysia';

function card(item) {
  const s = document.createElement('article');
  s.className = 'card';
  s.innerHTML = `<p class="card-label">${item.label}</p><p class="card-value">${item.value}</p>
    <p class="card-note">${item.note}</p><p class="card-src">${item.source} · ${item.year}</p>`;
  return s;
}
function section(title, body) {
  const s = document.createElement('section');
  s.className = 'panel';
  const h = document.createElement('h2');
  h.textContent = title;
  s.append(h, body);
  return s;
}
function legend(rows) {
  const ul = document.createElement('ul');
  ul.className = 'legend';
  rows.forEach((r) => {
    const li = document.createElement('li');
    li.textContent = `${r.label} — ${r.value}%`;
    ul.append(li);
  });
  return ul;
}

function renderOverview() {
  const wrap = document.createElement('div');
  const hero = document.createElement('div');
  hero.className = 'hero';
  hero.innerHTML = `<h1>Indonesia in numbers</h1>
    <p>Official statistics for the world's fourth most populous country — population, economy,
    regions and living standards, each figure with its source and year.</p>`;
  const grid = document.createElement('div');
  grid.className = 'grid';
  HEADLINE.forEach((item) => grid.append(card(item)));
  const chartBox = document.createElement('div');
  chartBox.append(lineChart(POPULATION_TREND, { unit: 'm' }));
  const note = document.createElement('p');
  note.className = 'src';
  note.textContent = 'Population in millions. Source: World Bank, 2015–2024.';
  chartBox.append(note);
  wrap.append(hero, grid, section('Population growth', chartBox));
  return wrap;
}

function renderPopulation() {
  const wrap = document.createElement('div');
  const intro = document.createElement('p');
  intro.className = 'lede';
  intro.textContent = '283.5 million people (World Bank, 2024), growing about 0.8% a year, with 58.8% living in cities.';
  const donutBox = document.createElement('div');
  donutBox.className = 'split';
  donutBox.append(donutChart(AGE_GROUPS), legend(AGE_GROUPS));
  const facts = document.createElement('div');
  facts.className = 'grid';
  [
    { label: 'Fertility rate', value: '2.13', note: 'births per woman', source: 'World Bank', year: 2023 },
    { label: 'Urban share', value: '58.8%', note: 'of total population', source: 'World Bank', year: 2024 },
    { label: 'Density', value: '149 / km²', note: 'people per square kilometre', source: 'World Bank', year: 2024 },
    { label: 'Provinces', value: '38', note: 'across six island groups', source: 'BPS', year: 2024 },
  ].forEach((item) => facts.append(card(item)));
  wrap.append(intro, section('Age structure (% of population, 2024)', donutBox), facts);
  return wrap;
}

function renderEconomy() {
  const wrap = document.createElement('div');
  const controls = document.createElement('div');
  controls.className = 'controls';
  [3, 6].forEach((n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = n === 6 ? '2019–2024' : '2022–2024';
    b.className = growthYears === n ? 'chip on' : 'chip';
    b.addEventListener('click', () => { growthYears = n; render(); });
    controls.append(b);
  });
  const chartBox = document.createElement('div');
  chartBox.append(controls, barChart(GDP_GROWTH.slice(-growthYears), { unit: '%' }));
  const src = document.createElement('p');
  src.className = 'src';
  src.textContent = 'Annual real GDP growth. Source: BPS, 2019–2024. The 2020 dip is the pandemic year.';
  chartBox.append(src);
  const sectorBox = document.createElement('div');
  sectorBox.className = 'split';
  sectorBox.append(donutChart(SECTORS), legend(SECTORS));
  const facts = document.createElement('div');
  facts.className = 'grid';
  [
    { label: 'Inflation', value: '1.57%', note: 'inside the 2.5% ± 1% target band', source: 'BPS / Bank Indonesia', year: 2024 },
    { label: 'Exports', value: 'US$264.7bn', note: 'goods exports', source: 'BPS', year: 2024 },
    { label: 'Labour force', value: '143.1 million', note: 'people aged 15+', source: 'World Bank', year: 2024 },
    { label: 'Gini index', value: '34.9', note: 'income inequality measure', source: 'World Bank', year: 2024 },
  ].forEach((item) => facts.append(card(item)));
  wrap.append(section('Economic growth', chartBox), section('GDP by sector (% of GDP, 2024)', sectorBox), facts);
  return wrap;
}

function renderRegions() {
  const wrap = document.createElement('div');
  const controls = document.createElement('div');
  controls.className = 'controls';
  [['population', 'By population'], ['share', 'By share'], ['name', 'A–Z']].forEach(([key, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.className = regionSort === key ? 'chip on' : 'chip';
    b.addEventListener('click', () => { regionSort = key; render(); });
    controls.append(b);
  });
  const rows = [...REGIONS].sort((a, b) => (regionSort === 'name' ? a.name.localeCompare(b.name) : b[regionSort] - a[regionSort]));
  const table = document.createElement('table');
  table.className = 'table';
  table.innerHTML = '<thead><tr><th>Island group</th><th>Population (m)</th><th>Share</th><th>Provinces</th><th>Largest provinces</th></tr></thead>';
  const tbody = document.createElement('tbody');
  rows.forEach((r) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.name}</td><td>${r.population.toFixed(1)}</td><td>${r.share.toFixed(1)}%</td><td>${r.provinces}</td><td>${r.note}</td>`;
    tbody.append(tr);
  });
  table.append(tbody);
  const box = document.createElement('div');
  box.append(controls, table);
  const src = document.createElement('p');
  src.className = 'src';
  src.textContent = 'Regional population estimates. Source: BPS, 2024. Java holds more than half the nation on about 7% of its land.';
  box.append(src);
  wrap.append(section('Population by island group', box));
  return wrap;
}

function renderCompare() {
  const wrap = document.createElement('div');
  const controls = document.createElement('div');
  controls.className = 'controls';
  Object.keys(COMPARE).filter((c) => c !== 'Indonesia').forEach((name) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.className = compareCountry === name ? 'chip on' : 'chip';
    b.addEventListener('click', () => { compareCountry = name; render(); });
    controls.append(b);
  });
  const a = COMPARE.Indonesia;
  const b = COMPARE[compareCountry];
  const rows = [
    { label: 'Population (m)', value: a.population, other: b.population },
    { label: 'GDP per capita (US$)', value: a.gdpPerCapita, other: b.gdpPerCapita },
    { label: 'GDP growth (%)', value: a.growth, other: b.growth },
    { label: 'Life expectancy (yrs)', value: a.lifeExpectancy, other: b.lifeExpectancy },
  ];
  const table = document.createElement('table');
  table.className = 'table';
  table.innerHTML = `<thead><tr><th>Indicator</th><th>Indonesia</th><th>${compareCountry}</th></tr></thead>`;
  const tbody = document.createElement('tbody');
  rows.forEach((r) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.label}</td><td>${r.value}</td><td>${r.other}</td>`;
    tbody.append(tr);
  });
  table.append(tbody);
  const box = document.createElement('div');
  box.append(controls, table);
  const src = document.createElement('p');
  src.className = 'src';
  src.textContent = 'Latest available year per indicator, 2023–2024. Source: World Bank World Development Indicators.';
  box.append(src);
  wrap.append(section(`Indonesia vs ${compareCountry}`, box));
  return wrap;
}

function renderSources() {
  const wrap = document.createElement('div');
  const ul = document.createElement('ul');
  ul.className = 'sources';
  SOURCES.forEach((s) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${s.name}</strong><br>${s.detail}`;
    ul.append(li);
  });
  const note = document.createElement('p');
  note.className = 'lede';
  note.textContent = 'Every figure on this site names its source and year next to the number. Figures are the latest published values available when this page was compiled.';
  wrap.append(section('Sources & method', ul), note);
  return wrap;
}

const ROUTES = {
  overview: renderOverview, population: renderPopulation, economy: renderEconomy,
  regions: renderRegions, compare: renderCompare, sources: renderSources,
};

function render() {
  const route = (location.hash.replace('#/', '') || 'overview');
  const fn = ROUTES[route] || renderOverview;
  view.replaceChildren(fn());
  navLinks.forEach((a) => a.classList.toggle('on', a.dataset.route === route));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
render();
