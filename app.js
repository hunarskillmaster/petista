const icons = {
  home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',
  pet: '<path d="M8 14c-2-1-4-3-3-6 1-2 3-2 4-1"/><path d="M16 14c2-1 4-3 3-6-1-2-3-2-4-1"/><path d="M12 7c-3 0-6 3-6 7 0 5 3 7 6 7s6-2 6-7c0-4-3-7-6-7Z"/><path d="M12 11v7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  health: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="M7 12h3l1-3 2 6 1-3h3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  wallet: '<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M16 12h5"/><circle cx="16" cy="12" r="1"/>'
};

const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.spark}</svg>`;

const ownerLanding = `
<section class="hero">
  <div class="hero-inner">
    <div>
      <p class="eyebrow">One calm place for every paw</p>
      <h1>Care for them.<br>Feel at ease.</h1>
      <p class="lead">PETISTA brings your pet's health, routines and trusted care professionals together — so more of every day is for the moments that matter.</p>
      <div class="hero-actions">
        <button class="petista-liquid-button" type="button" data-action="open-owner">Explore your dashboard</button>
        <button class="petista-liquid-button button-secondary" type="button" data-action="open-provider">I am a provider</button>
      </div>
      <div class="trust-row">
        <span>${icon('check')} Private and secure</span>
        <span>${icon('check')} Trusted local care</span>
      </div>
    </div>
    <div class="hero-visual" aria-label="A happy dog outdoors">
      <div class="hero-photo" role="img" aria-label="Golden retriever enjoying the outdoors"></div>
      <div class="floating-card top"><span class="float-icon">${icon('health')}</span><div><strong>All healthy</strong><small>Next check-in in 12 days</small></div></div>
      <div class="floating-card bottom"><span class="float-icon">${icon('calendar')}</span><div><strong>Morning walk</strong><small>Completed at 8:30 AM</small></div></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="section-kicker">
    <div><p class="eyebrow">Designed around real life</p><h2>Everything connected,<br>nothing complicated.</h2></div>
    <p>From a simple daily routine to an unexpected health question, PETISTA keeps the right information close and the right people within reach.</p>
  </div>
  <div class="feature-grid">
    <article class="feature-card"><span class="icon-shell">${icon('pet')}</span><h3>Know every detail</h3><p>One clear profile for each pet, with health records, preferences and the little details that make them feel understood.</p></article>
    <article class="feature-card"><span class="icon-shell">${icon('calendar')}</span><h3>Stay gently on track</h3><p>Thoughtful reminders for medication, meals, walks and appointments — never a noisy stream of notifications.</p></article>
    <article class="feature-card"><span class="icon-shell">${icon('search')}</span><h3>Find care you trust</h3><p>Discover verified local professionals, compare services and book in a few calm, considered steps.</p></article>
  </div>
</section>`;

const ownerDashboard = `
<div class="app-shell"><div class="dashboard">
  ${sideNav('Owner', 'Sofia & Milo', 'owner')}
  <main class="dashboard-main">
    <header class="dashboard-heading"><div><p class="eyebrow">Tuesday, 30 December</p><h1>Good morning, Sofia</h1><p>Here’s what Milo needs today.</p></div><button class="petista-liquid-button" type="button" data-action="toast" data-message="Care routine opened">Add care activity</button></header>
    <section class="stat-grid" aria-label="Pet overview">
      ${statCard('Health score', '92%', 'Up 3% this month')}
      ${statCard('Care streak', '12 days', 'Keep it going')}
      ${statCard('Next visit', '12 Jan', 'Wellness check')}
      ${statCard('Saved services', '8', '3 nearby')}
    </section>
    <div class="dashboard-grid">
      <section class="panel"><div class="panel-header"><h2>Today’s care</h2><button type="button" data-action="toast" data-message="Care routines are all caught up">View routines</button></div>
        ${careItem('Morning walk', '30 min · Completed', 'clock', true)}
        ${careItem('Breakfast', 'Milo’s usual · 8:00 AM', 'pet', true)}
        ${careItem('Joint supplement', 'One tablet · 6:00 PM', 'health', false)}
      </section>
      <section class="panel"><div class="panel-header"><h2>Upcoming</h2><button type="button" data-action="toast" data-message="Calendar opened">View calendar</button></div>
        ${appointment('09:30', 'Dental wellness', 'Dr. Lena · 12 January')}
        ${appointment('14:00', 'Grooming', 'The Gentle Paw · 18 January')}
      </section>
    </div>
  </main>
