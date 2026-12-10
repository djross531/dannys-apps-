// ---- Settings -------------------------------------------------------------
// The email the "Get in touch" button opens. Until it's set, the contact
// section shows a reminder instead of a working button.
const CONTACT_EMAIL = '';

// Economics: tour size sliders. Fixed planning assumptions live here.
const DEFAULTS = { shows: 30, packs: 1000 };
const PACK_PRICE = 15;          // every show sells out
const COST_PER_PACK = 3.40;
const FIRST_TOUR_SETUP = 47000;
const LATER_TOUR_SETUP = 31000;

// ---- Economics ----------------------------------------------------------------
const $ = id => document.getElementById(id);
const num = n => Math.round(n).toLocaleString('en-US');
function money(n) {
  if (n >= 1e6) return '$' + (Math.round(n / 1e4) / 100).toString() + 'M'; // e.g. $1.8M, $2.25M
  return '$' + num(n);
}

function calc() {
  const shows = Number($('shows').value), perShow = Number($('packs').value);
  $('shows-o').textContent = num(shows);
  $('packs-o').textContent = num(perShow);

  const packs = shows * perShow;
  const grossSales = packs * PACK_PRICE;
  const firstTourCost = packs * COST_PER_PACK + FIRST_TOUR_SETUP;
  const laterTourCost = packs * COST_PER_PACK + LATER_TOUR_SETUP;
  const fourTourCost = firstTourCost + 3 * laterTourCost;
  const fourTourGross = grossSales * 4;

  $('o-packs').textContent = num(packs) + ' packs';
  $('o-first-cost').textContent = money(firstTourCost);
  $('o-gross').textContent = money(grossSales);
  $('o-later-cost').textContent = money(laterTourCost);
  $('o-later-gross').textContent = money(grossSales);
  $('o-four-cost').textContent = money(fourTourCost);
  $('o-four-gross').textContent = money(fourTourGross);
}
$('calc').addEventListener('input', calc);
$('reset').addEventListener('click', () => { $('shows').value = DEFAULTS.shows; $('packs').value = DEFAULTS.packs; calc(); });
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
