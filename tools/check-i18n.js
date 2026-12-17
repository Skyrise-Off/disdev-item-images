// Checks the translations of the website and of the French README (run by tools/build.js, or alone: node tools/check-i18n.js).
// Fails when, in any of the languages:
// - a text key of tools/i18n.js is missing or empty (website texts, category names and descriptions);
// - a category, a sub-group, a home group or a filter label has no translation (tools/lib/groups-i18n.js);
// - a text is still the English one (the short list SAME_AS_ENGLISH below allows proper nouns and words that are
//   written the same in that language);
// - the singular "item" is missing or equals the plural (the "1 item" label);
// - a page of the English site is missing in another language (moved pages included);
// - README.fr.md has a missing or untranslated paragraph.
const fs = require('fs');
const path = require('path');
const LANGS = require('./i18n');
const { CATEGORIES, MOVED, ROOT } = require('./lib/catalog');
const { GROUPS, SUBGROUPS } = require('./lib/groups');
const { LINES, ORDER } = require('./lib/groups-i18n');
const { COPY } = require('./lib/readme');

// Texts that may be identical to the English one. "<lang>:<key>" for one language, "*:<key>" for all of them.
// Keys: the key of tools/i18n.js, "cat.<slug>" (name), "catText.<slug>" (description), or a groups-i18n key.
const SAME_AS_ENGLISH = new Set([
  'fr:cat.police', // same word in French
  '*:cat.weed', '*:cat.meth', '*:cat.car', // street names and brands used as they are
  '*:catText.weed', '*:catText.meth',
  // Same spelling as English in that language (checked by a native-style read of the word).
  'es:drink.alcohol', 'nl:drink.alcohol', 'sv:ammo-forensics.ammo', 'da:ammo-forensics.ammo',
  'nl:electronics.audio', 'sv:drink.alcohol', 'da:drink.alcohol', 'pl:drink.alcohol', 'cs:drink.alcohol', 'hu:drink.alcohol', 'de:drink.alcohol',
  'de:ammo-forensics.ammo', 'nl:wood', 'de:mining.tools',
  // Words used as they are in that language.
  'pt-br:downloads', 'pt-br:item', 'nl:downloads', 'nl:home', 'nl:items', 'nl:item', 'it:home', 'da:downloads', 'nl:cat.drugs', 'ro:cat.medical',
]);
// Languages that use one word after a number ("1 item", "12 item"): singular and plural may be the same.
const NO_PLURAL = new Set(['tr', 'sv', 'hu']);

const problems = [];
const fail = (msg) => problems.push(msg);
const isSame = (lang, key) => SAME_AS_ENGLISH.has(`${lang}:${key}`) || SAME_AS_ENGLISH.has(`*:${key}`);

const en = LANGS.find((l) => l.code === 'en');
const others = LANGS.filter((l) => l.code !== 'en');
const slugs = CATEGORIES.flatMap((c) => [c.slug, ...(c.children || []).map((k) => k.slug)]);

// 1. Website texts: same keys as English, none empty, none left in English.
const TEXT_KEYS = Object.keys(en).filter((k) => k !== 'cat' && k !== 'code');
for (const l of LANGS) {
  for (const k of TEXT_KEYS) {
    if (typeof l[k] !== 'string' || !l[k].trim()) fail(`${l.code}: text "${k}" is missing`);
    else if (l !== en && l[k] === en[k] && !isSame(l.code, k) && /[a-z]{3}/i.test(l[k])) fail(`${l.code}: text "${k}" is still in English`);
  }
  for (const k of Object.keys(l)) if (k !== 'cat' && !(k in en)) fail(`${l.code}: unknown text key "${k}"`);
  for (const slug of slugs) {
    const entry = l.cat && l.cat[slug];
    if (!Array.isArray(entry) || entry.length !== 2 || !entry[0].trim() || !entry[1].trim()) { fail(`${l.code}: category "${slug}" has no name and description`); continue; }
    if (l === en) continue;
    if (entry[0] === en.cat[slug][0] && !isSame(l.code, `cat.${slug}`)) fail(`${l.code}: category name "${slug}" is still in English`);
    if (entry[1] === en.cat[slug][1] && !isSame(l.code, `catText.${slug}`)) fail(`${l.code}: category description "${slug}" is still in English`);
  }
  for (const slug of Object.keys(l.cat || {})) if (!slugs.includes(slug)) fail(`${l.code}: category "${slug}" does not exist in the catalog`);
}

