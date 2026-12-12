// Builds the README and the website pages from the images/ folder.
// Run after adding or removing an image: node tools/build.js
// Then check: node tools/check-links.js
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const REPO = 'https://github.com/Skyrise-Off/disdev-item-images';
const SITE = 'https://skyrise-off.github.io/disdev-item-images/';
const DISCORD = 'https://discord.gg/DrSNm7w7tP';

// Category tree. The slug is the folder under images/ and the page address.
// icon = item shown on the category card until an illustration is added in assets/art/categories/<slug>.png.
const CATEGORIES = [
  {
    slug: 'keys', en: 'Keys', fr: 'Clés', icon: 'car/car_key_pegassi',
    textEn: 'Car, motorcycle, boat and aircraft keys', textFr: "Clés de voiture, moto, bateau et avion",
    children: [
      { slug: 'car', en: 'Car keys', fr: 'Clés de voiture', textEn: 'One key per GTA car brand', textFr: 'Une clé par marque de voiture GTA' },
      { slug: 'motorcycle', en: 'Motorcycle keys', fr: 'Clés de moto', textEn: 'Motorcycle keys by brand', textFr: 'Clés de moto par marque' },
      { slug: 'boat', en: 'Boat keys', fr: 'Clés de bateau', textEn: 'Boat keys with floating key rings', textFr: 'Clés de bateau avec porte-clés flottant' },
      { slug: 'aircraft', en: 'Aircraft keys', fr: "Clés d'avion", textEn: 'Plane and helicopter keys by brand', textFr: "Clés d'avion et d'hélicoptère par marque" },
      { slug: 'generic', en: 'Generic keys', fr: 'Clés génériques', textEn: 'Keys without a brand: remotes, flip keys, tags, door key', textFr: 'Clés sans marque : télécommandes, clés pliantes, porte-clés, clé de porte' },
    ],
  },
  {
    slug: 'drugs', en: 'Drugs', fr: 'Drogues', icon: 'weed/weed_baggy',
    textEn: 'Weed, cocaine and meth, from the seed to the baggy', textFr: 'Weed, cocaïne et meth, de la graine au sachet',
    children: [
      { slug: 'weed', en: 'Weed', fr: 'Weed', textEn: 'Seeds, buds, bricks and baggies', textFr: 'Graines, têtes, briques et sachets' },
      { slug: 'cocaine', en: 'Cocaine', fr: 'Cocaïne', textEn: 'Coca leaves, paste, powder and bricks', textFr: 'Feuilles de coca, pâte, poudre et briques' },
      { slug: 'meth', en: 'Meth', fr: 'Meth', textEn: 'Crystals, pills and precursor', textFr: 'Cristaux, cachets et précurseur' },
      { slug: 'lab-supplies', en: 'Lab supplies', fr: 'Matériel de labo', textEn: 'Chemicals, barrels, fertilizer and drying rack', textFr: 'Produits chimiques, barils, engrais et séchoir' },
    ],
  },
  { slug: 'packaging', en: 'Packaging', fr: 'Emballages', icon: 'empty_baggies', textEn: 'Baggies, stretch wrap, tarp and boxes', textFr: 'Sachets, film étirable, bâche et boîtes' },
  { slug: 'tools', en: 'Tools', fr: 'Outils', icon: 'power_drill', textEn: 'Power drill and lockpick set', textFr: 'Perceuse et kit de crochetage' },
  { slug: 'electronics', en: 'Electronics', fr: 'Électronique', icon: 'tablet_yellow', textEn: 'Tablets and hacking devices', textFr: 'Tablettes et appareils de piratage' },
  { slug: 'valuables', en: 'Money and valuables', fr: 'Argent et objets de valeur', icon: 'diamond', textEn: 'Cash bag, diamond, jewelry and watch', textFr: 'Sac de billets, diamant, bijoux et montre' },
  { slug: 'documents', en: 'Documents and cards', fr: 'Documents et cartes', icon: 'license_card', textEn: 'Licence and ID cards', textFr: "Licence et cartes d'identité" },
  { slug: 'ammo-forensics', en: 'Ammo and forensics', fr: 'Munitions et police scientifique', icon: 'casing_9mm', textEn: 'Bullet casings by calibre and evidence bag', textFr: 'Douilles par calibre et sachet de preuve' },
];

