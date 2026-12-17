// README.md (English) and README.fr.md (French), generated from the images folder.
// The layout (cover, badges, gallery) is shared; every sentence lives in COPY, one block per language.
const path = require('path');
const { REPO, SITE, DISCORD, PATREON, ZIP_ICONS, ZIP_SOURCES, RELEASE, LANGS, name, dirOf, pngs, leaves, total } = require('./catalog');

// Cover of the README (also the social preview image of the repository, see .github/assets/).
const COVER = '.github/assets/cover.webp';

// Tokens: {N} icon count, {LANGS} number of website languages. Link targets are filled in by sections() below.
const COPY = {
  en: {
    file: 'README.md',
    other: ['Français', 'README.fr.md'],
    alt: 'DisDev Item Images: free item icons for FiveM inventories',
    tagline: '**Free item icons for FiveM inventories. Find, download, drop in.**',
    nav: ['Browse the icons', 'Download all', 'Quick start', 'Gallery', 'License'],
    whatTitle: 'What it is',
    what: `{N} item icons, free for every FiveM server. They work with **ox_inventory**, **qb-inventory** and any inventory that shows PNG pictures.`,
    bullets: [
      '**Ready for the inventory.** 256 × 256 PNG, transparent background, one file per item.',
      '**Familiar names.** `weed_baggy.png`, `coke_brick.png`, `power_drill.png`, `car_key_pegassi.png`: the file name is the item name.',
      '**Full size included.** Most icons come with their original picture in a `sources/` folder, to crop or edit.',
      '**Sorted by what they are.** Three groups on the website: **Everyday** (keys, documents, clothing, food, drink, tobacco, medical, cleaning and household, outdoor and camping, sport and leisure), **Jobs and tools** (vehicle parts, construction and DIY, garden and farming, electronics, packaging, fishing and hunting, mining) and **Crime and police** (burglary and breaching, drugs, money and valuables, restraints, ammo and forensics). The big categories are split in sub-groups (engine and fluids, wheels and brakes, hand tools, power tools…). GTA brand items (Burger Shot, eCola, Sprunk, Redwood…) sit in the category of what they are.',
      '**A website to find them fast.** Live filter, categories, large preview, one-click download, and item definitions ready to paste for ox_inventory, QBCore and ESX: [{SITE_SHORT}]({SITE})',
      '**Free for paid servers too.** CC0 1.0 (public domain): no credit required.',
    ],
    quickTitle: 'Quick start',
    quick: [
      'Find your icon on the [website]({SITE}) and click **Download PNG**, or take it from the [`images/`](images) folder.',
      'Copy it into your inventory\'s image folder:\n   - **ox_inventory**: `ox_inventory/web/images/`\n   - **qb-inventory**: `qb-inventory/html/images/`',
      'The file name must be the item name (`weed_baggy.png` for the item `weed_baggy`). Rename the file if your item has another name.',
      'Restart the inventory.',
    ],
    direct: '**Direct link to any icon** (to use in a script, a web page or a download tool): `{RELEASE}<item>.png`, for example [`{RELEASE}power_drill.png`]({RELEASE}power_drill.png). The link always serves the newest version.',
    tip: 'Need everything? Download [every icon in one zip]({ZIP_ICONS}) or [every full-size picture]({ZIP_SOURCES}) from the [latest release]({REPO}/releases/latest).',
    galleryTitle: 'Gallery',
    galleryHead: '| Category | Icons | Preview |',
    layoutTitle: 'Repository layout',
    layout: `images/<category>/<item>.png           256 x 256 icons, file name = item name
images/<category>/sources/<item>.png   full-size pictures (served from GitHub, not part of the website build)
languages/<code>/                      website pages, one folder per language (generated)
assets/                                website styles, scripts, icons and artwork
tools/build.js                         builds the website pages and the READMEs, then checks every link
tools/check-backlog.mjs                checks docs/BACKLOG.md (icons still to make) against the images folder
tools/i18n.js                          website texts in every language
tools/release.js                       prepares the files of a GitHub release (dist/)
tools/previews.js                      makes the large lightbox previews (assets/previews/) from sources/`,
    adding: 'Adding an icon: drop it in `images/<category>/` (and its full-size picture in `sources/`), then run:',
    licenseTitle: 'License',
    license: 'Our work in this repository (images, website and tools) is released under [CC0 1.0 Universal](LICENSE): public domain. Use, edit and share it, in free or paid servers and scripts, with no credit required. A credit is always welcome:',
    trademark: '**Trademark notice.** CC0 covers only our own work. The fictional brand names and logos from Grand Theft Auto V shown on some icons (vehicle keys and the items of GTA brands: Burger Shot, eCola, Sprunk and others) belong to Rockstar Games and Take-Two Interactive. They are not covered by CC0 and no right to them is granted. This project is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Using these icons is your own responsibility.',
    moreTitle: 'More from DisDev',
    moreIntro: 'Free and open source projects from the same team:',
    contribTitle: 'Contributing',
    contrib: 'New icons are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md) (format, names, categories). Each release is listed in the [changelog](CHANGELOG.md). Everyone follows our [code of conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md).',
    helpTitle: 'Help',
    help: ['**Question:** open a ticket on our [Discord]({DISCORD}).', '**Missing icon or broken file:** [open an issue]({REPO}/issues/new/choose).'],
    translations: 'The website is available in {LANGS} languages. Translations are machine-assisted: corrections are welcome in an issue.',
    support: 'If these icons are useful to you, a star helps others find them. You can also support our free work on [Patreon]({PATREON}): it is optional, and the icons stay free for everyone.',
    creditsTitle: 'Credits',
    credits: [
      'Images by [DisDev]({DISCORD}), CC0 1.0 (GTA brand names and logos excepted, see above). Generated with AI (ChatGPT) and edited by DisDev. Cover also generated with AI (ChatGPT).',
      'Website: [Just the Docs](https://github.com/just-the-docs/just-the-docs) theme (MIT).',
      'Icons: [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0 1.0) for the Discord, GitHub and Patreon logos.',
    ],
    creditLine: 'Item images by DisDev ({DISCORD})',
    footer: 'Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.',
  },
  fr: {
    file: 'README.fr.md',
    other: ['English', 'README.md'],
    alt: 'DisDev Item Images : icônes d\'objets gratuites pour les inventaires FiveM',
    tagline: '**Des icônes d\'objets gratuites pour les inventaires FiveM. On cherche, on télécharge, on dépose.**',
    nav: ['Parcourir les icônes', 'Tout télécharger', 'Démarrage rapide', 'Galerie', 'Licence'],
    whatTitle: 'De quoi s\'agit-il',
    what: `{N} icônes d'objets, gratuites pour tous les serveurs FiveM. Elles fonctionnent avec **ox_inventory**, **qb-inventory** et tout inventaire qui affiche des images PNG.`,
    bullets: [
      '**Prêtes pour l\'inventaire.** PNG 256 × 256, fond transparent, un fichier par objet.',
      '**Des noms familiers.** `weed_baggy.png`, `coke_brick.png`, `power_drill.png`, `car_key_pegassi.png` : le nom du fichier est le nom de l\'objet.',
      '**Taille d\'origine incluse.** La plupart des icônes ont leur image d\'origine dans un dossier `sources/`, pour la recadrer ou la retoucher.',
      '**Classées par ce qu\'elles sont.** Trois groupes sur le site : **Quotidien** (clés, documents, vêtements, nourriture, boissons, tabac, médical, ménage et maison, plein air et camping, sport et loisirs), **Métiers et outils** (pièces auto, bricolage et chantier, jardin et agriculture, électronique, emballage, pêche et chasse, mine) et **Crime et police** (cambriolage et effraction, drogues, argent et objets de valeur, entraves, munitions et indices). Les grandes catégories sont découpées en sous-groupes. Les objets de marques GTA (Burger Shot, eCola, Sprunk, Redwood…) sont rangés dans la catégorie de ce qu\'ils sont.',
      '**Un site pour trouver vite.** Filtre en direct, catégories, grand aperçu, téléchargement en un clic et définitions d\'objets prêtes à coller pour ox_inventory, QBCore et ESX : [{SITE_SHORT}]({SITE}fr/)',
      '**Gratuites aussi pour les serveurs payants.** CC0 1.0 (domaine public) : aucun crédit obligatoire.',
    ],
    quickTitle: 'Démarrage rapide',
    quick: [
      'Trouvez votre icône sur le [site]({SITE}fr/) et cliquez sur **Télécharger PNG**, ou prenez-la dans le dossier [`images/`](images).',
      'Copiez-la dans le dossier d\'images de votre inventaire :\n   - **ox_inventory** : `ox_inventory/web/images/`\n   - **qb-inventory** : `qb-inventory/html/images/`',
      'Le nom du fichier doit être le nom de l\'objet (`weed_baggy.png` pour l\'objet `weed_baggy`). Renommez le fichier si votre objet a un autre nom.',
      'Redémarrez l\'inventaire.',
    ],
    direct: '**Lien direct vers n\'importe quelle icône** (pour un script, une page web ou un outil de téléchargement) : `{RELEASE}<objet>.png`, par exemple [`{RELEASE}power_drill.png`]({RELEASE}power_drill.png). Le lien donne toujours la dernière version.',
    tip: 'Besoin de tout ? Téléchargez [toutes les icônes en un zip]({ZIP_ICONS}) ou [toutes les images d\'origine]({ZIP_SOURCES}) depuis la [dernière version]({REPO}/releases/latest).',
    galleryTitle: 'Galerie',
    galleryHead: '| Catégorie | Icônes | Aperçu |',
    layoutTitle: 'Organisation du dépôt',
    layout: null, // same listing as the English README: file names are not translated
    adding: 'Ajouter une icône : déposez-la dans `images/<catégorie>/` (et son image d\'origine dans `sources/`), puis lancez :',
    licenseTitle: 'Licence',
    license: 'Notre travail dans ce dépôt (images, site et outils) est publié sous [CC0 1.0 Universal](LICENSE) : domaine public. Utilisez-le, modifiez-le et partagez-le, sur des serveurs et des scripts gratuits ou payants, sans crédit obligatoire. Un crédit fait toujours plaisir :',
    trademark: '**Mention de marques.** CC0 ne couvre que notre propre travail. Les noms de marques et logos fictifs de Grand Theft Auto V visibles sur certaines icônes (clés de véhicules et objets des marques GTA : Burger Shot, eCola, Sprunk et d\'autres) appartiennent à Rockstar Games et Take-Two Interactive. Ils ne sont pas couverts par CC0 et aucun droit n\'est accordé dessus. Ce projet n\'est ni affilié à Rockstar Games ou Take-Two Interactive, ni approuvé par eux. L\'usage de ces icônes est sous votre responsabilité.',
    moreTitle: 'Plus de DisDev',
    moreIntro: 'Des projets gratuits et open source, de la même équipe :',
    contribTitle: 'Contribuer',
    contrib: 'Les nouvelles icônes sont les bienvenues : lisez [CONTRIBUTING.md](CONTRIBUTING.md) (en anglais : format, noms, catégories). Chaque version est listée dans le [journal des modifications](CHANGELOG.md). Chacun respecte notre [code de conduite](CODE_OF_CONDUCT.md). Pour signaler un problème de sécurité : [SECURITY.md](SECURITY.md) (en anglais).',
    helpTitle: 'Aide',
    help: ['**Question :** ouvrez un ticket sur notre [Discord]({DISCORD}).', '**Icône manquante ou fichier cassé :** [ouvrez une issue]({REPO}/issues/new/choose).'],
    translations: 'Le site existe en {LANGS} langues. Les traductions sont assistées par machine : les corrections sont bienvenues dans une issue.',
    support: 'Si ces icônes vous servent, une étoile aide d\'autres personnes à les trouver. Vous pouvez aussi soutenir notre travail gratuit sur [Patreon]({PATREON}) : c\'est facultatif, et les icônes restent gratuites pour tous.',
    creditsTitle: 'Crédits',
    credits: [
      'Images par [DisDev]({DISCORD}), CC0 1.0 (noms de marques et logos GTA exceptés, voir plus haut). Générées avec une IA (ChatGPT) et retouchées par DisDev. Couverture aussi générée avec une IA (ChatGPT).',
      'Site : thème [Just the Docs](https://github.com/just-the-docs/just-the-docs) (MIT).',
      'Icônes : [Lucide](https://lucide.dev) (ISC) et [Simple Icons](https://simpleicons.org) (CC0 1.0) pour les logos Discord, GitHub et Patreon.',
    ],
    creditLine: 'Item images by DisDev ({DISCORD})',
    footer: 'Non affilié à Rockstar Games ni à Take-Two Interactive, et non approuvé par eux.',
  },
};

