(() => {
  const config = window.STUDIO_CONFIG || {};
  const all = (selector) => document.querySelectorAll(selector);
  const club = config.clubProject || {};
  const app = config.appProject || {};
  all('[data-studio-name]').forEach((el) => { el.textContent = config.studioName || 'VibeBuilders'; });
  document.title = `${config.studioName || 'VibeBuilders'} - We build websites for brands.`;
  all('[data-club-name]').forEach((el) => { el.textContent = club.name || 'The First Rule Club'; });
  all('[data-club-description]').forEach((el) => { el.textContent = club.description || ''; });
  all('[data-club-built]').forEach((el) => { el.textContent = club.whatBuilt || ''; });
  const setImage = (selector, source) => { if (!source) return; all(selector).forEach((img) => { img.src = source; img.addEventListener('load', () => { img.closest('.browser-window, .mobile-screen, .hero-project')?.classList.add('has-image'); }); }); };
  setImage('[data-club-hero]', club.desktopImage); setImage('[data-club-desktop]', club.desktopImage); setImage('[data-club-mobile]', club.mobileImage);
  if (club.desktopImage && club.mobileImage) { const caption = document.querySelector('[data-preview-caption]'); if (caption) caption.hidden = true; }
  const setLink = (selector, url) => all(selector).forEach((el) => { if (url) el.href = url; });
  setLink('[data-club-link]', club.url);
  if (app.enabled && (app.name || app.description || app.image || app.url)) { const card = document.querySelector('[data-app-project]'); card.hidden = false; all('[data-app-name]').forEach((el) => { el.textContent = app.name || 'Mobile app'; }); all('[data-app-description]').forEach((el) => { el.textContent = app.description || ''; }); setImage('[data-app-image]', app.image); setLink('[data-app-link]', app.url); }
  (config.developers || []).forEach((person, index) => { const name = document.querySelector(`[data-developer-name="${index}"]`); const role = document.querySelector(`[data-developer-role="${index}"]`); const intro = document.querySelector(`[data-developer-intro="${index}"]`); if (name) name.textContent = person.name || ''; if (role) role.textContent = person.role || ''; if (intro) intro.textContent = person.intro || ''; });
  const message = encodeURIComponent("Hi VibeBuilders, I\u2019d like to discuss a website for my brand.");
  all('[data-contact]').forEach((el) => { if (config.whatsappNumber) el.href = `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${message}`; else if (config.email) el.href = `mailto:${config.email}?subject=Website enquiry&body=${message}`; else el.href = '#contact'; });
  all('[data-call]').forEach((el) => { if (config.phoneNumber) el.href = `tel:${config.phoneNumber.replace(/[^+\d]/g, '')}`; else el.hidden = true; });
  all('[data-email]').forEach((el) => { if (config.email) { el.hidden = false; el.href = `mailto:${config.email}`; el.textContent = config.email; } });
  if (config.shareImage) document.querySelector('meta[property="og:image"]').content = config.shareImage;
  if (config.siteUrl) { const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = config.siteUrl; document.head.appendChild(canonical); }
  document.querySelector('#year').textContent = new Date().getFullYear();
  const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('#site-nav');
  toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); if (open) nav.querySelector('a').focus(); });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); } });
})();
