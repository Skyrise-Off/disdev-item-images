// Website pages: one folder per language under languages/<code>/, same addresses in every language.
const fs = require('fs');
const path = require('path');
const { ROOT, REPO, DISCORD, PATREON, STATS, ZIP_ICONS, CATEGORIES, GROUPS, MOVED, LANGS, T, unit, name, text, dirOf, pngs, leaves, total, art, subgroups, groupLabel } = require('./catalog');
const { prefix, url, yaml, rel, icon, frontMatter, cardsYaml, itemCard, filterBar, grid, breadcrumb } = require('./html');

const OUT = path.join(ROOT, 'languages');

function write(lang, file, content) {
  // Theme switch and language menu at the top of the page body for small screens (the header is folded into the menu there).
  content = content.replace(/^(---\n[\s\S]*?\n---\n)/, (fm) => `${fm}\n<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>\n`);
  const full = path.join(OUT, lang, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

/** What every page of a language has in common: path_key (the language menu links to the same page in every language) and menu/search flags (only English pages are in the sidebar and search). */
function commonFields(lang, slugs) {
  const en = lang === 'en';
  return { lang, path_key: yaml(slugs.map((x) => x + '/').join('')), nav_exclude: en ? undefined : 'true', search_exclude: en ? undefined : 'true' };
}

/** Writes a page and counts it. */
function makePage(ctx, file, fields, body) {
  write(ctx.lang, file, frontMatter(fields) + body);
  ctx.pages++;
}

/** Home: banner, intro, stats and the three groups of category cards. */
function homePage(ctx) {
  const { lang, t, en } = ctx;
  const fill = (str) => str.replace('{N}', total()).replace('{ALL}', rel(url(lang, 'all')));
  const banner = art('social'); // the cover of the README, 2:1 (also the link preview image)
  const groupCards = Object.fromEntries(GROUPS.map((g) => [`cards_${g.id}`, '\n' + cardsYaml(lang, g.cats.map((slug) => CATEGORIES.find((c) => c.slug === slug)), null)]));
  const stats = STATS.filter((s) => s[3] !== 'readme')
    .map(([label, img, link]) => `<a href="${link}" target="_blank" rel="noopener noreferrer"><img src="${img.replace(/&/g, '&amp;')}" alt="${label}" height="20" loading="lazy"></a>`).join('');
  const groups = GROUPS.map((g) => `## ${groupLabel(lang, 'group.' + g.id)}\n{: .dd-group-title }\n\n{% include cards.html items=page.cards_${g.id} %}\n`).join('\n');
  makePage(ctx, 'index.md', { title: yaml(t.home), nav_order: en ? 1 : undefined, permalink: url(lang), ...commonFields(lang, []), ...groupCards },
    `${banner ? `\n<img class="home-banner" src="${rel('/' + banner)}" alt="DisDev Item Images" width="1280" height="640" fetchpriority="high">\n` : ''}
# DisDev Item Images
{: .fs-9 }

${t.tagline}.
{: .fs-6 .fw-300 }

<p class="repo-stats">${stats}</p>

${fill(t.intro)}

${fill(t.how)}

<p class="home-actions"><a class="btn btn-primary" href="${rel(url(lang, 'all'))}">${icon('all')}${t.all}</a><a class="btn" href="${ZIP_ICONS}">${icon('download')}${t.downloadAll}</a></p>

${groups}`);
}

/** All items: every card, live filter and category chips. Left out of the search index (the category pages are in it). */
function allItemsPage(ctx) {
  const { lang, t, en } = ctx;
  const cards = leaves().flatMap(([p, c]) => pngs(dirOf(c, p)).map((f) => itemCard(lang, dirOf(c, p), f, (p || c).slug)));
  makePage(ctx, 'all.md', { title: yaml(t.all), nav_order: en ? 2 : undefined, permalink: url(lang, 'all'), ...commonFields(lang, ['all']), search_exclude: 'true' },
    `\n${breadcrumb(lang, [[t.all, ['all']]])}# ${t.all}\n\n${t.allIntro}\n\n${filterBar(lang, CATEGORIES.map((c) => [name(lang, c), c.slug]))}\n\n${grid(lang, cards)}`);
}

/** Page of one folder of icons (a category, or a child of a category such as keys/car): chips for the sub-groups, then the grid. */
function iconsPage(ctx, cat, parent, file, extra) {
  const { lang, t } = ctx;
  const slugs = parent ? [parent.slug, cat.slug] : [cat.slug];
  const dir = dirOf(cat, parent);
  const subs = parent ? null : subgroups(cat.slug);
  const tagOf = (f) => (subs ? subs.find((s) => s.items.includes(f.slice(0, -4))).id : undefined);
  const files = subs ? subs.flatMap((s) => s.items.map((i) => `${i}.png`)) : pngs(dir);
  const cards = files.map((f) => itemCard(lang, dir, f, (parent || cat).slug, tagOf(f)));
  const trail = parent ? [[name(lang, parent), [parent.slug]], [name(lang, cat), slugs]] : [[name(lang, cat), slugs]];
  const chips = filterBar(lang, subs && subs.map((s) => [`${groupLabel(lang, s.key)} (${s.items.length})`, s.id]), 'tag');
  makePage(ctx, file, { title: yaml(name(lang, cat)), ...extra, permalink: url(lang, ...slugs), ...commonFields(lang, slugs) },
    `\n${breadcrumb(lang, trail)}# ${name(lang, cat)}\n\n${text(lang, cat)} · ${cards.length} ${unit(lang, cards.length)}. ${t.leafIntro}\n\n${chips}\n\n${grid(lang, cards)}`);
}

/** A category: its icons page, or (keys, drugs) an index of cards plus one icons page per child. */
function categoryPages(ctx, cat, i) {
  const { lang, en } = ctx;
  if (!cat.children) {
    iconsPage(ctx, cat, null, `${cat.slug}.md`, { nav_order: en ? i + 3 : undefined });
    return;
  }
  makePage(ctx, `${cat.slug}/index.md`, {
    title: yaml(name(lang, cat)),
    nav_order: en ? i + 3 : undefined, has_children: en ? 'true' : undefined, has_toc: 'false', cards: '\n' + cardsYaml(lang, cat.children, cat),
    permalink: url(lang, cat.slug), ...commonFields(lang, [cat.slug]),
  }, `\n${breadcrumb(lang, [[name(lang, cat), [cat.slug]]])}# ${name(lang, cat)}\n\n${text(lang, cat)}.\n\n{% include cards.html items=page.cards %}\n`);
  cat.children.forEach((child, j) => iconsPage(ctx, child, cat, `${cat.slug}/${child.slug}.md`, { nav_order: en ? j + 1 : undefined, parent: en ? yaml(name('en', cat)) : undefined }));
}

/** Old category addresses: a page outside the menu and the search that forwards to the new category (item kept in #hash). */
function movedPages(ctx) {
  const { lang } = ctx;
  MOVED.forEach((m) => {
    const where = Object.fromEntries(m.to.flatMap((slug) => pngs(slug).map((f) => [f.replace(/\.png$/, ''), slug])));
    const target = (slug) => `{{ '${url(lang, slug)}' | relative_url }}`;
    const fields = { layout: 'null', permalink: url(lang, m.slug), sitemap: 'false', nav_exclude: 'true', search_exclude: 'true' };
    const map = JSON.stringify(Object.fromEntries(m.to.map((slug) => [slug, target(slug)])));
    fs.mkdirSync(path.join(OUT, lang), { recursive: true });
    fs.writeFileSync(path.join(OUT, lang, `${m.slug}.html`), frontMatter(fields) + `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><title>${m.to.map((slug) => name(lang, { slug })).join(' / ')}</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${target(m.to[0])}">
<noscript><meta http-equiv="refresh" content="0; url=${target(m.to[0])}"></noscript>
<script>var u=${map},w=${JSON.stringify(where)},h=location.hash.slice(1);location.replace((u[w[h]]||u[${JSON.stringify(m.to[0])}])+location.hash);</script>
</head><body>${m.to.map((slug) => `<p><a href="${target(slug)}">${name(lang, { slug })}</a></p>`).join('')}</body></html>
`);
    ctx.pages++;
  });
}

/** Every page of one language. Returns the number of pages written. */
function languagePages(lang) {
  const ctx = { lang, t: T[lang], en: lang === 'en', pages: 0 };
  homePage(ctx);
  allItemsPage(ctx);
  CATEGORIES.forEach((cat, i) => categoryPages(ctx, cat, i));
  movedPages(ctx);
  return ctx.pages;
}

/** Names of the sidebar entries in one language, by page address under the site root ("" = home). The sidebar lists the English pages only; assets/js/site.js uses this to show the names and addresses of the visitor's language. */
function sidebarNames(l) {
  const names = { '': l.home, 'all/': l.all };
  for (const cat of CATEGORIES) {
    names[`${cat.slug}/`] = name(l.code, cat);
    for (const child of cat.children || []) names[`${cat.slug}/${child.slug}/`] = name(l.code, child);
  }
  return names;
}

/** _data/languages.yml: language menu, header buttons, sidebar names and footer texts. */
function languagesData() {
  const disdev = `<a href="${DISCORD}">DisDev</a>`;
  const themeLink = '<a href="https://github.com/just-the-docs/just-the-docs">Just the Docs</a>';
  return '# Generated by tools/build.js\n' + LANGS.map((l) => [
    `- code: ${l.code}`,
    `  name: ${yaml(l.name)}`,
    `  prefix: ${prefix(l.code)}`,
    `  language: ${yaml(l.language)}`,
    `  back_to_top: ${yaml(l.backToTop)}`,
    `  theme: ${yaml(l.theme)}`,
    `  footer: ${yaml(l.footer.replace('{DISDEV}', disdev))}`,
    `  nav: ${JSON.stringify(sidebarNames(l))}`,
    `  search: ${yaml(l.searchSite)}`,
    `  theme_credit: ${yaml(l.themeCredit.replace('{THEME}', themeLink))}`,
  ].join('\n')).join('\n') + '\n';
}

/** _data/links.yml: GitHub, Discord and Patreon links of the header and footer (constants of tools/lib/catalog.js). */
function linksData() {
  return '# Generated by tools/build.js (constants of tools/lib/catalog.js)\n' + [['github', REPO], ['discord', DISCORD], ['patreon', PATREON]].map(([k, v]) => `${k}: ${yaml(v)}`).join('\n') + '\n';
}

function buildPages() {
  fs.rmSync(OUT, { recursive: true, force: true });
  const pages = LANGS.reduce((n, l) => n + languagePages(l.code), 0);
  fs.mkdirSync(path.join(ROOT, '_data'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '_data', 'languages.yml'), languagesData());
  fs.writeFileSync(path.join(ROOT, '_data', 'links.yml'), linksData());
  return pages;
}

module.exports = { buildPages };