const T = {
  en: {
    home: 'Home', all: 'All items', download: 'Download PNG', full: 'Full size', copy: 'Copy name', copied: 'Copied!', items: 'items',
    search: 'Filter by name…', allChip: 'All', noResult: 'No item matches this name.',
    tagline: 'Free item icons for FiveM inventories',
    intro: 'icons for **ox_inventory**, **qb-inventory** and any FiveM inventory. 256 × 256 PNG, transparent background, file name = item name. Free under CC BY 4.0.',
    how: 'Pick a category or [browse all items]({{ \'/all/\' | relative_url }}). Click an icon to see it large, download it, or copy its item definition for ox_inventory, QBCore or ESX.',
    leafIntro: 'Click an icon to see it large. **Download PNG** gives the 256 × 256 inventory icon, **Full size** the original picture.',
    allIntro: 'Every icon on one page. Type a name or pick a category.',
    switchTo: 'Français',
  },
  fr: {
    home: 'Accueil', all: 'Tous les objets', download: 'Télécharger PNG', full: 'Grand format', copy: 'Copier le nom', copied: 'Copié !', items: 'objets',
    search: 'Filtrer par nom…', allChip: 'Tout', noResult: 'Aucun objet ne correspond à ce nom.',
    tagline: "Icônes d'objets gratuites pour les inventaires FiveM",
    intro: "icônes pour **ox_inventory**, **qb-inventory** et tout inventaire FiveM. PNG 256 × 256, fond transparent, nom du fichier = nom de l'objet. Gratuites sous licence CC BY 4.0.",
    how: "Choisissez une catégorie ou [parcourez tous les objets]({{ '/fr/all/' | relative_url }}). Cliquez sur une icône pour l'agrandir, la télécharger ou copier sa définition pour ox_inventory, QBCore ou ESX.",
    leafIntro: "Cliquez sur une icône pour l'agrandir. **Télécharger PNG** : l'icône 256 × 256 pour l'inventaire. **Grand format** : l'image d'origine.",
    allIntro: 'Toutes les icônes sur une page. Tapez un nom ou choisissez une catégorie.',
    switchTo: 'English',
  },
};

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
const url = (lang, ...slugs) => (lang === 'fr' ? '/fr/' : '/') + slugs.map((s) => s + '/').join('');
const yaml = (s) => JSON.stringify(s);
const rel = (p) => `{{ '${p}' | relative_url }}`;
const text = (lang, c) => c[lang === 'fr' ? 'textFr' : 'textEn'];

