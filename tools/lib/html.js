// Small HTML and front matter builders used by the pages.
const fs = require('fs');
const path = require('path');
const { ROOT, T, unit, name, text, count, cardImages, sourceUrl, art, assetUrl } = require('./catalog');

const prefix = (lang) => (lang === 'en' ? '/' : `/${lang}/`);
const url = (lang, ...slugs) => prefix(lang) + slugs.map((s) => s + '/').join('');
const yaml = (s) => JSON.stringify(s);
const rel = (p) => `{{ '${p}' | relative_url }}`;
// The version in the address (the deploy time) makes browsers fetch the new file after each publication instead of an old cached copy.
const icon = (id) => `<svg class="dd-icon" aria-hidden="true"><use href="${rel('/assets/icons/sprite.svg')}?v={{ site.time | date: '%s' }}#i-${id}"></use></svg>`;

function frontMatter(fields) {
  const lines = Object.entries(fields).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}: ${v}`);
  return `---\n${lines.join('\n')}\n---\n`;
}

/** Category cards (rendered by _includes/cards.html). */
function cardsYaml(lang, cats, parent) {
  return cats.map((c) => {
    return [
      `  - title: ${yaml(name(lang, c))}`,
      `    icon: ${c.slug}`,
      `    url: ${url(lang, ...(parent ? [parent.slug] : []), c.slug)}`,
      `    images:\n${cardImages(c, parent).map((p) => `      - /images/${p}`).join('\n')}`,
      `    text: ${yaml(`${text(lang, c)} · ${count(c, parent)} ${unit(lang, count(c, parent))}`)}`,
    ].join('\n');
  }).join('\n');
}

/** One item card. The picture opens the lightbox (assets/js/items.js). */
function itemCard(lang, dir, file, cat, tag) {
  const t = T[lang];
  const item = file.slice(0, -4);
  const png = rel(`/images/${dir}/${file}`);
  const full = sourceUrl(dir, file);
  // Large preview for the lightbox (tools/previews.js); without one the lightbox shows the icon at most 2x.
  const preview = fs.existsSync(path.join(ROOT, 'assets/previews/1024', `${item}.webp`)) ? rel(`/assets/previews/1024/${item}.webp`) : '';
  return `<div class="item-card" id="${item}" data-name="${item}" data-cat="${cat}"${tag ? ` data-tag="${tag}"` : ''} data-icon="${png}"${full ? ` data-full="${full}"` : ''}${preview ? ` data-preview="${preview}"` : ''}>` +
    `<button type="button" class="item-media" aria-label="${item}"><img src="${png}" alt="${item}" loading="lazy" decoding="async" width="256" height="256"></button>` +
    `<code class="item-name" title="${item}">${item}</code><span class="item-count" data-assets="${file}${full ? ` ${item}_full.png` : ''}" hidden></span>` +
    `<a class="btn btn-primary item-download" href="${assetUrl(file)}" download="${file}">${t.download}</a>` +
    `<span class="item-secondary">` +
    (full ? `<a class="btn item-full" href="${full}">${t.full}</a>` : '') +
    `<button type="button" class="btn item-copy" data-copy="${item}" data-done="${t.copied}">${t.copy}</button></span></div>`;
}

/** Search field, plus category chips on the "All items" page. */
function filterBar(lang, chips, by) {
  const t = T[lang];
  const chipHtml = chips
    ? `<div class="item-chips" role="group" data-by="${by || 'cat'}">${[[t.allChip, '']].concat(chips).map(([label, value], i) =>
      `<button type="button" class="item-chip" data-filter="${value}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>`
    : '';
  return `<div class="item-filter"><input type="search" class="item-search" placeholder="${t.search}" aria-label="${t.search}">${chipHtml}</div>`;
}

/** Item grid; carries the lightbox texts of the page language. */
function grid(lang, cards) {
  const t = T[lang];
  const js = { close: t.close, prev: t.prev, next: t.next, copy: t.copy, copied: t.copied, png: t.download, full: t.full, copyFor: t.copyFor, downloads: t.downloads };
  return `<div class="item-grid" data-text='${JSON.stringify(js).replace(/'/g, '&#39;')}'>\n${cards.join('\n')}\n</div>\n` +
    `<p class="item-empty" hidden>${t.noResult}</p>\n`;
}

/** Breadcrumb for translated pages (Just the Docs draws its own on English pages). trail = [[label, slugs], …] */
function breadcrumb(lang, trail) {
  if (lang === 'en') return '';
  const link = (href, label, id) => `<a href="${rel(href)}">${icon(id)}${label}</a>`;
  const parts = [link(prefix(lang), T[lang].home, 'home')];
  trail.forEach(([label, slugs], i) => {
    const id = slugs[slugs.length - 1];
    parts.push(i === trail.length - 1 ? `<span>${icon(id)}${label}</span>` : link(url(lang, ...slugs), label, id));
  });
  return `<nav class="crumbs" aria-label="Breadcrumb">${parts.join('<span class="crumbs-sep" aria-hidden="true">›</span>')}</nav>\n\n`;
}

module.exports = { prefix, url, yaml, rel, icon, frontMatter, cardsYaml, itemCard, filterBar, grid, breadcrumb };