</div></div>`;

const providerDashboard = `
<div class="app-shell"><div class="dashboard">
  ${sideNav('Provider', 'The Gentle Paw', 'provider')}
  <main class="dashboard-main">
    <header class="dashboard-heading"><div><p class="eyebrow">Tuesday, 30 December</p><h1>Good morning, Lena</h1><p>You have 6 appointments and 2 booking requests today.</p></div><button class="petista-liquid-button" type="button" data-action="toast" data-message="Availability updated">Update availability</button></header>
    <section class="stat-grid" aria-label="Business overview">
      ${statCard('Today', '6 visits', '2 remaining')}
      ${statCard('Pending', '2 requests', 'Needs review')}
      ${statCard('This month', '€4,820', '12% above plan')}
      ${statCard('Rating', '4.9', 'From 184 reviews')}
    </section>
    <div class="dashboard-grid">
      <section class="panel"><div class="panel-header"><h2>Today’s appointments</h2><button type="button" data-action="toast" data-message="Full calendar opened">View calendar</button></div>
        ${appointment('09:30', 'Milo · Wellness exam', 'Sofia Martinez', 'Confirmed')}
        ${appointment('11:00', 'Poppy · Grooming', 'Jamie Chen', 'Confirmed')}
        ${appointment('13:30', 'Biscuit · Nail care', 'Owen Reed', 'Pending')}
      </section>
      <section class="panel"><div class="panel-header"><h2>Pending requests</h2><button type="button" data-action="toast" data-message="All requests loaded">View all</button></div>
        ${careItem('Luna · Boarding', 'Dec 31 – Jan 3', 'pet', false)}
        ${careItem('Max · Day care', 'Tomorrow at 9:00', 'clock', false)}
      </section>
    </div>
  </main>
</div></div>`;

function sideNav(label, name, type) {
  const items = type === 'owner'
    ? [['home','Home'],['pet','My pets'],['health','Health'],['calendar','Care routines'],['search','Find services'],['bell','Bookings']]
    : [['home','Overview'],['calendar','Bookings'],['search','Services'],['pet','Customers'],['wallet','Earnings'],['bell','Notifications']];
  return `<aside class="side-nav"><div class="side-profile"><span class="avatar">${name[0]}</span><div><strong>${name}</strong><small>${label} workspace</small></div></div><nav class="side-links" aria-label="${label} navigation">${items.map((item,i)=>`<a class="side-link ${i===0?'active':''}" href="#${type}" data-toast="${item[1]}">${icon(item[0])}<span>${item[1]}</span></a>`).join('')}</nav></aside>`;
}
function statCard(label,value,note){ return `<article class="stat-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`; }
function appointment(time,title,meta,status){ return `<div class="appointment"><div class="time">${time}</div><div><strong>${title}</strong><small>${meta}</small></div><span class="status ${status==='Pending'?'warning':''}">${status || 'Upcoming'}</span></div>`; }
function careItem(title,meta,ic,on){ return `<div class="care-item"><div><span class="mini-icon">${icon(ic)}</span><span><strong>${title}</strong><small>${meta}</small></span></div><button class="toggle ${on?'on':''}" type="button" role="switch" aria-checked="${on}" aria-label="Toggle ${title}"><span></span></button></div>`; }

const root = document.querySelector('#view-root');
const popover = document.querySelector('.glass-popover');
const backdrop = document.querySelector('.popover-backdrop');
const toast = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function closeMenu() { popover.hidden = true; backdrop.hidden = true; }
function openMenu() { popover.hidden = false; backdrop.hidden = false; popover.querySelector('a').focus(); }
function setActiveRoute(route) {
  document.querySelectorAll('[data-route]').forEach(link => link.classList.toggle('active', link.dataset.route === route));
}
function render(route) {
  closeMenu();
  const target = route === 'owner' ? ownerDashboard : route === 'provider' ? providerDashboard : ownerLanding;
  root.innerHTML = target;
  setActiveRoute(route === 'owner' ? 'home' : route === 'provider' ? 'provider' : 'home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]');
  const route = event.target.closest('[data-route]');
  const sideLink = event.target.closest('[data-toast]');
  if (sideLink) { event.preventDefault(); showToast(`${sideLink.dataset.toast} selected`); }
  if (route) { event.preventDefault(); render(route.dataset.route === 'provider' ? 'provider' : 'home'); }
  if (action?.dataset.action === 'open-owner') { render('owner'); }
  if (action?.dataset.action === 'open-provider') { render('provider'); }
  if (action?.dataset.action === 'open-menu') openMenu();
  if (action?.dataset.action === 'close-menu') closeMenu();
  if (action?.dataset.action === 'toast') showToast(action.dataset.message);
  if (action?.dataset.action === 'open-owner' || action?.dataset.action === 'open-provider') closeMenu();
  const toggle = event.target.closest('.toggle');
  if (toggle) {
    const on = toggle.classList.toggle('on');
    toggle.setAttribute('aria-checked', String(on));
  }
});
backdrop.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

const route = location.hash.replace('#','');
render(route === 'owner' ? 'owner' : route === 'provider' ? 'provider' : 'home');
