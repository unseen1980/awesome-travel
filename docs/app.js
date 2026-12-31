/* Awesome Travel Explorer — vanilla JS, no dependencies. */
const $ = (sel) => document.querySelector(sel);

const state = { q: '', section: null, tags: new Set(), sort: 'name' };
let catalog = [];
const favs = new Set(JSON.parse(localStorage.getItem('at-favs') || '[]'));

// ---------- theme ----------
$('#themeToggle').addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('#themeToggle').textContent = dark ? '☀️ Light mode' : '🌙 Dark mode';
});
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.dataset.theme = 'dark';
  $('#themeToggle').textContent = '☀️ Light mode';
}

// ---------- explorer ----------
function syncHash() {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.section) p.set('section', state.section);
  if (state.tags.size) p.set('tags', [...state.tags].join(','));
  history.replaceState(null, '', p.toString() ? `#${p}` : location.pathname);
}

function renderChips() {
  const sections = [...new Set(catalog.map((e) => e.section))].sort();
  $('#sectionChips').innerHTML = `<button class="chip" data-section="" aria-pressed="${!state.section}">All categories</button>` +
    sections.map((s) => `<button class="chip" data-section="${s}" aria-pressed="${state.section === s}">${s}</button>`).join('');
  $('#sectionChips').querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
    state.section = b.dataset.section || null;
    renderChips(); render();
  }));
  const allTags = [...new Set(catalog.flatMap((e) => e.tags))].sort();
  $('#tagChips').innerHTML = allTags.map((t) => `<button class="chip" data-tag="${t}" aria-pressed="${state.tags.has(t)}">${t}</button>`).join('');
  $('#tagChips').querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
    state.tags.has(b.dataset.tag) ? state.tags.delete(b.dataset.tag) : state.tags.add(b.dataset.tag);
    renderChips(); render();
  }));
}

