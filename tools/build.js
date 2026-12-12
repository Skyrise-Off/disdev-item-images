// Builds the README and the website pages from the images/ folder.
// Run after adding or removing an image: node tools/build.js
// Then check: node tools/check-links.js
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const REPO = 'https://github.com/Skyrise-Off/disdev-item-images';
const SITE = 'https://skyrise-off.github.io/disdev-item-images/';
const DISCORD = 'https://discord.gg/DrSNm7w7tP';

// Category tree. The slug is the folder under images/ and the page address. Names and texts are in tools/i18n.js.
// icon = item shown on the category card until an illustration is added in assets/art/categories/<slug>.png.
const CATEGORIES = [
  { slug: 'keys', icon: 'car/car_key_pegassi', children: ['car', 'motorcycle', 'boat', 'aircraft', 'generic'].map((slug) => ({ slug })) },
  { slug: 'drugs', icon: 'weed/weed_baggy', children: ['weed', 'cocaine', 'meth', 'lab-supplies'].map((slug) => ({ slug })) },
  { slug: 'packaging', icon: 'empty_baggies' },
  { slug: 'tools', icon: 'power_drill' },
  { slug: 'electronics', icon: 'tablet_yellow' },
  { slug: 'valuables', icon: 'diamond' },
  { slug: 'ammo-forensics', icon: 'casing_9mm' },
];

const LANGS = require('./i18n');
const T = Object.fromEntries(LANGS.map((l) => [l.code, l]));
const EN = T.en;
const name = (lang, c) => T[lang].cat[c.slug][0];
const text = (lang, c) => T[lang].cat[c.slug][1];

// Artwork slots: drop the files in assets/art/ and run the build again. Missing files fall back to item icons.
// banner.png: 1920 x 640 (3:1). categories/<slug>.png: 1280 x 800 (16:10), one per top category.
const ART = 'assets/art';
const art = (rel) => (fs.existsSync(path.join(root, ART, rel)) ? `${ART}/${rel}` : null);

// Folder helpers. A category's dir is its slug, a child's dir is parent/child.
const dirOf = (cat, parent) => (parent ? `${parent.slug}/${cat.slug}` : cat.slug);
const pngs = (dir) => {
  const full = path.join(root, 'images', dir);
  return fs.existsSync(full) ? fs.readdirSync(full).filter((f) => f.endsWith('.png')).sort() : [];
};
const leaves = () => CATEGORIES.flatMap((c) => (c.children ? c.children.map((k) => [c, k]) : [[null, c]]));
const count = (cat, parent) => (cat.children ? cat.children.reduce((n, k) => n + pngs(dirOf(k, cat)).length, 0) : pngs(dirOf(cat, parent)).length);
const total = () => leaves().reduce((n, [p, c]) => n + pngs(dirOf(c, p)).length, 0);
function iconOf(cat, parent) {
  if (cat.children) return `${cat.slug}/${cat.icon}.png`;
  const dir = dirOf(cat, parent);
  return `${dir}/${cat.icon ? cat.icon + '.png' : pngs(dir)[0]}`;
}
const prefix = (lang) => (lang === 'en' ? '/' : `/${lang}/`);
const url = (lang, ...slugs) => prefix(lang) + slugs.map((s) => s + '/').join('');
const yaml = (s) => JSON.stringify(s);
const rel = (p) => `{{ '${p}' | relative_url }}`;

function cardsYaml(lang, items, parent) {
  return items.map((c) => {
    const illustration = !parent && art(`categories/${c.slug}.png`);
    return [
      `  - title: ${yaml(name(lang, c))}`,
      `    url: ${url(lang, ...(parent ? [parent.slug] : []), c.slug)}`,
      illustration ? `    image: /${illustration}\n    fit: art` : `    image: /images/${iconOf(c, parent)}`,
      `    text: ${yaml(`${text(lang, c)} · ${count(c, parent)} ${T[lang].items}`)}`,
    ].join('\n');
  }).join('\n');
}

