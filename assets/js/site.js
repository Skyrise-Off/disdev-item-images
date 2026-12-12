// Every page: theme switch, category icons in the sidebar and breadcrumbs, floating "back to top" button.
(() => {
  const root = document.documentElement;
  const sprite = document.querySelector('script[src*="/assets/js/site.js"]').src.replace(/js\/site\.js.*$/, 'icons/sprite.svg');

  // ---- Theme (dark by default, saved in localStorage; the head script applies it before the first paint) ----
  const toggles = document.querySelectorAll('.theme-toggle');
  const sync = () => toggles.forEach((t) => t.setAttribute('aria-pressed', String(root.classList.contains('theme-light'))));
  sync();
  toggles.forEach((t) => t.addEventListener('click', () => {
    const light = !root.classList.contains('theme-light');
    root.classList.toggle('theme-light', light);
    window.jtd.setTheme(light ? 'light' : 'dark');
    try { localStorage.setItem('dd-theme', light ? 'light' : 'dark'); } catch (e) { /* private mode */ }
    sync();
  }));

  // ---- Category icons in front of the sidebar and breadcrumb links (ids = last part of the address) ----
  const ICONS = new Set(['keys', 'car', 'motorcycle', 'boat', 'aircraft', 'generic', 'drugs', 'weed', 'cocaine', 'meth', 'lab-supplies',
    'packaging', 'tools', 'electronics', 'valuables', 'ammo-forensics', 'all']);
  const iconFor = (href) => {
    const parts = new URL(href, location.href).pathname.split('/').filter(Boolean);
    const last = parts[parts.length - 1];
    return ICONS.has(last) ? last : parts.length <= 2 ? 'home' : null;
  };
  document.querySelectorAll('.site-nav .nav-list-link, .breadcrumb-nav-list-item a').forEach((link) => {
    const id = iconFor(link.href);
    if (!id || link.querySelector('svg')) return;
    link.insertAdjacentHTML('afterbegin', `<svg class="dd-icon" aria-hidden="true"><use href="${sprite}#i-${id}"></use></svg>`);
  });

  // ---- Back to top: shown after about one screen of scrolling ----
  const top = document.querySelector('.to-top');
  if (top) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { top.hidden = window.scrollY < window.innerHeight * 0.9; };
    window.addEventListener('scroll', update, { passive: true });
    update();
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' }));
  }
})();