function filtered() {
  const needle = state.q.trim().toLowerCase();
  let out = catalog.filter((e) =>
    (!state.section || e.section === state.section) &&
    (!needle || (e.name + ' ' + e.description).toLowerCase().includes(needle)) &&
    [...state.tags].every((t) => e.tags.includes(t)));
  out.sort(state.sort === 'name'
    ? (a, b) => a.name.localeCompare(b.name)
    : (a, b) => a.section.localeCompare(b.section) || a.name.localeCompare(b.name));
  return out;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function render() {
  const out = filtered();
  $('#resultCount').textContent = `Showing ${out.length} of ${catalog.length} resources`;
  $('#empty').hidden = out.length > 0;
  $('#results').innerHTML = out.map((e) => `
    <article class="card">
      <h3>${escapeHtml(e.name)}</h3>
      <p>${escapeHtml(e.description)}</p>
      <div class="meta">
        <span class="tag section-tag">${escapeHtml(e.section)}</span>
        ${e.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div class="actions">
        <a href="${e.url}" target="_blank" rel="noopener">Go! ↗</a>
        <button class="fav" type="button" data-url="${e.url}" aria-pressed="${favs.has(e.url)}" title="Bookmark">${favs.has(e.url) ? '⭐' : '☆'}</button>
      </div>
    </article>`).join('');
  $('#results').querySelectorAll('.fav').forEach((b) => b.addEventListener('click', () => {
    favs.has(b.dataset.url) ? favs.delete(b.dataset.url) : favs.add(b.dataset.url);
    localStorage.setItem('at-favs', JSON.stringify([...favs]));
    render();
  }));
  syncHash();
}

async function initExplorer() {
  const params = new URLSearchParams(location.hash.slice(1));
  state.q = params.get('q') || '';
  state.section = params.get('section') || null;
  if (params.get('tags')) state.tags = new Set(params.get('tags').split(','));
  $('#search').value = state.q;
  catalog = await (await fetch('data/catalog.json')).json();
  $('#heroStats').innerHTML = `
    <div class="stat"><b>${catalog.length}</b>resources</div>
    <div class="stat"><b>${new Set(catalog.map((e) => e.section)).size}</b>categories</div>
    <div class="stat"><b>${catalog.filter((e) => e.tags.includes('free')).length}</b>free entries</div>
    <div class="stat"><b>${catalog.filter((e) => e.tags.includes('no-key')).length}</b>no-key APIs</div>`;
  $('#search').addEventListener('input', (ev) => { state.q = ev.target.value; render(); });
  $('#sort').addEventListener('change', (ev) => { state.sort = ev.target.value; render(); });
  renderChips(); render();
}

// ---------- recipe builder ----------
const RECIPES = [
  { type: '✈️ Flight search', picks: [
    { name: 'Amadeus', why: 'The go-to flight-search API: search, pricing and availability with a free developer tier.', snippet: 'fetch("https://api.amadeus.com/v1/shopping/flight-offers?originLocationCode=ATH&destinationLocationCode=LHR", { headers: { Authorization: "Bearer $TOKEN" } })' },
    { name: 'Rome2rio', why: 'Multimodal routes — not just flights, but trains, buses and ferries between any two places.', snippet: 'GET https://www.rome2rio.com/api/v1/transports?from=ATH&to=LHR' },
    { name: 'Aviation Edge', why: 'Flight status and timetables, so your app can show live arrivals and delays.', snippet: 'GET https://aviation-edge.com/v1/flights?iataCode=LHR' },
  ]},
  { type: '🏨 Hotel & stay booking', picks: [
    { name: 'Amadeus', why: 'Hotel offers API: search, pricing and availability alongside flights.', snippet: 'GET https://api.amadeus.com/v2/shopping/hotel-offers?cityCode=ATH' },
    { name: 'StayAndLift', why: 'Short-term rental scorecard — quality and availability data for stay apps.', snippet: 'See https://stayandlift.com for the scorecard API' },
  ]},
  { type: '🗺️ Trip planner & maps', picks: [
    { name: 'OpenStreetMap', why: 'Free, open map data — perfect base layer for itineraries and POI overlays.', snippet: '<link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css">' },
    { name: 'Rome2rio', why: 'Answers \"how do I get from A to B?\" with every transport mode and cost.', snippet: 'GET https://www.rome2rio.com/api/v1/transports?from=ATH&to=SKG' },
    { name: 'Geonames', why: 'Searchable gazetteer of place names, useful for autocomplete and geocoding.', snippet: 'GET https://secure.geonames.org/searchJSON?q=thessaloniki' },
  ]},
  { type: '🛂 Visa & entry checker', picks: [
    { name: 'Visa', why: 'Entry requirements by nationality and destination — the core of a visa checker.', snippet: 'GET https://visa-api.example/v1/requirements?nationality=GR&destination=TH' },
    { name: 'StayAndLift', why: 'Scorecard data to rank destinations and stays for travellers.', snippet: 'See https://stayandlift.com' },
  ]},
  { type: '💶 Currency & budget', picks: [
    { name: 'Currency', why: 'Live exchange rates to convert prices in your planner.', snippet: 'GET https://api.exchangerate-api.com/v4/latest/EUR' },
    { name: 'Rome2rio', why: 'Cost estimates per journey leg, so budgets include transport too.', snippet: 'GET https://www.rome2rio.com/api/v1/transports?from=ATH&to=SKG' },
  ]},
];
const FEATURE_EXTRAS = {
  maps: { name: 'OpenStreetMap', why: 'Add a map view to any feature.', snippet: 'Leaflet + OSM tiles, no key needed.' },
  photos: { name: 'Unsplash', why: 'Free stock photos for destination cards.', snippet: 'GET https://api.unsplash.com/search/photos?query=greece' },
  geolocation: { name: 'Geonames', why: 'Reverse-geocode coordinates into friendly place names.', snippet: 'GET https://secure.geonames.org/findNearby?lat=37.97&lng=23.72' },
};

function findEntry(name) {
  return catalog.find((e) => e.name.toLowerCase().includes(name.toLowerCase()));
}

function renderWizard() {
  const appTypes = RECIPES.map((r) => r.type);
  $('#wizard').innerHTML = `
    <div class="step"><h3>1. What are you building?</h3><div class="options" id="wizardTypes">
      ${appTypes.map((t) => `<button class="chip" data-type="${t}" aria-pressed="false">${t}</button>`).join('')}
    </div></div>
    <div class="step"><h3>2. Add features</h3><div class="options" id="wizardFeatures">
      ${Object.keys(FEATURE_EXTRAS).map((f) => `<button class="chip" data-feature="${f}" aria-pressed="false">${f}</button>`).join('')}
    </div></div>
    <div id="wizardResult"></div>`;
  let type = null; const features = new Set();
  $('#wizardTypes').querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
    type = b.dataset.type;
    $('#wizardTypes').querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    showRecipe();
  }));
  $('#wizardFeatures').querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
    features.has(b.dataset.feature) ? features.delete(b.dataset.feature) : features.add(b.dataset.feature);
    b.setAttribute('aria-pressed', features.has(b.dataset.feature) ? 'true' : 'false');
    showRecipe();
  }));
  function showRecipe() {
    if (!type) { $('#wizardResult').innerHTML = ''; return; }
    const recipe = RECIPES.find((r) => r.type === type);
    const items = [...recipe.picks, ...[...features].map((f) => FEATURE_EXTRAS[f])];
    const seen = new Set(); const rows = [];
    for (const pick of items) {
      if (seen.has(pick.name)) continue; seen.add(pick.name);
      const entry = findEntry(pick.name);
      rows.push(`<li><strong>${pick.name}</strong>${entry ? ` <span class="tag section-tag">${entry.section}</span>` : ''} — ${pick.why}
        <pre>${pick.snippet}</pre>${entry ? `<a href="${entry.url}" target="_blank" rel="noopener">Go! ↗</a>` : ''}</li>`);
    }
    $('#wizardResult').innerHTML = `<div class="recipe"><h3>Your stack for \"${type}\"</h3><ul>${rows.join('')}</ul>
      <p>Want to browse the whole list? <a href="#explorer">Open the Explorer ↑</a> and filter by tag.</p></div>`;
  }
}

