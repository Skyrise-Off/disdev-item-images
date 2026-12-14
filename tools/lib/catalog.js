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
const GH = 'Skyrise-Off/disdev-item-images';
// Release assets (made by tools/release.js); "latest" always points to the newest release.
const ZIP_ICONS = `${REPO}/releases/latest/download/disdev-item-images-icons.zip`;
const ZIP_SOURCES = `${REPO}/releases/latest/download/disdev-item-images-sources.zip`;
// Every 256 px icon is also a release asset, so GitHub counts its downloads (assets/js/items.js shows the count).
const RELEASE = `${REPO}/releases/latest/download/`;
const assetUrl = (file) => RELEASE + file;
const STATS = [
  ['Release', `https://img.shields.io/github/v/release/${GH}?${BADGE}`, `${REPO}/releases/latest`],
  ['Downloads', `https://img.shields.io/github/downloads/${GH}/total?${BADGE}`, `${REPO}/releases`],
  ['Stars', `https://img.shields.io/github/stars/${GH}?${BADGE}`, REPO],
  ['Forks', `https://img.shields.io/github/forks/${GH}?${BADGE}`, `${REPO}/forks`],
  ['Watchers', `https://img.shields.io/github/watchers/${GH}?${BADGE}`, REPO],
  ['Last commit', `https://img.shields.io/github/last-commit/${GH}?${BADGE}`, `${REPO}/commits/main`],
  ['Commit activity', `https://img.shields.io/github/commit-activity/m/${GH}?${BADGE}`, `${REPO}/graphs/commit-activity`],
  ['Repository size', `https://img.shields.io/github/repo-size/${GH}?${BADGE}`, REPO],
  ['Contributors', `https://img.shields.io/github/contributors/${GH}?${BADGE}`, `${REPO}/graphs/contributors`],
  // README only: on GitHub the badge goes through GitHub's image proxy, so visitors' addresses are not sent to hits.sh.
  ['Visitors', `https://hits.sh/github.com/${GH}.svg?style=flat-square&label=visitors&labelColor=%2323252f&color=%237c3aed`, REPO, 'readme'],
];

// Category tree. The slug is the folder under images/, the page address and the icon id in assets/icons/sprite.svg.
// icon = item shown on the category card until an illustration is added in assets/art/categories/<slug>.webp (or .png).
const CATEGORIES = [
  { slug: 'keys', icon: 'car/car_key_pegassi', children: ['car', 'motorcycle', 'boat', 'aircraft', 'generic'].map((slug) => ({ slug })) },
  { slug: 'drugs', icon: 'weed/weed_baggy', children: ['weed', 'cocaine', 'meth', 'lab-supplies'].map((slug) => ({ slug })) },
  { slug: 'packaging', icon: 'empty_baggies' },
  { slug: 'tools', icon: 'power_drill' },
  { slug: 'electronics', icon: 'tablet_yellow' },
  { slug: 'valuables', icon: 'diamond' },
  { slug: 'food', icon: 'burger' },
  { slug: 'drink', icon: 'sprunk' },
  { slug: 'medical', icon: 'medikit' },
  { slug: 'documents', icon: 'id_card' },
  { slug: 'fishing', icon: 'fishingrod' },
  { slug: 'mining', icon: 'pickaxe' },
  { slug: 'restraints', icon: 'handcuffs' },
  { slug: 'tobacco', icon: 'cigarette_pack' },
  { slug: 'ammo-forensics', icon: 'casing_9mm' },
];

// Old category addresses (split in 2.0.0). Each keeps a small page that sends visitors to the new category of the item
// in the address (#apple), or to the first new category.
const MOVED = [
  { slug: 'food-drink', to: ['food', 'drink'] },
  { slug: 'fishing-mining', to: ['fishing', 'mining'] },
];

const LANGS = require('../i18n');
const T = Object.fromEntries(LANGS.map((l) => [l.code, l]));
const name = (lang, cat) => T[lang].cat[cat.slug][0];
const text = (lang, cat) => T[lang].cat[cat.slug][1];

// A top category's folder is its slug; a sub-category's folder is parent/child.
const dirOf = (cat, parent) => (parent ? `${parent.slug}/${cat.slug}` : cat.slug);

/** Sorted PNG file names of one image folder. */
function pngs(dir) {
  const full = path.join(ROOT, 'images', dir);
  return fs.existsSync(full) ? fs.readdirSync(full).filter((f) => f.endsWith('.png')).sort() : [];
}

/** Every folder that holds icons, as [parent or null, category]. */
const leaves = () => CATEGORIES.flatMap((c) => (c.children ? c.children.map((k) => [c, k]) : [[null, c]]));
const count = (cat, parent) => (cat.children ? cat.children.reduce((n, k) => n + pngs(dirOf(k, cat)).length, 0) : pngs(dirOf(cat, parent)).length);
const total = () => leaves().reduce((n, [p, c]) => n + pngs(dirOf(c, p)).length, 0);

/** Path under images/ of the icon shown on a category card. */
function cardIcon(cat, parent) {
  if (cat.children) return `${cat.slug}/${cat.icon}.png`;
  const dir = dirOf(cat, parent);
  return `${dir}/${cat.icon ? cat.icon + '.png' : pngs(dir)[0]}`;
}

/** Full-size picture of an icon: a release asset named <item>_full.png (sources are not part of the website build). */
function sourceUrl(dir, file) {
  return fs.existsSync(path.join(ROOT, 'images', dir, 'sources', file)) ? assetUrl(file.replace(/\.png$/, '_full.png')) : null;
}

// Artwork slots (assets/art/README.md). Missing files fall back to item icons.
function art(base) {
  for (const ext of ['webp', 'png']) {
    const rel = `assets/art/${base}.${ext}`;
    if (fs.existsSync(path.join(ROOT, rel))) return rel;
  }
  return null;
}

module.exports = { ROOT, REPO, SITE, DISCORD, PATREON, STATS, ZIP_ICONS, ZIP_SOURCES, RELEASE, assetUrl, CATEGORIES, MOVED, LANGS, T, name, text, dirOf, pngs, leaves, count, total, cardIcon, sourceUrl, art };
