// Checks the site and the README before a push:
// - every page link (cards, alt_url, breadcrumbs) points to an existing permalink,
// - every image or download path points to an existing file,
// - every relative README link points to an existing file and every website link to a page.
// Usage: node tools/check-links.js
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const SITE = 'https://skyrise-off.github.io/disdev-item-images';
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['_site', 'tools', 'node_modules', 'images'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith('.md') && e.name !== 'README.md') pages.push(p);
  }
})(root);

const langs = require('./i18n').map((l) => ({ prefix: l.code === 'en' ? '/' : `/${l.code}/` }));
const permalinks = new Set();
for (const p of pages) {
  const m = fs.readFileSync(p, 'utf8').match(/^permalink:\s*(\S+)/m);
  if (m) permalinks.add(m[1]);
}
let errors = 0, links = 0;
const fail = (rel, msg) => { console.log(`${rel}: ${msg}`); errors++; };
const check = (rel, target) => {
  links++;
  if (target.startsWith('/images/') || target.startsWith('/assets/')) {
    if (!fs.existsSync(path.join(root, target))) fail(rel, `missing file ${target}`);
  } else if (!permalinks.has(target)) fail(rel, `unknown page ${target}`);
};
for (const p of pages) {
  const rel = path.relative(root, p).replace(/\\/g, '/');
  const s = fs.readFileSync(p, 'utf8');
  if (!/^title:/m.test(s)) fail(rel, 'no title');
  for (const [, t] of s.matchAll(/\{\{ '([^']+)' \| relative_url \}\}/g)) check(rel, t);
  for (const [, t] of s.matchAll(/^\s*(?:url|image):\s*(\S+)/gm)) check(rel, t);
  // The language menu links to prefix + path_key in every language.
  const key = (s.match(/^path_key: "(.*)"/m) || [])[1];
  if (key !== undefined) for (const l of langs) check(rel, l.prefix + key);
}
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
for (const [, t] of readme.matchAll(/(?:\]\(|src=")([^)"\s#]+)/g)) {
  if (t.startsWith(SITE)) { check('README.md', t.slice(SITE.length) || '/'); continue; }
  if (/^https?:/.test(t)) continue;
  links++;
  if (!fs.existsSync(path.join(root, t))) fail('README.md', `missing ${t}`);
}
for (const inc of ['cards.html', 'header_custom.html', 'head_custom.html', 'footer_custom.html', 'lang-menu.html', 'title.html'])
  if (!fs.existsSync(path.join(root, '_includes', inc))) fail('_includes', `missing ${inc}`);
console.log(`${pages.length} pages, ${links} links checked, ${errors} problem(s)`);
process.exit(errors ? 1 : 0);
