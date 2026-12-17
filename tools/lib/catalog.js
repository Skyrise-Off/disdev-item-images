// What the site shows: the category tree, the image files and the texts.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const REPO = 'https://github.com/Skyrise-Off/disdev-item-images';
const SITE = 'https://skyrise-off.github.io/disdev-item-images/';
const DISCORD = 'https://discord.gg/DrSNm7w7tP';
const PATREON = 'https://www.patreon.com/disdevoff';

// Public repository stats (README header and website home): [label, badge image, link].
const BADGE = 'style=flat-square&labelColor=23252f&color=7c3aed';
const GH = REPO.replace('https://github.com/', '');
// Release assets (made by tools/release.js); "latest" always points to the newest release.
const ZIP_ICONS = `${REPO}/releases/latest/download/disdev-item-images-icons.zip`;
const ZIP_SOURCES = `${REPO}/releases/latest/download/disdev-item-images-sources.zip`;
// Every 256 px icon is also a release asset, so GitHub counts its downloads (assets/js/items.js shows the count).
const RELEASE = `${REPO}/releases/latest/download/`;
const assetUrl = (file) => RELEASE + file;
const STATS = [
  ['Release', `https://img.shields.io/github/v/release/${GH}?${BADGE}`, `${REPO}/releases/latest`],
  ['Stars', `https://img.shields.io/github/stars/${GH}?${BADGE}`, REPO],
  ['Forks', `https://img.shields.io/github/forks/${GH}?${BADGE}`, `${REPO}/forks`],
  ['Watchers', `https://img.shields.io/github/watchers/${GH}?${BADGE}`, REPO],
  ['Last commit', `https://img.shields.io/github/last-commit/${GH}?${BADGE}`, `${REPO}/commits/main`],
  ['Commit activity', `https://img.shields.io/github/commit-activity/m/${GH}?${BADGE}`, `${REPO}/graphs/commit-activity`],
  ['Repository size', `https://img.shields.io/github/repo-size/${GH}?${BADGE}`, REPO],
  ['Contributors', `https://img.shields.io/github/contributors/${GH}?${BADGE}`, `${REPO}/graphs/contributors`],
];

// Category tree. The slug is the folder under images/, the page address and the icon id in assets/icons/sprite.svg.
// featured = the 3 icons shown side by side on the category card (path under images/<slug>/, without .png). Without it: the first 3 icons of the folder.
const CATEGORIES = [
  // Everyday
  { slug: 'keys', featured: ['car/car_key_pegassi', 'motorcycle/motorcycle_key_dinka', 'boat/boat_key_dinka'], children: ['car', 'motorcycle', 'boat', 'aircraft', 'generic'].map((slug) => ({ slug })) },
  { slug: 'documents', featured: ['id_card', 'passport', 'driver_license'] },
  { slug: 'clothing', featured: ['balaclava', 'armor_vest', 'sunglasses'] },
  { slug: 'food', featured: ['burger', 'apple', 'donut'] },
  { slug: 'drink', featured: ['sprunk', 'coffee', 'wine_bottle'] },
  { slug: 'tobacco', featured: ['cigarette_pack', 'lighter', 'cigarette_carton'] },
  { slug: 'medical', featured: ['medikit', 'bandage', 'syringe'] },
  { slug: 'household', featured: ['mop', 'sponge', 'fire_extinguisher'] },
  { slug: 'outdoor', featured: ['tent', 'lantern', 'compass'] },
  { slug: 'sport', featured: ['dumbbell', 'soccer_ball', 'skateboard'] },
  // Jobs and tools
  { slug: 'vehicle-parts', featured: ['engine_block', 'turbocharger', 'car_jack'] },
  { slug: 'construction', featured: ['power_drill', 'wrench', 'hammer'] },
  { slug: 'garden', featured: ['rake', 'watering_can', 'garden_shears'] },
  { slug: 'electronics', featured: ['tablet_yellow', 'radio', 'hacking_device'] },
  { slug: 'packaging', featured: ['empty_baggies', 'cardboard_box', 'briefcase'] },
  { slug: 'fishing', featured: ['fishingrod', 'fish', 'tackle_box'] },
  { slug: 'mining', featured: ['pickaxe', 'gold_nugget', 'iron_bar'] },
  // Crime and police
  { slug: 'burglary', featured: ['crowbar', 'lockpick_set', 'bolt_cutters'] },
  { slug: 'drugs', featured: ['weed/weed_baggy', 'cocaine/coke_brick', 'meth/meth_baggy'], children: ['weed', 'cocaine', 'meth', 'lab-supplies'].map((slug) => ({ slug })) },
  { slug: 'valuables', featured: ['diamond', 'goldbar', 'money'] },
  { slug: 'police', featured: ['handcuffs', 'police_badge', 'wheel_clamp'] },
  { slug: 'restraints', featured: ['zipties', 'rope'] },
  { slug: 'ammo-forensics', featured: ['pistol_ammo', 'casing_9mm', 'shotgun_shell_12ga'] },
];

