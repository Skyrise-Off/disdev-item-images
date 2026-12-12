// Builds the README and the website pages from the images/ folder.
// Run after adding or removing an image: node tools/build.js
// Then check: node tools/check-links.js
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const REPO = 'https://github.com/Skyrise-Off/disdev-item-images';
const SITE = 'https://skyrise-off.github.io/disdev-item-images/';
const DISCORD = 'https://discord.gg/DrSNm7w7tP';

// Category tree. dir = folder under images/; icon = card picture (an item of the category).
const CATEGORIES = [
  {
    slug: 'vehicle-keys', en: 'Vehicle keys', fr: 'Clés de véhicule',
    textEn: 'One key per GTA brand, plus generic families', textFr: 'Une clé par marque GTA, et des familles génériques',
    icon: 'vehicules/cles/voitures/vehicle_key_pegassi.png',
    children: [
      { slug: 'cars', dir: 'vehicules/cles/voitures', en: 'Cars', fr: 'Voitures', textEn: 'Car keys by brand', textFr: 'Clés de voiture par marque' },
      { slug: 'motorcycles', dir: 'vehicules/cles/motos', en: 'Motorcycles', fr: 'Motos', textEn: 'Motorcycle keys by brand', textFr: 'Clés de moto par marque' },
      { slug: 'boats', dir: 'vehicules/cles/bateaux', en: 'Boats', fr: 'Bateaux', textEn: 'Boat keys with floats', textFr: 'Clés de bateau avec flotteur' },
      { slug: 'aviation', dir: 'vehicules/cles/aviation', en: 'Aviation', fr: 'Aviation', textEn: 'Plane and helicopter keys', textFr: "Clés d'avion et d'hélicoptère" },
      { slug: 'families', dir: 'vehicules/cles/familles', en: 'Families', fr: 'Familles', textEn: 'Generic keys: classic, luxury, muscle…', textFr: 'Clés génériques : classique, luxe, muscle…' },
    ],
  },
  {
    slug: 'drugs', en: 'Drugs', fr: 'Drogues',
    textEn: 'Weed, cocaine and meth, from seed to bag', textFr: 'Weed, cocaïne et meth, de la graine au sachet',
    icon: 'drogues/weed/ddg_weed_bag.png',
    children: [
      { slug: 'weed', dir: 'drogues/weed', en: 'Weed', fr: 'Weed', textEn: 'Seeds, buds, bales and bags', textFr: 'Graines, têtes, ballots et sachets' },
      { slug: 'cocaine', dir: 'drogues/coke', en: 'Cocaine', fr: 'Cocaïne', textEn: 'Leaves, paste, powder and bricks', textFr: 'Feuilles, pâte, poudre et briques' },
      { slug: 'meth', dir: 'drogues/meth', en: 'Meth', fr: 'Meth', textEn: 'Precursors, crystals and pills', textFr: 'Précurseurs, cristaux et cachets' },
    ],
  },
  { slug: 'gang-tools', dir: 'outils-gangs', en: 'Gang tools', fr: 'Outils de gang', textEn: 'Lab supplies, packing and keys', textFr: 'Fournitures de labo, emballage et clés', icon: 'outils-gangs/ddg_hack_key.png' },
  { slug: 'heists', dir: 'braquages', en: 'Heists', fr: 'Braquages', textEn: 'Jewels, drills and hacking devices', textFr: 'Bijoux, perceuses et appareils de piratage', icon: 'braquages/disdev_jewel_diamond.png' },
  { slug: 'ballistics', dir: 'balistique', en: 'Ballistics', fr: 'Balistique', textEn: 'Bullet casings by calibre and evidence bag', textFr: 'Douilles par calibre et sachet de preuve', icon: 'balistique/disdev_casing_9mm.png' },
  { slug: 'business-government', dir: 'entreprises-gouvernement', en: 'Business and government', fr: 'Entreprises et gouvernement', textEn: 'Cash bag and licence', textFr: 'Sac de billets et licence', icon: 'entreprises-gouvernement/disdev_gov_licence.png' },
  { slug: 'tablets', dir: 'tablettes', en: 'Tablets', fr: 'Tablettes', textEn: 'Tablets in six colours, police tablet', textFr: 'Tablettes en six couleurs, tablette police', icon: 'tablettes/disdev_tablet_lemon.png' },
  {
    slug: 'archives', en: 'Archives', fr: 'Archives',
    textEn: 'Earlier versions, full size', textFr: 'Anciennes versions, en grand format',
    icon: 'archives/cles-sans-logo/vehicle_key_albany.png',
    children: [
      { slug: 'keys-without-logo', dir: 'archives/cles-sans-logo', en: 'Keys without logo', fr: 'Clés sans logo', textEn: 'The first vehicle keys', textFr: 'Les premières clés de véhicule', archive: true },
      { slug: 'first-versions', dir: 'archives/premieres-versions', en: 'First versions', fr: 'Premières versions', textEn: 'Items redrawn later', textFr: 'Objets redessinés depuis', archive: true },
    ],
  },
];