// ---------- data playground ----------
const TABS = [
  { id: 'airport', label: '✈️ Airport by IATA', placeholder: 'e.g. LHR', fetch: 'data/airports_by_IATA.json', run: (data, q) => data[q.toUpperCase()] ? { code: q.toUpperCase(), ...data[q.toUpperCase()] } : null },
  { id: 'airline', label: '🛫 Airline', placeholder: 'name, IATA or ICAO (e.g. BA)', fetch: 'data/airlines.json', run: (data, q) => {
    const needle = q.trim().toLowerCase();
    const matches = data.filter((a) => [a.iata, a.icao].some((code) => code?.toLowerCase() === needle));
    return matches.find((a) => a.is_active) || matches[0] || data.find((a) => a.name.toLowerCase().includes(needle)) || null;
  }},
  { id: 'plane', label: '🛩️ Aircraft by code', placeholder: 'e.g. 738', fetch: 'data/planes.json', run: (data, q) => data.find((p) => p.code === q.trim().toUpperCase()) || null },
  { id: 'country', label: '🌍 Country in 14 languages', placeholder: 'English name (e.g. Greece)', fetch: 'data/countries.json', run: (data, q) => data.find((c) => c.en.toLowerCase() === q.trim().toLowerCase()) || null },
];
const datasetCache = {};
async function loadDataset(url) {
  if (!datasetCache[url]) datasetCache[url] = await (await fetch(url)).json();
  return datasetCache[url];
}

function renderPlayground() {
  $('#playTabs').innerHTML = TABS.map((t, i) => `<button class="chip" data-tab="${t.id}" aria-pressed="${i === 0}">${t.label}</button>`).join('');
  $('#playTabs').querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
    $('#playTabs').querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    showPlayTab(b.dataset.tab);
  }));
  const routesBtn = document.createElement('button');
  routesBtn.className = 'chip'; routesBtn.dataset.tab = 'routes'; routesBtn.textContent = 'Nonstop routes';
  routesBtn.setAttribute('aria-pressed', 'false');
  routesBtn.addEventListener('click', () => {
    $('#playTabs').querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === routesBtn ? 'true' : 'false'));
    showRoutes();
  });
  $('#playTabs').appendChild(routesBtn);
  showPlayTab('airport');
}