// Old category addresses (food-drink and fishing-mining split in 2.0.0, tools in 3.1.0). Each keeps a small page that sends visitors to the new category of the item
// in the address (#apple), or to the first new category.
const MOVED = [
  { slug: 'food-drink', to: ['food', 'drink'] },
  { slug: 'fishing-mining', to: ['fishing', 'mining'] },
  { slug: 'tools', to: ['vehicle-parts', 'construction', 'garden', 'outdoor', 'sport', 'household', 'burglary'] },
];

const LANGS = require('../i18n');
const { GROUPS, SUBGROUPS } = require('./groups');
const { label } = require('./groups-i18n');
const T = Object.fromEntries(LANGS.map((l) => [l.code, l]));
// "1 item" / "12 items"
const unit = (lang, n) => (n === 1 ? T[lang].item : T[lang].items);
const name = (lang, cat) => T[lang].cat[cat.slug][0];
// Card and page text: generated from the sub-group labels when the category has some (so it always matches the content), else written in i18n.js.
const text = (lang, cat) => (SUBGROUPS[cat.slug] ? SUBGROUPS[cat.slug].map(([id]) => label(lang, `${cat.slug}.${id}`)).join(' / ') : T[lang].cat[cat.slug][1]);

// A top category's folder is its slug; a sub-category's folder is parent/child.
const dirOf = (cat, parent) => (parent ? `${parent.slug}/${cat.slug}` : cat.slug);

// DD_COMMITTED_ONLY=1 node tools/build.js builds the site from the icons already committed in Git (ignores new files still being added).
const committed = process.env.DD_COMMITTED_ONLY
  ? new Set(require('child_process').execFileSync('git', ['ls-files', 'images'], { cwd: ROOT, encoding: 'utf8' }).split('\n'))
  : null;

/** Sorted PNG file names of one image folder. */
function pngs(dir) {
  const full = path.join(ROOT, 'images', dir);
  const files = fs.existsSync(full) ? fs.readdirSync(full).filter((f) => f.endsWith('.png')).sort() : [];
  return committed ? files.filter((f) => committed.has(`images/${dir}/${f}`)) : files;
}

/** Every folder that holds icons, as [parent or null, category]. */
const leaves = () => CATEGORIES.flatMap((c) => (c.children ? c.children.map((k) => [c, k]) : [[null, c]]));
const count = (cat, parent) => (cat.children ? cat.children.reduce((n, k) => n + pngs(dirOf(k, cat)).length, 0) : pngs(dirOf(cat, parent)).length);
const total = () => leaves().reduce((n, [p, c]) => n + pngs(dirOf(c, p)).length, 0);

/** Paths under images/ of the 3 icons shown on a category card. */
function cardImages(cat, parent) {
  if (cat.featured) {
    const paths = cat.featured.map((f) => `${cat.slug}/${f}.png`);
    const missing = paths.filter((p) => !fs.existsSync(path.join(ROOT, 'images', p)));
    if (missing.length) throw new Error(`featured icon not found: ${missing.join(', ')}`);
    return paths;
  }
  const dir = dirOf(cat, parent);
  return pngs(dir).slice(0, 3).map((f) => `${dir}/${f}`);
}

/** Full-size picture of an icon: a release asset named <item>_full.png (sources are not part of the website build). */
function sourceUrl(dir, file) {
  return fs.existsSync(path.join(ROOT, 'images', dir, 'sources', file)) ? assetUrl(file.replace(/\.png$/, '_full.png')) : null;
}

// Artwork slots (assets/art/README.md). Missing files fall back to item icons.
function art(base) {
  for (const ext of ['webp', 'png', 'jpg']) {
    const rel = `assets/art/${base}.${ext}`;
    if (fs.existsSync(path.join(ROOT, rel))) return rel;
  }
  return null;
}

/** Sub-groups of a category with their icons: [{ id, label key, items }]; icons not listed anywhere go to "other" (with a warning). */
function subgroups(slug) {
  const defs = SUBGROUPS[slug];
  if (!defs) return null;
  const files = pngs(slug).map((f) => f.replace(/\.png$/, ''));
  const listed = new Set(defs.flatMap(([, items]) => items));
  const groups = defs.map(([id, items]) => ({ id, key: `${slug}.${id}`, items: items.filter((i) => files.includes(i)) }));
  const missing = defs.flatMap(([, items]) => items).filter((i) => !files.includes(i));
  if (missing.length) console.warn(`WARNING: groups.js lists icons of ${slug} that are not in the folder (yet): ${missing.join(', ')}`);
  const rest = files.filter((i) => !listed.has(i));
  if (rest.length) {
    console.warn(`WARNING: ${slug} has icons without a sub-group (shown under Other): ${rest.join(', ')}. Add them in tools/lib/groups.js.`);
    groups.push({ id: 'other', key: 'other', items: rest });
  }
  return groups;
}

module.exports = {
  // constants and links
  ROOT, REPO, SITE, DISCORD, PATREON, STATS, ZIP_ICONS, ZIP_SOURCES, RELEASE, assetUrl,
  // categories, groups and texts
  GROUPS, CATEGORIES, MOVED, LANGS, T, subgroups, groupLabel: label, unit, name, text,
  // images
  dirOf, pngs, leaves, count, total, cardImages, sourceUrl, art,
};