const T = {
  en: {
    home: 'Home', download: 'PNG 256', full: 'Full size', copy: 'Copy name', copied: 'Copied!', items: 'items', file: 'Download',
    tagline: 'Free item icons for FiveM inventories',
    intro: 'icons for **ox_inventory**, **qb-inventory** and any FiveM inventory. 256 × 256 PNG, transparent background, named after their item. Free under CC BY 4.0.',
    how: 'Click a category, then download an icon. Copy it into `ox_inventory/web/images/` (or `qb-inventory/html/images/`) and give it the name of your item.',
    leafIntro: 'Click **PNG 256** for the inventory icon, **Full size** for the original picture. The file name is the item name.',
    archiveIntro: 'Earlier versions, kept for history. Full size only.',
    switchTo: 'Français',
    footer: `Images by <a href="${DISCORD}">DisDev</a>, CC BY 4.0. Generated with AI (ChatGPT) and edited by DisDev. GTA brand logos belong to Rockstar Games. Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.`,
  },
  fr: {
    home: 'Accueil', download: 'PNG 256', full: 'Grand format', copy: 'Copier le nom', copied: 'Copié !', items: 'objets', file: 'Télécharger',
    tagline: "Icônes d'objets gratuites pour les inventaires FiveM",
    intro: "icônes pour **ox_inventory**, **qb-inventory** et tout inventaire FiveM. PNG 256 × 256, fond transparent, au nom de l'objet. Gratuites sous licence CC BY 4.0.",
    how: "Choisissez une catégorie, puis téléchargez une icône. Copiez-la dans `ox_inventory/web/images/` (ou `qb-inventory/html/images/`) avec le nom de votre objet.",
    leafIntro: "**PNG 256** : l'icône pour l'inventaire. **Grand format** : l'image d'origine. Le nom du fichier est le nom de l'objet.",
    archiveIntro: "Anciennes versions, gardées pour l'historique. Grand format uniquement.",
    switchTo: 'English',
  },
};

// Artwork slots: drop the files in assets/art/ and run the build again. Missing files fall back to item icons.
// banner.png: 1920 x 640 (3:1). categories/<slug>.png: 1280 x 800 (16:10), one per top category.
const ART = 'assets/art';
const art = (rel) => (fs.existsSync(path.join(root, ART, rel)) ? `${ART}/${rel}` : null);
const categoryArt = (cat) => art(`categories/${cat.slug}.png`);

const pngs = (dir) => {
  const full = path.join(root, 'images', dir);
  return fs.existsSync(full) ? fs.readdirSync(full).filter((f) => f.endsWith('.png')).sort() : [];
};
const count = (cat) => (cat.children ? cat.children.reduce((n, c) => n + count(c), 0) : pngs(cat.dir).length);
const iconOf = (cat) => cat.icon && cat.icon.includes('/') ? cat.icon : `${cat.dir}/${pngs(cat.dir)[0]}`;
const url = (lang, ...slugs) => (lang === 'fr' ? '/fr/' : '/') + slugs.map((s) => s + '/').join('');
const yaml = (s) => JSON.stringify(s);

function cardsYaml(lang, items, parentSlugs) {
  return items.map((c) => [
    `  - title: ${yaml(c[lang])}`,
    `    url: ${url(lang, ...parentSlugs, c.slug)}`,
    categoryArt(c) ? `    image: /${categoryArt(c)}\n    fit: art` : `    image: /images/${iconOf(c)}`,
    `    text: ${yaml(`${c[lang === 'fr' ? 'textFr' : 'textEn']} · ${count(c)} ${T[lang].items}`)}`,
  ].join('\n')).join('\n');
}