function frontMatter(fields) {
  return '---\n' + Object.entries(fields).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}: ${v}`).join('\n') + '\n---\n';
}

// One item card. The picture opens the lightbox (assets/js/items.js).
function itemCard(lang, dir, file, catLabel) {
  const t = T[lang];
  const name = file.slice(0, -4);
  const icon = rel(`/images/${dir}/${file}`);
  const sourcePath = `images/${dir}/sources/${file}`;
  const full = fs.existsSync(path.join(root, sourcePath)) ? rel('/' + sourcePath) : '';
  return `<div class="item-card" id="${name}" data-name="${name}" data-cat="${catLabel}" data-icon="${icon}"${full ? ` data-full="${full}"` : ''}>` +
    `<button type="button" class="item-media" aria-label="${name}"><img src="${icon}" alt="${name}" loading="lazy" width="256" height="256"></button>` +
    `<code class="item-name" title="${name}">${name}</code>` +
    `<a class="btn btn-primary item-download" href="${icon}" download="${file}">${t.download}</a>` +
    `<span class="item-secondary">` +
    (full ? `<a class="btn item-full" href="${full}" download="${file}">${t.full}</a>` : '') +
    `<button type="button" class="btn item-copy" data-copy="${name}" data-done="${t.copied}">${t.copy}</button></span></div>`;
}

function filterBar(lang, chips) {
  const t = T[lang];
  const chipHtml = chips ? `<div class="item-chips" role="group">${[[t.allChip, '']].concat(chips).map(([label, value], i) =>
    `<button type="button" class="item-chip" data-filter="${value}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>` : '';
  return `<div class="item-filter"><input type="search" class="item-search" placeholder="${t.search}" aria-label="${t.search}">${chipHtml}</div>`;
}

function grid(lang, cards) {
  const t = T[lang];
  const js = { close: t.close, prev: t.prev, next: t.next, copy: t.copy, copied: t.copied, png: t.download, full: t.full, copyFor: t.copyFor };
  return `<div class="item-grid" data-text='${JSON.stringify(js).replace(/'/g, '&#39;')}'>\n${cards.join('\n')}\n</div>\n<p class="item-empty" hidden>${T[lang].noResult}</p>\n`;
}

function breadcrumb(lang, trail) {
  // Manual breadcrumb for translated pages (the sidebar shows the English tree).
  if (lang === 'en') return '';
  const link = (href, label) => `<a href="${rel(href)}">${label}</a>`;
  const parts = [link(prefix(lang), T[lang].home)];
  trail.forEach(([label, slugs], i) => parts.push(i === trail.length - 1 ? `<span>${label}</span>` : link(url(lang, ...slugs), label)));
  return `<nav class="crumbs" aria-label="${T[lang].home}">${parts.join(' › ')}</nav>\n\n`;
}

const generated = [];
function write(file, content) {
  // Language menu at the top of the page body for small screens (the header is folded into the menu there).
  content = content.replace(/^(---\n[\s\S]*?\n---\n)/, (fm) => fm + '\n{% include lang-menu.html inline=true %}\n');
  const full = path.join(root, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
  generated.push(file);
}

function pages(lang) {
  const t = T[lang];
  const en = lang === 'en';
  // path_key lets the language menu (_includes/header_custom.html) link to the same page in every language.
  const common = (slugs) => ({ lang, path_key: yaml(slugs.map((x) => x + '/').join('')), nav_exclude: en ? undefined : 'true', search_exclude: en ? undefined : 'true' });
  const banner = art('banner.png');
  const fill = (str) => str.replace('{N}', total()).replace('{ALL}', rel(url(lang, 'all')));

  write(`languages/${lang}/index.md`, frontMatter({
    title: yaml(t.home), nav_order: en ? 1 : undefined, permalink: url(lang), ...common([]),
    cards: '\n' + cardsYaml(lang, CATEGORIES, null),
  }) + `${banner ? `\n![DisDev Item Images](${rel('/' + banner)}){: .home-banner }\n` : ''}
# DisDev Item Images
{: .fs-9 }

${t.tagline}.
{: .fs-6 .fw-300 }

${fill(t.intro)}

${fill(t.how)}

[${t.all}](${rel(url(lang, 'all'))}){: .btn .btn-primary .mb-4 }

{% include cards.html items=page.cards %}
`);

  // All items: live filter and category chips.
  const allCards = leaves().flatMap(([p, c]) => pngs(dirOf(c, p)).map((f) => itemCard(lang, dirOf(c, p), f, (p || c).slug)));
  write(`languages/${lang}/all.md`, frontMatter({
    title: yaml(t.all), nav_order: en ? 2 : undefined, permalink: url(lang, 'all'), ...common(['all']),
  }) + `\n${breadcrumb(lang, [[t.all, ['all']]])}# ${t.all}\n\n${t.allIntro}\n\n${filterBar(lang, CATEGORIES.map((c) => [name(lang, c), c.slug]))}\n\n${grid(lang, allCards)}`);

  CATEGORIES.forEach((cat, i) => {
    const head = (c, slugs, extra) => frontMatter({ title: yaml(name(lang, c)), ...extra, permalink: url(lang, ...slugs), ...common(slugs) });
    const leafPage = (c, parent, slugs, file, extra) => {
      const dir = dirOf(c, parent);
      const cards = pngs(dir).map((f) => itemCard(lang, dir, f, (parent || c).slug));
      const trail = parent ? [[name(lang, parent), [parent.slug]], [name(lang, c), slugs]] : [[name(lang, c), slugs]];
      write(file, head(c, slugs, extra) +
        `\n${breadcrumb(lang, trail)}# ${name(lang, c)}\n\n${text(lang, c)} · ${cards.length} ${t.items}. ${t.leafIntro}\n\n${filterBar(lang)}\n\n${grid(lang, cards)}`);
    };
    if (cat.children) {
      write(`languages/${lang}/${cat.slug}/index.md`, head(cat, [cat.slug], {
        nav_order: en ? i + 3 : undefined, has_children: en ? 'true' : undefined, has_toc: 'false',
        cards: '\n' + cardsYaml(lang, cat.children, cat),
      }) + `\n${breadcrumb(lang, [[name(lang, cat), [cat.slug]]])}# ${name(lang, cat)}\n\n${text(lang, cat)}.\n\n{% include cards.html items=page.cards %}\n`);
      cat.children.forEach((child, j) => leafPage(child, cat, [cat.slug, child.slug], `languages/${lang}/${cat.slug}/${child.slug}.md`,
        { nav_order: en ? j + 1 : undefined, parent: en ? yaml(name('en', cat)) : undefined }));
    } else {
      leafPage(cat, null, [cat.slug], `languages/${lang}/${cat.slug}.md`, { nav_order: en ? i + 3 : undefined });
    }
  });
}

// Data for the language menu and the footer (_includes/header_custom.html, footer_custom.html).
function languagesData() {
  const disdev = `<a href="${DISCORD}">DisDev</a>`;
  return LANGS.map((l) => [
    `- code: ${l.code}`,
    `  name: ${yaml(l.name)}`,
    `  prefix: ${prefix(l.code)}`,
    `  language: ${yaml(l.language)}`,
    `  back_to_top: ${yaml(l.backToTop)}`,
    `  footer: ${yaml(l.footer.replace('{DISDEV}', disdev))}`,
  ].join('\n')).join('\n') + '\n';
}

function readme() {
  const n = total();
  const rows = leaves().map(([p, c]) => {
    const dir = dirOf(c, p);
    const preview = pngs(dir).slice(0, 5).map((f) => `<img src="images/${dir}/${f}" width="56" alt="${f.slice(0, -4)}">`).join(' ');
    return `| [**${p ? `${name('en', p)}: ${name('en', c)}` : name('en', c)}**](${SITE}${dir}/) | ${pngs(dir).length} | ${preview} |`;
  });
  const hero = ['keys/car/car_key_pegassi', 'drugs/weed/weed_baggy', 'valuables/diamond', 'electronics/hacking_usb', 'electronics/tablet_yellow', 'ammo-forensics/casing_9mm', 'drugs/cocaine/coke_brick', 'valuables/watch_silver']
    .map((f) => `<img src="images/${f}.png" width="84" alt="${path.basename(f)}">`).join('');
  const banner = art('banner.png');
  const top = banner ? `<img src="${banner}" alt="DisDev Item Images: free item icons for FiveM inventories" width="100%">` : hero;
  return `<div align="center">

${top}

# DisDev Item Images

[![Icons](https://img.shields.io/badge/icons-${n}-7C3AED?style=for-the-badge)](${SITE}all/)
[![License](https://img.shields.io/badge/license-CC%20BY%204.0-7C3AED?style=for-the-badge)](LICENSE)
[![Website](https://img.shields.io/badge/website-browse-7C3AED?style=for-the-badge)](${SITE})
[![Discord](https://img.shields.io/badge/Discord-join%20us-5865F2?style=for-the-badge&logo=discord&logoColor=white)](${DISCORD})

**Free item icons for FiveM inventories. Find, download, drop in.**

[Browse the icons](${SITE}) · [Quick start](#quick-start) · [Gallery](#gallery) · [License](#license) · [Discord](${DISCORD})

</div>

## What it is

${n} item icons, free for every FiveM server. They work with **ox_inventory**, **qb-inventory** and any inventory that shows PNG pictures.

- **Ready for the inventory.** 256 × 256 PNG, transparent background, one file per item.
- **Familiar names.** \`weed_baggy.png\`, \`coke_brick.png\`, \`power_drill.png\`, \`car_key_pegassi.png\`: the file name is the item name.
- **Full size included.** Most icons come with their original picture in a \`sources/\` folder, to crop or edit.
- **Sorted by what they are.** Keys, drugs, packaging, tools, electronics, valuables, ammo and forensics.
- **A website to find them fast.** Live filter, categories, large preview, one-click download, and item definitions ready to paste for ox_inventory, QBCore and ESX: [${SITE.replace('https://', '')}](${SITE})
- **Free for paid servers too.** CC BY 4.0: credit DisDev and you are done.

## Quick start

1. Find your icon on the [website](${SITE}) and click **Download PNG**, or take it from the [\`images/\`](images) folder.
2. Copy it into your inventory's image folder:
   - **ox_inventory**: \`ox_inventory/web/images/\`
   - **qb-inventory**: \`qb-inventory/html/images/\`
3. The file name must be the item name. Rename the file if your item has another name.
4. Restart the inventory.

> [!TIP]
> Need everything? [Download the whole repository](${REPO}/archive/refs/heads/main.zip) (about 200 MB, full-size pictures included).

## Gallery

| Category | Icons | Preview |
|---|:-:|---|
${rows.join('\n')}

## Repository layout

\`\`\`text
images/<category>/<item>.png           256 x 256 icons, file name = item name
images/<category>/sources/<item>.png   full-size pictures
languages/<code>/                      website pages, one folder per language (generated)
tools/build.js                         builds the website pages and this README from images/
tools/i18n.js                          website texts in every language
tools/check-links.js                   checks every link and image path
\`\`\`

Adding an icon: drop it in \`images/<category>/\`, then run \`node tools/build.js\` and \`node tools/check-links.js\`.

## License

The images are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Use, edit and share them, in free or paid servers and scripts, as long as you credit DisDev:

\`\`\`text
Item images by DisDev (${DISCORD}), CC BY 4.0
\`\`\`

The vehicle brand logos on some keys are fictional brands from Grand Theft Auto V. They belong to Rockstar Games and are not covered by the CC BY 4.0 license.

## Help

- **Question:** open a ticket on our [Discord](${DISCORD}).
- **Missing icon or broken file:** [open an issue](${REPO}/issues/new).

The website is available in ${LANGS.length} languages. Translations are machine-assisted: corrections are welcome in an issue.

If these icons are useful to you, a star helps others find them.

## Credits

- Images © 2026 [DisDev](${DISCORD}), CC BY 4.0. Generated with AI (ChatGPT) and edited by DisDev.
- Website: [Just the Docs](https://github.com/just-the-docs/just-the-docs) theme (MIT).

<div align="center">
<sub>Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.</sub>
</div>
`;
}

fs.rmSync(path.join(root, 'languages'), { recursive: true, force: true });
fs.mkdirSync(path.join(root, '_data'), { recursive: true });
LANGS.forEach((l) => pages(l.code));
fs.writeFileSync(path.join(root, '_data', 'languages.yml'), '# Generated by tools/build.js\n' + languagesData());
fs.writeFileSync(path.join(root, 'README.md'), readme());
console.log(`${generated.length} pages and README.md written, ${total()} icons`);
