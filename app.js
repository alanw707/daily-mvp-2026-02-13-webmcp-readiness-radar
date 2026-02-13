const form = document.getElementById('scan-form');
const resultCard = document.getElementById('resultCard');
const scoreEl = document.getElementById('score');
const summaryEl = document.getElementById('summary');
const badgeEl = document.getElementById('badge');
const pillarsEl = document.getElementById('pillars');
const actionsEl = document.getElementById('actions');

const siteBoost = {
  saas: { api: 18, data: 16, auth: 14, limits: 14 },
  ecommerce: { api: 12, data: 18, auth: 10, limits: 16 },
  media: { api: 8, data: 20, auth: 6, limits: 10 },
  marketplace: { api: 16, data: 14, auth: 16, limits: 16 }
};

function tier(score) {
  if (score >= 80) return { label: 'Agent-ready', color: '#3ad29f', text: 'You could pilot an agent integration now.' };
  if (score >= 60) return { label: 'Almost there', color: '#f7c84f', text: 'Good baseline. A few core fixes unlock major value.' };
  return { label: 'Needs foundation', color: '#ff6a7a', text: 'Build the core primitives before exposing to agents.' };
}

function calcPillars({ type, api, data, auth, limits, url }) {
  const base = siteBoost[type];
  const u = url.toLowerCase();

  const discoverability = 25 + (data ? base.data : 2) + (u.includes('docs') ? 8 : 0);
  const actionability = 18 + (api ? base.api : 0) + (auth ? 6 : 0);
  const safety = 20 + (auth ? base.auth : 0) + (limits ? base.limits : 0);
  const reliability = 24 + (limits ? 12 : 0) + (api ? 6 : 0);

  return {
    Discoverability: Math.min(100, discoverability),
    Actionability: Math.min(100, actionability),
    Safety: Math.min(100, safety),
    Reliability: Math.min(100, reliability)
  };
}

function recommendations(pillars, flags) {
  const recs = [];
  if (!flags.api) recs.push('Publish a minimal read/write API for one core workflow (start with inventory/profile/order status).');
  if (!flags.data) recs.push('Add schema.org + machine-readable metadata for key entities so agents can parse content deterministically.');
  if (!flags.auth) recs.push('Ship scoped OAuth tokens and consent screens before enabling autonomous actions.');
  if (!flags.limits) recs.push('Add rate limits + per-token quotas to prevent runaway agent loops.');

  const weakest = Object.entries(pillars).sort((a, b) => a[1] - b[1])[0][0];
  recs.push(`Prioritize ${weakest}: ship one measurable improvement this week and re-score.`);
  return recs.slice(0, 4);
}

function renderBars(pillars) {
  pillarsEl.innerHTML = '';
  Object.entries(pillars).forEach(([name, value]) => {
    const row = document.createElement('div');
    row.className = 'pillar';
    row.innerHTML = `
      <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
        <strong>${name}</strong>
        <span>${value}</span>
      </div>
      <div class="bar"><div class="fill" style="width:${value}%"></div></div>
    `;
    pillarsEl.appendChild(row);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const flags = {
    url: document.getElementById('url').value,
    type: document.getElementById('siteType').value,
    api: document.getElementById('hasApi').checked,
    data: document.getElementById('hasStructuredData').checked,
    auth: document.getElementById('hasAuth').checked,
    limits: document.getElementById('hasRateLimits').checked
  };

  const pillars = calcPillars(flags);
  const total = Math.round(Object.values(pillars).reduce((a, b) => a + b, 0) / 4);
  const t = tier(total);

  resultCard.classList.remove('hidden');
  scoreEl.textContent = String(total);
  summaryEl.textContent = t.text;
  badgeEl.textContent = t.label;
  badgeEl.style.background = `${t.color}22`;
  badgeEl.style.border = `1px solid ${t.color}`;

  renderBars(pillars);

  actionsEl.innerHTML = '';
  recommendations(pillars, flags).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    actionsEl.appendChild(li);
  });
});