function cardsYaml(lang, items, parent) {
  return items.map((c) => {
    const illustration = !parent && art(`categories/${c.slug}.png`);
    return [
      `  - title: ${yaml(c[lang])}`,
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
  return `<div class="item-grid" data-lang="${lang}">\n${cards.join('\n')}\n</div>\n<p class="item-empty" hidden>${T[lang].noResult}</p>\n`;
}

function breadcrumb(lang, trail) {
  // Manual breadcrumb for French pages (the sidebar shows the English tree).
  if (lang !== 'fr') return '';
  const link = (href, label) => `<a href="${rel(href)}">${label}</a>`;
  const parts = [link('/fr/', T.fr.home)];
  trail.forEach((c, i) => parts.push(i === trail.length - 1 ? `<span>${c.fr}</span>` : link(url('fr', ...trail.slice(0, i + 1).map((x) => x.slug)), c.fr)));
  return `<nav class="fr-crumbs" aria-label="Fil d'Ariane">${parts.join(' › ')}</nav>\n\n`;
}

const generated = [];
function write(file, lang, altUrl, content) {
  const other = lang === 'fr' ? 'en' : 'fr';
  const sw = `<a class="lang-switch lang-switch--inline" href="${rel(altUrl)}" hreflang="${other}" lang="${other}">${T[lang].switchTo}</a>\n\n`;
  content = content.replace(/^(---\n[\s\S]*?\n---\n)/, (fm) => fm + '\n' + sw);
  const full = path.join(root, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
  generated.push(file);
}

function pages(lang) {
  const t = T[lang];
  const other = lang === 'en' ? 'fr' : 'en';
  const fr = lang === 'fr';
  const common = (slugs) => ({ lang, alt_url: url(other, ...slugs), nav_exclude: fr ? 'true' : undefined, search_exclude: fr ? 'true' : undefined });
  const banner = art('banner.png');

  write(`pages/${lang}/index.md`, lang, url(other), frontMatter({
    title: yaml(fr ? 'Accueil' : 'Home'), nav_order: fr ? undefined : 1, permalink: url(lang), ...common([]),
    cards: '\n' + cardsYaml(lang, CATEGORIES, null),
  }) + `${banner ? `\n![DisDev Item Images](${rel('/' + banner)}){: .home-banner }\n` : ''}
# DisDev Item Images
{: .fs-9 }

${t.tagline}.
{: .fs-6 .fw-300 }

**${total()}** ${t.intro}

${t.how}

[${t.all}](${rel(url(lang, 'all'))}){: .btn .btn-primary .mb-4 }

{% include cards.html items=page.cards %}
`);

  // All items: live filter and category chips.
  const allCards = leaves().flatMap(([p, c]) => pngs(dirOf(c, p)).map((f) => itemCard(lang, dirOf(c, p), f, (p || c).slug)));
  write(`pages/${lang}/all.md`, lang, url(other, 'all'), frontMatter({
    title: yaml(t.all), nav_order: fr ? undefined : 2, permalink: url(lang, 'all'), ...common(['all']),
  }) + `\n${breadcrumb(lang, [{ fr: t.all, slug: 'all' }])}# ${t.all}\n\n${t.allIntro}\n\n${filterBar(lang, CATEGORIES.map((c) => [c[lang], c.slug]))}\n\n${grid(lang, allCards)}`);

  CATEGORIES.forEach((cat, i) => {
    const head = (c, slugs, extra) => frontMatter({ title: yaml(c[lang]), ...extra, permalink: url(lang, ...slugs), ...common(slugs) });
    const leafPage = (c, parent, slugs, file, extra) => {
      const dir = dirOf(c, parent);
      const cards = pngs(dir).map((f) => itemCard(lang, dir, f, (parent || c).slug));
      write(file, lang, url(other, ...slugs), head(c, slugs, extra) +
        `\n${breadcrumb(lang, parent ? [parent, c] : [c])}# ${c[lang]}\n\n${text(lang, c)} · ${cards.length} ${t.items}. ${t.leafIntro}\n\n${filterBar(lang)}\n\n${grid(lang, cards)}`);
    };
    if (cat.children) {
      write(`pages/${lang}/${cat.slug}/index.md`, lang, url(other, cat.slug), head(cat, [cat.slug], {
        nav_order: fr ? undefined : i + 3, has_children: fr ? undefined : 'true', has_toc: 'false',
        cards: '\n' + cardsYaml(lang, cat.children, cat),
      }) + `\n${breadcrumb(lang, [cat])}# ${cat[lang]}\n\n${text(lang, cat)}.\n\n{% include cards.html items=page.cards %}\n`);
      cat.children.forEach((child, j) => leafPage(child, cat, [cat.slug, child.slug], `pages/${lang}/${cat.slug}/${child.slug}.md`,
        { nav_order: fr ? undefined : j + 1, parent: fr ? undefined : yaml(cat.en) }));
    } else {
      leafPage(cat, null, [cat.slug], `pages/${lang}/${cat.slug}.md`, { nav_order: fr ? undefined : i + 3 });
    }
  });
}

function readme() {
  const n = total();
  const rows = leaves().map(([p, c]) => {
    const dir = dirOf(c, p);
    const preview = pngs(dir).slice(0, 5).map((f) => `<img src="images/${dir}/${f}" width="56" alt="${f.slice(0, -4)}">`).join(' ');
    return `| [**${p ? `${p.en}: ${c.en}` : c.en}**](${SITE}${dir}/) | ${pngs(dir).length} | ${preview} |`;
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
- **Sorted by what they are.** Keys, drugs, packaging, tools, electronics, valuables, documents, ammo and forensics.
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

## License

The images are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Use, edit and share them, in free or paid servers and scripts, as long as you credit DisDev:

\`\`\`text
Item images by DisDev (${DISCORD}), CC BY 4.0
\`\`\`

The vehicle brand logos on some keys are fictional brands from Grand Theft Auto V. They belong to Rockstar Games and are not covered by the CC BY 4.0 license.

## Help

- **Question:** open a ticket on our [Discord](${DISCORD}).
- **Missing icon or broken file:** [open an issue](${REPO}/issues/new).

If these icons are useful to you, a star helps others find them.

## Credits

- Images © 2026 [DisDev](${DISCORD}), CC BY 4.0. Generated with AI (ChatGPT) and edited by DisDev.
- Website: [Just the Docs](https://github.com/just-the-docs/just-the-docs) theme (MIT).

<div align="center">
<sub>Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.</sub>
</div>
`;
}

fs.rmSync(path.join(root, 'pages'), { recursive: true, force: true });
pages('en');
pages('fr');
fs.writeFileSync(path.join(root, 'README.md'), readme());
console.log(`${generated.length} pages and README.md written, ${total()} icons`);
