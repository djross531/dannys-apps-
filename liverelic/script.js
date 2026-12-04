// ---- Settings -------------------------------------------------------------
// To collect real sign-ups, paste a form endpoint here (for example a free
// Formspree form: https://formspree.io/f/xxxxxxx). Until then the form only
// shows a "sign-ups open soon" message and saves nothing.
const WAITLIST_ENDPOINT = '';

// Example tour for the 1/1 tracker. Replace with real cities and dates once a
// tour is announced. status: 'found' | 'out' (show happened, 1/1 not found yet)
// | 'soon' (show hasn't happened yet).
const TOUR = [
  { city: 'Los Angeles', venue: 'Example Arena', date: 'Night 1', status: 'found' },
  { city: 'San Diego',   venue: 'Example Arena', date: 'Night 2', status: 'found' },
  { city: 'Phoenix',     venue: 'Example Arena', date: 'Night 3', status: 'out' },
  { city: 'Dallas',      venue: 'Example Arena', date: 'Night 4', status: 'found' },
  { city: 'Houston',     venue: 'Example Arena', date: 'Night 5', status: 'out' },
  { city: 'San Antonio', venue: 'Example Arena', date: 'Night 6', status: 'soon' },
  { city: 'Chicago',     venue: 'Example Arena', date: 'Night 7', status: 'soon' },
  { city: 'Atlanta',     venue: 'Example Arena', date: 'Night 8', status: 'soon' },
  { city: 'Miami',       venue: 'Example Arena', date: 'Night 9', status: 'soon' },
  { city: 'New York',    venue: 'Example Arena', date: 'Night 10', status: 'soon' },
];

// ---- 1/1 tracker ------------------------------------------------------------
const LABELS = { found: '1/1 found', out: 'Still out there', soon: 'Show coming up' };

function renderTracker(filter) {
  const list = document.getElementById('tracker');
  list.innerHTML = '';
  TOUR.filter(s => filter === 'all' || (filter === 'out' ? s.status !== 'found' : s.status === filter))
    .forEach(s => {
      const li = document.createElement('li');
      li.innerHTML = `<div><div class="city"></div><div class="date"></div></div><span class="status status-${s.status}"></span>`;
      li.querySelector('.city').textContent = s.city;
      li.querySelector('.date').textContent = `${s.venue} · ${s.date}`;
      li.querySelector('.status').textContent = LABELS[s.status];
      list.appendChild(li);
    });
}

document.getElementById('found').textContent = TOUR.filter(s => s.status === 'found').length;
document.getElementById('total').textContent = TOUR.length;
renderTracker('all');

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('is-on');
    btn.setAttribute('aria-pressed', 'true');
    renderTracker(btn.dataset.filter);
  });
});

// ---- Waitlist form ----------------------------------------------------------
const form = document.getElementById('waitlist-form');
const msg = document.getElementById('form-msg');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const email = form.email.value.trim();
  msg.classList.remove('err');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Please enter a valid email address.';
    msg.classList.add('err');
    return;
  }
  if (!WAITLIST_ENDPOINT) {
    msg.textContent = 'Sign-ups open soon. Check back here for the first announcement.';
    return;
  }
  try {
    const res = await fetch(WAITLIST_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, role: form.role.value }),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    msg.textContent = 'You’re on the list. We’ll be in touch before the first drop.';
  } catch {
    msg.textContent = 'Something went wrong. Please try again in a moment.';
    msg.classList.add('err');
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
