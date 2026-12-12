// Item pages: copy buttons, live filter, category chips and the lightbox.
(() => {
  const TEXT = {
    en: { close: 'Close', prev: 'Previous item', next: 'Next item', copy: 'Copy name', copied: 'Copied!', png: 'Download PNG', full: 'Full size', copyFor: 'Copy item for' },
    fr: { close: 'Fermer', prev: 'Objet précédent', next: 'Objet suivant', copy: 'Copier le nom', copied: 'Copié !', png: 'Télécharger PNG', full: 'Grand format', copyFor: "Copier l'objet pour" },
  };
  const grid = document.querySelector('.item-grid');
  if (!grid) return;
  const t = TEXT[grid.dataset.lang] || TEXT.en;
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
  function applyFilter() {
    const words = (search ? search.value : '').toLowerCase().trim().split(/[\s_]+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const ok = (!category || card.dataset.cat === category) && words.every((w) => card.dataset.name.includes(w));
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
        <div class="lightbox-actions">
          <a class="btn btn-primary lightbox-png" download>${t.png}</a>
          <a class="btn lightbox-full" download>${t.full}</a>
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
    const { name, icon, full } = card.dataset;
    // Show the 256 px icon at once, then swap in the full-size picture once it has loaded.
    img.src = icon;
    img.alt = name;
    if (full) {
      const big = new Image();
      big.onload = () => { if (current === card) img.src = full; };
      big.src = full;
    }
    $('.lightbox-name').textContent = name;
    $('.lightbox-png').href = icon;
    $('.lightbox-full').hidden = !full;
    if (full) $('.lightbox-full').href = full;
  }
  function open(card) {
    opener = document.activeElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.paddingRight = scrollbar + 'px';
    show(card);
    box.hidden = false;
    $('.lightbox-close').focus();
  }
  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.documentElement.style.overflow = '';
    document.documentElement.style.paddingRight = '';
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
})();
