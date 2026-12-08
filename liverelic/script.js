// ---- Settings -------------------------------------------------------------
// The email the "Get in touch" button opens. Until it's set, the contact
// section shows a reminder instead of a working button.
const CONTACT_EMAIL = '';

// Starting values for the economics calculator. These are assumptions to
// replace with real printer quotes and deal terms.
const DEFAULTS = { price: 12, packs: 1500, cities: 20, sell: 85, venue: 20, cost: 3.5, rights: 15, mkt: true };
const MARKETING_BUDGET = 20000; // launch marketing budget from the launch plan

// ---- Economics calculator ---------------------------------------------------
const $ = id => document.getElementById(id);
const money = n => (n < 0 ? '−' : '') + '$' + Math.round(Math.abs(n)).toLocaleString('en-US');
const money2 = n => '$' + n.toFixed(2);
const FIELDS = {
  price:  v => '$' + v,
  packs:  v => Number(v).toLocaleString('en-US'),
  cities: v => v,
  sell:   v => v + '%',
  venue:  v => v + '%',
  cost:   v => money2(Number(v)),
  rights: v => v + '%',
};

function calc() {
  const v = {}; for (const k in FIELDS) { v[k] = Number($(k).value); $(k + '-o').textContent = FIELDS[k](v[k]); }
  const printed = v.packs * v.cities;
  const sold = Math.round(printed * v.sell / 100);
  const gross = sold * v.price;
  const venue = gross * v.venue / 100;
  const rights = gross * v.rights / 100;
  const prod = printed * v.cost;
  const mkt = $('mkt').checked ? MARKETING_BUDGET : 0;
  const lr = gross - venue - rights - prod - mkt;

  $('o-gross').textContent = money(gross);
  $('o-packs').textContent = `${sold.toLocaleString('en-US')} packs sold of ${printed.toLocaleString('en-US')} printed`;
  $('o-rights').textContent = money(rights);
  $('o-rights-city').textContent = `about ${money(rights / v.cities)} per city`;
  $('l-gross').textContent = money(gross);
  $('l-venue').textContent = money(-venue);
  $('l-rights').textContent = money(-rights);
  $('l-prod').textContent = money(-prod);
  $('l-mkt').textContent = mkt ? money(-mkt) : '$0';
  $('l-lr').textContent = money(lr);
  $('l-lr').classList.toggle('neg', lr < 0);

  // where one sold pack's money goes (production spread over packs actually sold)
  const per = [
    { k: 'Venue and merch', v: venue / Math.max(sold, 1), c: '#cfcfca' },
    { k: 'Artist and label', v: rights / Math.max(sold, 1), c: '#D4AF37' },
    { k: 'Production', v: prod / Math.max(sold, 1), c: '#6b6a64' },
    { k: 'Marketing', v: mkt / Math.max(sold, 1), c: '#a9a69c' },
  ];
  const rest = v.price - per.reduce((s, p) => s + p.v, 0);
  per.push({ k: 'LiveRelic', v: Math.max(rest, 0), c: '#111' });
  const total = per.reduce((s, p) => s + p.v, 0) || 1;
  $('split').innerHTML = per.map(p => `<span style="flex:${p.v / total};background:${p.c}"></span>`).join('');
  $('legend').innerHTML = per.map(p => `<li><i style="background:${p.c}"></i>${p.k} <b>${money2(p.v)}</b></li>`).join('')
    + (rest < 0 ? `<li class="warn">Costs exceed the pack price by ${money2(-rest)}</li>` : '');
}
function reset() { for (const k in FIELDS) $(k).value = DEFAULTS[k]; $('mkt').checked = DEFAULTS.mkt; calc(); }
$('calc').addEventListener('input', calc);
$('reset').addEventListener('click', reset);
calc();

// ---- Contact ----------------------------------------------------------------
if (CONTACT_EMAIL) {
  $('contact-btn').href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('LiveRelic tour collection');
  $('contact-line').textContent = CONTACT_EMAIL;
} else {
  $('contact-btn').hidden = true;
  $('contact-line').textContent = '[Add your contact email in script.js]';
}

// ---- Reading progress bar -----------------------------------------------------
const bar = $('progress');
addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
}, { passive: true });

$('year').textContent = new Date().getFullYear();