// Other public DisDev projects (this one is left out): [title, repository, English line, French line].
const MORE_ALL = [
  ['DisDev IPL', 'disdev-ipl', 'every GTA V and GTA Online interior and map state in one free FiveM resource (MIT).', 'tous les intérieurs et états de carte de GTA V et GTA Online dans une seule ressource FiveM gratuite (MIT).'],
  ['DisDev GTA Docs', 'disdev-gta-docs', 'documentation for FiveM developers: GTA V game data and FiveM essentials, in 14 languages (CC0).', 'documentation pour les développeurs FiveM : données de GTA V et bases de FiveM, en 14 langues (CC0).'],
  ['DisDev Item Images', 'disdev-item-images', 'free item icons for FiveM inventories (CC0).', 'icônes d’objets gratuites pour les inventaires FiveM (CC0).'],
  ['DisDev GTA5 Minigames', 'disdev-gta5-minigames', 'the GTA V minigames (hacking, drilling, safe cracking) for FiveM developers (MIT).', 'les minijeux de GTA V (piratage, perçage, coffre-fort) pour les développeurs FiveM (MIT).'],
  ['DisDev ox_target', 'disdev-ox-target', 'proximity prompts for ox_target: walk up and press E (MIT).', 'invites de proximité pour ox_target : approchez-vous et appuyez sur E (MIT).'],
  ['DisDev Vehicles', 'disdev-vehicles', 'keys, locks, doors, seats, trunks, theft and fuel for FiveM vehicles (MIT).', 'clés, verrouillage, portes, sièges, coffres, vol et carburant pour les véhicules FiveM (MIT).'],
];
const MORE = MORE_ALL.filter((m) => m[1] !== 'disdev-item-images');