// Tokens kept in every language (a translation that drops one breaks a sentence or a link).
for (const l of LANGS) {
  for (const k of TEXT_KEYS) {
    for (const token of String(en[k]).match(/\{[A-Z]+\}/g) || []) {
      if (!String(l[k]).includes(token)) fail(`${l.code}: text "${k}" lost the token ${token}`);
    }
  }
}

// 2. "1 item" / "12 items": two different words.
for (const l of LANGS) if (l.item === l.items && !NO_PLURAL.has(l.code)) fail(`${l.code}: singular and plural "${l.item}" are the same`);

// 3. Moved pages: every old address forwards to categories that have a name in each language.
for (const m of MOVED) for (const slug of m.to) for (const l of LANGS) if (!(l.cat && l.cat[slug])) fail(`${l.code}: moved page "${m.slug}" points to "${slug}", which has no translation`);

// 4. Groups, sub-groups, filter labels (tools/lib/groups-i18n.js).
const labelKeys = ['other', ...GROUPS.map((g) => `group.${g.id}`), ...Object.entries(SUBGROUPS).flatMap(([cat, subs]) => subs.map(([id]) => `${cat}.${id}`))];
for (const key of labelKeys) {
  if (!LINES[key]) { fail(`labels: "${key}" has no translation line`); continue; }
  const parts = LINES[key].split(' | ').map((p) => p.trim());
  if (parts.length !== ORDER.length) { fail(`labels: "${key}" has ${parts.length} languages, expected ${ORDER.length}`); continue; }
  parts.forEach((text, i) => {
    const code = ORDER[i];
    if (!text) fail(`${code}: label "${key}" is empty`);
    else if (code !== 'en' && text === parts[0] && !isSame(code, key)) fail(`${code}: label "${key}" is still in English ("${text}")`);
  });
}
for (const key of Object.keys(LINES)) if (!labelKeys.includes(key)) fail(`labels: "${key}" is not used by groups.js`);
if (ORDER.join() !== LANGS.map((l) => l.code).join()) fail('labels: language order of groups-i18n.js differs from tools/i18n.js');

// 5. Generated pages: every language has the same files as English.
const pageFiles = (code) => {
  const found = [];
  (function walk(dir, rel) {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(path.join(dir, e.name), `${rel}${e.name}/`);
      else found.push(rel + e.name);
    }
  })(path.join(ROOT, 'languages', code), '');
  return found.sort();
};
const enPages = pageFiles('en');
for (const l of others) {
  const have = new Set(pageFiles(l.code));
  for (const p of enPages) if (!have.has(p)) fail(`${l.code}: page "${p}" is missing`);
}

// 6. French README: same paragraphs as English, each one translated.
for (const [key, text] of Object.entries(COPY.en)) {
  const fr = COPY.fr[key];
  if (fr === undefined) fail(`README.fr: "${key}" is missing`);
  else if (fr === null && key !== 'layout') fail(`README.fr: "${key}" is not translated`);
  else if (JSON.stringify(fr) === JSON.stringify(text) && !['file', 'other', 'creditLine'].includes(key)) fail(`README.fr: "${key}" is still in English`);
}
for (const key of Object.keys(COPY.fr)) if (!(key in COPY.en)) fail(`README.fr: unknown key "${key}"`);

console.log(`${LANGS.length} languages, ${slugs.length} categories, ${labelKeys.length} labels checked, ${problems.length} problem(s)`);
for (const p of problems) console.log(`  - ${p}`);
module.exports = { checkI18n: () => problems.length === 0 };
if (require.main === module) process.exit(problems.length ? 1 : 0);