function frontMatter(fields) {
  return '---\n' + Object.entries(fields).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}: ${v}`).join('\n') + '\n---\n';
}

function itemGrid(lang, cat) {
  const t = T[lang];
  const cards = pngs(cat.dir).map((file) => {
    const name = file.slice(0, -4);
    const icon = `{{ '/images/${cat.dir}/${file}' | relative_url }}`;
    const source = `images/${cat.dir}/sources/${file}`;
    const links = cat.archive
      ? `<a class="btn btn-primary" href="${icon}" download>${t.file}</a>`
      : `<a class="btn btn-primary" href="${icon}" download>${t.download}</a>` +
        (fs.existsSync(path.join(root, source)) ? `<a class="btn" href="{{ '/${source}' | relative_url }}" download>${t.full}</a>` : '');
    return `<div class="item-card" id="${name}"><span class="item-media"><img src="${icon}" alt="${name}" loading="lazy" width="256" height="256"></span>` +
      `<code class="item-name">${name}</code><span class="item-actions">${links}<button type="button" class="btn item-copy" data-copy="${name}" data-done="${t.copied}">${t.copy}</button></span></div>`;
  });
  return `<div class="item-grid">\n${cards.join('\n')}\n</div>\n`;
}

function breadcrumb(lang, trail) {
  // Manual breadcrumb for French pages (the sidebar shows the English tree).
  if (lang !== 'fr') return '';
  const link = (href, text) => `<a href="{{ '${href}' | relative_url }}">${text}</a>`;
  const parts = [link('/fr/', T.fr.home)];
  trail.forEach((c, i) => parts.push(i === trail.length - 1 ? `<span>${c.fr}</span>` : link(url('fr', ...trail.slice(0, i + 1).map((x) => x.slug)), c.fr)));
  return `<nav class="fr-crumbs" aria-label="Fil d'Ariane">${parts.join(' › ')}</nav>\n\n`;
}

const generated = [];
function langSwitch(lang, altUrl) {
  const other = lang === 'fr' ? 'en' : 'fr';
  return `<a class="lang-switch lang-switch--inline" href="{{ '${altUrl}' | relative_url }}" hreflang="${other}" lang="${other}">${T[lang].switchTo}</a>\n\n`;
}

function write(rel, content) {
  const lang = rel.split('/')[1];
  const alt = (content.match(/^alt_url: (\S+)/m) || [])[1];
  if (alt) content = content.replace(/^(---\n[\s\S]*?\n---\n)/, (fm) => fm + '\n' + langSwitch(lang, alt));
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  generated.push(rel);
}

function pages(lang) {
  const t = T[lang];
  const other = lang === 'en' ? 'fr' : 'en';
  const fr = lang === 'fr';
  const total = CATEGORIES.filter((c) => c.slug !== 'archives').reduce((n, c) => n + count(c), 0);
  const common = (trail) => ({
    lang,
    alt_url: url(other, ...trail.map((c) => c.slug)),
    nav_exclude: fr ? 'true' : undefined,
    search_exclude: fr ? 'true' : undefined,
  });

  write(`pages/${lang}/index.md`, frontMatter({
    title: fr ? yaml('Accueil') : yaml('Home'),
    nav_order: fr ? undefined : 1,
    permalink: url(lang),
    ...common([]),
    cards: '\n' + cardsYaml(lang, CATEGORIES, []),
  }) + `${art('banner.png') ? `\n![DisDev Item Images]({{ '/${art('banner.png')}' | relative_url }}){: .home-banner }\n` : ''}
# DisDev Item Images
{: .fs-9 }

${t.tagline}.
{: .fs-6 .fw-300 }

**${total}** ${t.intro}

${t.how}

{% include cards.html items=page.cards %}
`);

  CATEGORIES.forEach((cat, i) => {
    const textKey = fr ? 'textFr' : 'textEn';
    const head = (c, trail, extra) => frontMatter({
      title: yaml(c[lang]),
      ...extra,
      permalink: url(lang, ...trail.map((x) => x.slug)),
      ...common(trail),
    });
    if (cat.children) {
      write(`pages/${lang}/${cat.slug}/index.md`, head(cat, [cat], {
        nav_order: fr ? undefined : i + 2, has_children: fr ? undefined : 'true', has_toc: 'false',
        cards: '\n' + cardsYaml(lang, cat.children, [cat.slug]),
      }) + `\n${breadcrumb(lang, [cat])}# ${cat[lang]}\n\n${cat[textKey]}.\n\n{% include cards.html items=page.cards %}\n`);
      cat.children.forEach((child, j) => {
        write(`pages/${lang}/${cat.slug}/${child.slug}.md`, head(child, [cat, child], {
          nav_order: fr ? undefined : j + 1, parent: fr ? undefined : yaml(cat.en),
        }) + `\n${breadcrumb(lang, [cat, child])}# ${child[lang]}\n\n${child[textKey]} · ${count(child)} ${t.items}. ${child.archive ? t.archiveIntro : t.leafIntro}\n\n${itemGrid(lang, child)}`);
      });
    } else {
      write(`pages/${lang}/${cat.slug}.md`, head(cat, [cat], { nav_order: fr ? undefined : i + 2 }) +
        `\n${breadcrumb(lang, [cat])}# ${cat[lang]}\n\n${cat[textKey]} · ${count(cat)} ${t.items}. ${t.leafIntro}\n\n${itemGrid(lang, cat)}`);
    }
  });
}