/** Replaces the {TOKENS} of a COPY sentence. */
function fill(text) {
  const values = {
    N: total(), LANGS: LANGS.length, SITE, SITE_SHORT: SITE.replace('https://', ''), REPO, DISCORD, PATREON, RELEASE, ZIP_ICONS, ZIP_SOURCES,
  };
  return text.replace(/\{([A-Z_]+)\}/g, (match, key) => (key in values ? values[key] : match));
}

/** One gallery row per folder that holds icons: link, icon count and 5 small previews. */
function galleryRows(lang) {
  const site = lang === 'en' ? SITE : `${SITE}${lang}/`;
  return leaves().map(([parent, cat]) => {
    const dir = dirOf(cat, parent);
    const files = pngs(dir);
    const preview = files.slice(0, 5).map((f) => `<img src="images/${dir}/${f}" width="56" alt="${f.slice(0, -4)}">`).join(' ');
    const title = parent ? `${name(lang, parent)}: ${name(lang, cat)}` : name(lang, cat);
    return `| [**${title}**](${site}${dir}/) | ${files.length} | ${preview} |`;
  });
}

/** Cover, title and badges. */
function header(c, lang) {
  const top = `<img src="${COVER}" alt="${c.alt}" width="100%">`;
  const home = lang === 'en' ? SITE : `${SITE}${lang}/`;
  const [browse, all, quick, gallery, license] = c.nav;
  return `<div align="center">

${top}

# DisDev Item Images

${c.tagline}

[![Release](https://img.shields.io/github/v/release/Skyrise-Off/disdev-item-images?style=for-the-badge&color=7C3AED&label=release)](${REPO}/releases/latest)
[![License](https://img.shields.io/badge/license-CC0%201.0-7C3AED?style=for-the-badge)](LICENSE)
[![Discord](https://img.shields.io/badge/Discord-join%20us-5865F2?style=for-the-badge&logo=discord&logoColor=white)](${DISCORD})
[![Patreon](https://img.shields.io/badge/Patreon-support-F96854?style=for-the-badge&logo=patreon&logoColor=white)](${PATREON})

[${browse}](${home}) · [${all}](${ZIP_ICONS}) · [${quick}](#${anchor(c.quickTitle)}) · [${gallery}](#${anchor(c.galleryTitle)}) · [${license}](#${anchor(c.licenseTitle)}) · [${c.other[0]}](${c.other[1]})

</div>`;
}

