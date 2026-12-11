(() => {
  const config = window.STUDIO_CONFIG || {};
  const all = (selector) => document.querySelectorAll(selector);
  const club = config.clubProject || {};
  all('[data-studio-name]').forEach((el) => { el.textContent = config.studioName || 'VibeBuilders'; });
  document.title = `${config.studioName || 'VibeBuilders'} — Websites for brands`;
  all('[data-club-name]').forEach((el) => { el.textContent = club.name || 'The First Rule Club'; });
  all('[data-club-description]').forEach((el) => { el.textContent = club.description || ''; });
  all('[data-club-link]').forEach((el) => { if (club.url) el.href = club.url; });
  const image = document.querySelector('[data-club-desktop]');
  if (image && club.desktopImage) image.src = club.desktopImage;
  (config.developers || []).forEach((person, index) => {
    const name = document.querySelector(`[data-person-name="${index}"]`);
    const role = document.querySelector(`[data-person-role="${index}"]`);
    if (name) name.textContent = person.name || '';
    if (role) role.textContent = person.role || '';
  });
  const whatsapp = (text) => `https://wa.me/${(config.whatsappNumber || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
  all('[data-contact]').forEach((el) => { if (config.whatsappNumber) el.href = whatsapp('Hi VibeBuilders, I’d like to discuss a website for my brand.'); else if (config.email) el.href = `mailto:${config.email}`; else el.href = '#contact'; });
  all('[data-call]').forEach((el) => { if (config.phoneNumber) el.href = `tel:${config.phoneNumber.replace(/[^+\d]/g, '')}`; else el.hidden = true; });
  all('[data-email]').forEach((el) => { if (config.email) { el.hidden = false; el.href = `mailto:${config.email}`; el.textContent = config.email; } });
  const technologies = (config.techStack || []).filter(Boolean);
  if (technologies.length) {
    const section = document.querySelector('.tech');
    const navItem = document.querySelector('[data-stack-nav]');
    section.hidden = false;
    navItem.hidden = false;
    document.querySelector('[data-tech-list]').innerHTML = technologies.map((item) => `<span>${String(item).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</span>`).join('');
  }
  if (config.shareImage) document.querySelector('meta[property="og:image"]').content = config.shareImage;
  if (config.siteUrl) { const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = config.siteUrl; document.head.appendChild(canonical); }
  document.querySelector('#year').textContent = new Date().getFullYear();
  document.querySelector('#proposal-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!config.whatsappNumber) { if (config.email) location.href = `mailto:${config.email}`; return; }
    const data = new FormData(event.currentTarget);
    const lines = ['Hi VibeBuilders, I’d like to discuss a website for my brand.', '', `Name: ${data.get('name')}`, `Project: ${data.get('project')}`];
    if (data.get('brief')) lines.push(`Brief: ${data.get('brief')}`);
    window.open(whatsapp(lines.join('\n')), '_blank', 'noopener,noreferrer');
  });
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); if (open) nav.querySelector('a').focus(); });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); } });
})();