function readme() {
  const total = CATEGORIES.filter((c) => c.slug !== 'archives').reduce((n, c) => n + count(c), 0);
  const leaves = [];
  CATEGORIES.forEach((c) => (c.children ? c.children.forEach((k) => leaves.push([c, k])) : leaves.push([null, c])));
  const rows = leaves.filter(([p]) => !p || p.slug !== 'archives').map(([p, c]) => {
    const name = p ? `${p.en}: ${c.en}` : c.en;
    const preview = pngs(c.dir).slice(0, 4).map((f) => `<img src="images/${c.dir}/${f}" width="56" alt="${f.slice(0, -4)}">`).join(' ');
    return `| [**${name}**](${SITE}${(p ? p.slug + '/' : '') + c.slug}/) | ${pngs(c.dir).length} | ${preview} | [\`images/${c.dir}/\`](images/${c.dir}) |`;
  });
  const hero = ['vehicules/cles/voitures/vehicle_key_pegassi.png', 'drogues/weed/ddg_weed_bag.png', 'braquages/disdev_jewel_diamond.png', 'outils-gangs/ddg_hack_key.png', 'tablettes/disdev_tablet_lemon.png', 'balistique/disdev_casing_9mm.png', 'drogues/coke/ddg_coke_brick.png', 'braquages/disdev_jewel_watch.png']
    .map((f) => `<img src="images/${f}" width="84" alt="${path.basename(f, '.png')}">`).join('');
  const top = art('banner.png') ? `<img src="${art('banner.png')}" alt="DisDev Item Images: free item icons for FiveM inventories" width="100%">` : hero;
  return `<div align="center">

${top}

# DisDev Item Images

[![Icons](https://img.shields.io/badge/icons-${total}-7C3AED?style=for-the-badge)](${SITE})
[![License](https://img.shields.io/badge/license-CC%20BY%204.0-7C3AED?style=for-the-badge)](LICENSE)
[![Website](https://img.shields.io/badge/website-browse-7C3AED?style=for-the-badge)](${SITE})
[![Discord](https://img.shields.io/badge/Discord-join%20us-5865F2?style=for-the-badge&logo=discord&logoColor=white)](${DISCORD})

**Free item icons for FiveM inventories. Pick, download, drop in.**

[Browse the icons](${SITE}) · [Quick start](#quick-start) · [Gallery](#gallery) · [License](#license) · [Discord](${DISCORD})

</div>

## What it is

${total} item icons made for the DisDev scripts, free for every FiveM server. They work with **ox_inventory**, **qb-inventory** and any inventory that shows PNG pictures.

- **Ready for the inventory.** 256 × 256 PNG, transparent background, one file per item.
- **Named after the item.** \`ddg_weed_bag.png\` is the picture of the item \`ddg_weed_bag\`.
- **Full size included.** Most icons come with their original picture in a \`sources/\` folder, to crop or edit.
- **Sorted by category.** Vehicle keys for every GTA brand, drugs, heists, tools, ballistics, tablets.
- **One website to browse them.** Categories, search, one-click download: [${SITE.replace('https://', '')}](${SITE})
- **Free for paid servers too.** CC BY 4.0: credit DisDev and you are done.

## Quick start

1. Find your icon on the [website](${SITE}) and click **PNG 256**, or take it from the [\`images/\`](images) folder.
2. Copy it into your inventory's image folder:
   - **ox_inventory**: \`ox_inventory/web/images/\`
   - **qb-inventory**: \`qb-inventory/html/images/\`
3. The file name must be the item name. Rename the file if your item has another name.
4. Restart the inventory.

> [!TIP]
> Need everything? [Download the whole repository](${REPO}/archive/refs/heads/main.zip) (about 200 MB, full-size pictures included).

## Gallery

| Category | Icons | Preview | Folder |
|---|:-:|---|---|
${rows.join('\n')}

Earlier versions are kept in [\`images/archives/\`](images/archives).

## License

The images are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Use, edit and share them, in free or paid servers and scripts, as long as you credit DisDev:

\`\`\`text
Item images by DisDev (${DISCORD}), CC BY 4.0
\`\`\`

The vehicle brand logos on the keys are fictional brands from Grand Theft Auto V. They belong to Rockstar Games and are not covered by the CC BY 4.0 license.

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
console.log(`${generated.length} pages and README.md written`);