function showPlayTab(id) {
  const tab = TABS.find((t) => t.id === id);
  $('#playPanel').innerHTML = `<form id="playForm"><input id="playInput" placeholder="${tab.placeholder}" required>
    <button type="submit">Look up</button></form><div class="result" id="playResult"></div>`;
  $('#playForm').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const q = $('#playInput').value.trim();
    const result = $('#playResult');
    $('#playResult').textContent = 'Loading…';
    const data = await loadDataset(tab.fetch);
    if (!result.isConnected) return;
    const hit = tab.run(data, q);
    if (!hit) { $('#playResult').innerHTML = `<p>No match for \"${escapeHtml(q)}\".</p>`; return; }
    if (tab.id === 'country') {
      $('#playResult').innerHTML = `<p><strong>${escapeHtml(hit.en)}</strong>${hit.tel ? ' (calling code +' + hit.tel + ')' : ''}</p><div class="country-grid">` +
        Object.entries(hit).filter(([k]) => k !== 'tel').map(([lang, name]) => `<div><strong>${lang.toUpperCase()}</strong><br>${escapeHtml(name)}</div>`).join('') + `</div>`;
    } else {
      $('#playResult').innerHTML = `<pre>${escapeHtml(JSON.stringify(hit, null, 2))}</pre>`;
    }
  });
}

async function renderDates() {
  const list = $('#datasetDates');
  try {
    const datasets = await loadDataset('data/datasets.json');
    const names = { nonstop: 'Nonstop pairs', routes: 'Historical airline routes', countryDetails: 'Country details', ip: 'IPv4 ranges' };
    for (const [key, info] of Object.entries(datasets)) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = info.source;
      link.textContent = names[key] || key[0].toUpperCase() + key.slice(1);
      row.append(link, ' · ' + info.count.toLocaleString() + ' · ' +
        (info.asOf ? 'As of ' + info.asOf : 'Updated ' + info.updated) + ' · ' + info.license);
      list.append(row);
    }
  } catch {
    list.textContent = 'Dates are unavailable. See the data notes below.';
  }
}

function showRoutes() {
  $('#playPanel').innerHTML = `<form id="routeForm">
    <input id="fromInput" aria-label="Departure IATA" placeholder="From (e.g. LHR)" pattern="[a-zA-Z]{3}" required>
    <input id="toInput" aria-label="Arrival IATA" placeholder="To (e.g. JFK)" pattern="[a-zA-Z]{3}" required>
    <button type="submit">Check nonstop routes</button></form>
    <div class="result" id="routeResult" aria-live="polite"></div>
    <p><a href="https://whatflieswhere.com/data/routes">WhatFliesWhere</a> ·
    <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a> · Noncommercial use only.
    Converted to JSON with shorter field names and coordinates removed.</p>
    <details><summary>Historical airline records (July 2016)</summary>
    <p>These records do not indicate current service. <a href="data/routes.json">Download the archive</a></p></details>`;
  const result = $('#routeResult');
  $('#routeForm').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const from = $('#fromInput').value.toUpperCase(), to = $('#toInput').value.toUpperCase();
    result.textContent = 'Checking the route snapshot…';
    try {
      const { data, asOf } = await loadDataset('data/nonstop.json');
      const hit = data.find((r) => r.from === from && r.to === to);
      result.textContent = hit
        ? `${from} → ${to} · ${hit.distance_km.toLocaleString()} km. Listed in the ${asOf} snapshot. Includes upcoming services. Check dates with the airline.`
        : `${from} → ${to} was absent from the ${asOf} snapshot. Seasonal routes may be missing.`;
    } catch {
      result.textContent = 'Could not load the route snapshot. Please try again.';
    }
  });
}

initExplorer().then(() => { renderWizard(); renderPlayground(); renderDates(); });
