// Every page: theme switch, category icons in the sidebar and breadcrumbs, floating "back to top" button,
// and prefetch of the next page when a link is hovered or touched.
(() => {
  const root = document.documentElement;
  const sprite = document.querySelector('script[src*="/assets/js/site.js"]').src.replace(/js\/site\.js/, 'icons/sprite.svg'); // keeps the ?v= of the script (deploy time)

  // ---- Theme (dark by default, saved in localStorage; the head script applies it before the first paint) ----
  const toggles = document.querySelectorAll('.theme-toggle');
  const sync = () => toggles.forEach((t) => t.setAttribute('aria-pressed', String(root.classList.contains('theme-light'))));
  sync();
  toggles.forEach((t) => t.addEventListener('click', () => {
    const light = !root.classList.contains('theme-light');
    root.classList.toggle('theme-light', light);
    window.jtd.setTheme(light ? 'dd-light' : 'dd-dark');
    try { localStorage.setItem('dd-theme', light ? 'light' : 'dark'); } catch (e) { /* private mode */ }
    sync();
  }));

  // ---- Sidebar in the visitor's language: it lists the English pages, so names and addresses are switched here (data: _includes/footer_custom.html) ----
  const navData = document.getElementById('dd-nav');
  if (navData) {
    const { prefix, base, names } = JSON.parse(navData.textContent);
    document.querySelectorAll('.site-nav .nav-list-link').forEach((link) => {
      const path = new URL(link.href, location.href).pathname;
      const rel = path.startsWith(base) ? path.slice(base.length) : null;
      if (rel === null || !(rel in names)) return;
      link.textContent = names[rel];
      link.href = prefix + rel;
    });
  }

  // ---- Category icons in front of the sidebar and breadcrumb links (ids = last part of the address) ----
  const ICONS = new Set(['keys', 'car', 'motorcycle', 'boat', 'aircraft', 'generic', 'drugs', 'weed', 'cocaine', 'meth', 'lab-supplies',
    'packaging', 'vehicle-parts', 'construction', 'garden', 'outdoor', 'sport', 'household', 'burglary', 'electronics', 'valuables',
    'food', 'drink', 'medical', 'documents', 'clothing', 'fishing', 'mining', 'restraints', 'police', 'tobacco', 'ammo-forensics', 'all']);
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

  // ---- Prefetch: the page behind a link starts loading on hover (65 ms) or touch, so the click feels instant ----
  const prefetched = new Set();
  const prefetch = (link) => {
    if (!link || link.origin !== location.origin || link.target || link.hasAttribute('download') || link.pathname === location.pathname) return;
    if (prefetched.has(link.href) || (navigator.connection && navigator.connection.saveData)) return;
    prefetched.add(link.href);
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = link.href;
    document.head.appendChild(hint);
  };
  let timer = null;
  document.addEventListener('pointerover', (e) => {
    const link = e.target.closest('a[href]');
    clearTimeout(timer);
    if (link) timer = setTimeout(() => prefetch(link), 65);
  }, { passive: true });
  document.addEventListener('touchstart', (e) => prefetch(e.target.closest('a[href]')), { passive: true });
})();