/** GitHub heading anchor: lower case, spaces to dashes (accents are kept by GitHub). */
const anchor = (title) => title.toLowerCase().replace(/ /g, '-');

/** The README of one language ('en' or 'fr'). */
function readme(lang = 'en') {
  const c = COPY[lang];
  const en = COPY.en;
  const layout = c.layout || en.layout;
  return `${header(c, lang)}

## ${c.whatTitle}

${fill(c.what)}

${c.bullets.map((b) => `- ${fill(b)}`).join('\n')}

## ${c.quickTitle}

${c.quick.map((step, i) => `${i + 1}. ${fill(step)}`).join('\n')}

${fill(c.direct)}

> [!TIP]
> ${fill(c.tip)}

## ${c.galleryTitle}

${c.galleryHead}
|---|:-:|---|
${galleryRows(lang).join('\n')}

## ${c.layoutTitle}

\`\`\`text
${layout}
\`\`\`

${c.adding}

\`\`\`sh
node tools/build.js
\`\`\`

## ${c.contribTitle}

${c.contrib}

## ${c.helpTitle}

${c.help.map((h) => `- ${fill(h)}`).join('\n')}

${fill(c.translations)}

${fill(c.support)}

## ${c.moreTitle}

${c.moreIntro}

${MORE.map(([title, repo, en, fr]) => `- [${title}](https://github.com/Skyrise-Off/${repo})${lang === 'en' ? ':' : ' :'} ${lang === 'en' ? en : fr}`).join('\n')}

## ${c.creditsTitle}

${c.credits.map((line) => `- ${fill(line)}`).join('\n')}

## ${c.licenseTitle}

${c.license}

\`\`\`text
${fill(c.creditLine)}
\`\`\`

> [!IMPORTANT]
> ${c.trademark}

<div align="center">
<sub>${c.footer}</sub>
</div>
`;
}

/** Every generated README: [file name, content]. */
const readmes = () => Object.keys(COPY).map((lang) => [COPY[lang].file, readme(lang)]);

module.exports = { readme, readmes, COPY };
