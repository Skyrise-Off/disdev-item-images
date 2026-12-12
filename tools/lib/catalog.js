// What the site shows: the category tree, the image files and the texts.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const REPO = 'https://github.com/Skyrise-Off/disdev-item-images';
const RAW = 'https://raw.githubusercontent.com/Skyrise-Off/disdev-item-images/main/';
const SITE = 'https://skyrise-off.github.io/disdev-item-images/';
const DISCORD = 'https://discord.gg/DrSNm7w7tP';
const PATREON = 'https://www.patreon.com/disdevoff';

// Public repository stats (README header and website home): [label, badge image, link].
const BADGE = 'style=flat-square&labelColor=23252f&color=7c3aed';
const GH = 'Skyrise-Off/disdev-item-images';
const STATS = [
  ['Stars', `https://img.shields.io/github/stars/${GH}?${BADGE}`, `${REPO}/stargazers`],
  ['Forks', `https://img.shields.io/github/forks/${GH}?${BADGE}`, `${REPO}/forks`],
  ['Watchers', `https://img.shields.io/github/watchers/${GH}?${BADGE}`, `${REPO}/watchers`],
  ['Last commit', `https://img.shields.io/github/last-commit/${GH}?${BADGE}`, `${REPO}/commits/main`],
  ['Commit activity', `https://img.shields.io/github/commit-activity/m/${GH}?${BADGE}`, `${REPO}/graphs/commit-activity`],
  ['Repository size', `https://img.shields.io/github/repo-size/${GH}?${BADGE}`, REPO],
  ['Contributors', `https://img.shields.io/github/contributors/${GH}?${BADGE}`, `${REPO}/graphs/contributors`],
  ['Visitors', `https://hits.sh/github.com/${GH}.svg?style=flat-square&label=visitors&labelColor=%2323252f&color=%237c3aed`, REPO],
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
  { slug: 'ammo-forensics', icon: 'casing_9mm' },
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

/** Full-size picture of an icon, served from GitHub (sources are not part of the website build). */
function sourceUrl(dir, file) {
  const rel = `images/${dir}/sources/${file}`;
  return fs.existsSync(path.join(ROOT, rel)) ? RAW + rel : null;
}

// Artwork slots (assets/art/README.md). Missing files fall back to item icons.
function art(base) {
  for (const ext of ['webp', 'png']) {
    const rel = `assets/art/${base}.${ext}`;
    if (fs.existsSync(path.join(ROOT, rel))) return rel;
  }
  return null;
}

module.exports = { ROOT, REPO, RAW, SITE, DISCORD, PATREON, STATS, CATEGORIES, LANGS, T, name, text, dirOf, pngs, leaves, count, total, cardIcon, sourceUrl, art };
