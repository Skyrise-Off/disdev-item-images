// Item pages: copy buttons, live filter, category chips, download counts and the lightbox.
(() => {
  const grid = document.querySelector('.item-grid');
  if (!grid) return;
  const t = JSON.parse(grid.dataset.text); // texts in the page language (tools/build.js)
  const cards = [...grid.querySelectorAll('.item-card')];

  // ---- Copy to clipboard -------------------------------------------------------------
  const label = (name) => name.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const SNIPPETS = {
    ox_inventory: (n) => `['${n}'] = {\n    label = '${label(n)}',\n    weight = 100,\n    stack = true,\n    close = true,\n},`,
    QBCore: (n) => `${n} = { name = '${n}', label = '${label(n)}', weight = 100, type = 'item', image = '${n}.png', unique = false, useable = false, shouldClose = true, description = '' },`,
    ESX: (n) => `INSERT INTO \`items\` (\`name\`, \`label\`, \`weight\`) VALUES ('${n}', '${label(n)}', 1);`,
  };
  async function copy(button, value, done) {
    const original = button.dataset.label || button.textContent;
    button.dataset.label = original;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = done;
    } catch {
      button.textContent = value.length < 40 ? value : '…';
    }
    setTimeout(() => { button.textContent = original; }, 1500);
  }
  document.addEventListener('click', (event) => {
    const button = event.target.closest('.item-copy');
    if (button) copy(button, button.dataset.copy, button.dataset.done);
  });

  // ---- Live filter and chips ---------------------------------------------------------
  const search = document.querySelector('.item-search');
  const chips = [...document.querySelectorAll('.item-chip')];
  const empty = document.querySelector('.item-empty');
  let category = '';
  // Chips filter on the category ("All items" page) or on the sub-group (category pages): data-by on the chip row.
  const by = (document.querySelector('.item-chips') || { dataset: {} }).dataset.by === 'tag' ? 'tag' : 'cat';
  function applyFilter() {
    const words = (search ? search.value : '').toLowerCase().trim().split(/[\s_]+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const ok = (!category || card.dataset[by] === category) && words.every((w) => card.dataset.name.includes(w));
      card.hidden = !ok;
      if (ok) shown++;
    }
    if (empty) empty.hidden = shown > 0;
  }
  if (search) {
    const q = new URLSearchParams(location.search).get('q');
    if (q) search.value = q;
    search.addEventListener('input', applyFilter);
  }
  chips.forEach((chip) => chip.addEventListener('click', () => {
    category = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    applyFilter();
  }));
  applyFilter();

  // ---- Lightbox ----------------------------------------------------------------------
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.innerHTML = `
    <div class="lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="lightbox-name">
      <button type="button" class="lightbox-close" aria-label="${t.close}">✕</button>
      <div class="lightbox-stage">
        <button type="button" class="lightbox-nav lightbox-prev" aria-label="${t.prev}">‹</button>
        <img class="lightbox-img" alt="">
        <button type="button" class="lightbox-nav lightbox-next" aria-label="${t.next}">›</button>
      </div>
      <div class="lightbox-info">
        <code id="lightbox-name" class="lightbox-name"></code>
        <span class="item-count lightbox-count" hidden></span>
        <div class="lightbox-actions">
          <a class="btn btn-primary lightbox-png" download>${t.png}</a>
          <a class="btn lightbox-full">${t.full}</a>
          <button type="button" class="btn lightbox-copy">${t.copy}</button>
        </div>
        <div class="lightbox-snippets"><span>${t.copyFor}</span>
          ${Object.keys(SNIPPETS).map((k) => `<button type="button" class="btn lightbox-snippet" data-kind="${k}">${k}</button>`).join('')}
        </div>
      </div>
    </div>`;
  document.body.appendChild(box);
  const $ = (s) => box.querySelector(s);
  const img = $('.lightbox-img');
  let current = null;
  let opener = null;

  function show(card) {
    current = card;
    const { name, icon, preview, full } = card.dataset;
    // Large WebP preview (512 or 1024 px, by screen density). Without one, the 256 px icon is shown at most 2x, never stretched.
    // The full-size picture is never used for viewing: it is a download, counted by GitHub.
    img.removeAttribute('srcset');
    img.classList.toggle('lightbox-img--icon', !preview);
    if (preview) {
      img.srcset = `${preview.replace('/1024/', '/512/')} 512w, ${preview} 1024w`;
      img.sizes = 'min(600px, 84vw)';
      img.src = preview;
    } else {
      img.src = icon;
    }
    img.alt = name;
    $('.lightbox-name').textContent = name;
    $('.lightbox-png').href = card.querySelector('.item-download').href;
    const count = card.querySelector('.item-count');
    $('.lightbox-count').hidden = count.hidden;
    $('.lightbox-count').textContent = count.textContent;
    $('.lightbox-full').hidden = !full;
    if (full) $('.lightbox-full').href = full;
  }
  function open(card) {
    opener = document.activeElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.paddingRight = scrollbar + 'px';
    document.documentElement.classList.add('lightbox-open'); // hides the floating back-to-top button
    show(card);
    box.hidden = false;
    $('.lightbox-close').focus();
  }
  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.documentElement.style.overflow = '';
    document.documentElement.style.paddingRight = '';
    document.documentElement.classList.remove('lightbox-open');
    if (opener) opener.focus();
  }
  function step(delta) {
    const visible = cards.filter((c) => !c.hidden);
    const i = visible.indexOf(current);
    if (i >= 0) show(visible[(i + delta + visible.length) % visible.length]);
  }

  grid.addEventListener('click', (event) => {
    const media = event.target.closest('.item-media');
    if (media) open(media.closest('.item-card'));
  });
  box.addEventListener('click', (event) => {
    if (event.target === box) close();
  });
  $('.lightbox-close').addEventListener('click', close);
  $('.lightbox-prev').addEventListener('click', () => step(-1));
  $('.lightbox-next').addEventListener('click', () => step(1));
  $('.lightbox-copy').addEventListener('click', (e) => copy(e.currentTarget, current.dataset.name, t.copied));
  box.querySelectorAll('.lightbox-snippet').forEach((b) => b.addEventListener('click', (e) => copy(e.currentTarget, SNIPPETS[b.dataset.kind](current.dataset.name), t.copied)));

  document.addEventListener('keydown', (event) => {
    if (box.hidden) return;
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
    else if (event.key === 'Tab') {
      // Keep the focus inside the dialog.
      const focusable = [...box.querySelectorAll('button, a[href]')].filter((el) => !el.hidden && el.offsetParent !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // ---- Download counts: GitHub counts every release asset; summed over all releases ----
  // One API call per visitor and hour at most (cached in localStorage); nothing is shown if it fails.
  const API = 'https://api.github.com/repos/Skyrise-Off/disdev-item-images/releases?per_page=100';
  // Unauthenticated calls are limited to 60 per hour per IP address: when GitHub says no, wait for its reset time.
  const KEY = 'dd-downloads';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const save = (value) => { try { localStorage.setItem(KEY, JSON.stringify(value)); } catch (e) { /* no storage */ } };
  async function downloadCounts() {
    const cached = load();
    if (cached && Date.now() < cached.next) return cached.counts;
    const response = await fetch(API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!response.ok) {
      const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
      save({ counts: cached ? cached.counts : null, next: Math.max(reset || 0, Date.now() + 3600e3) });
      return cached ? cached.counts : null;
    }
    const counts = {};
    for (const release of await response.json()) for (const asset of release.assets) counts[asset.name] = (counts[asset.name] || 0) + asset.download_count;
    save({ counts, next: Date.now() + 3600e3 });
    return counts;
  }
  const number = new Intl.NumberFormat(document.documentElement.lang || 'en');
  const whenIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  whenIdle(() => downloadCounts().then((counts) => {
    if (!counts) return;
    grid.querySelectorAll('.item-count').forEach((el) => {
      // Icon and full-size picture together.
      const found = el.dataset.assets.split(' ').filter((a) => a in counts);
      if (!found.length) return;
      const n = found.reduce((sum, a) => sum + counts[a], 0);
      el.textContent = `↓ ${number.format(n)}`;
      el.title = `${number.format(n)} ${t.downloads}`;
      el.hidden = false;
    });
  }).catch(() => {}), { timeout: 4000 });
})();
