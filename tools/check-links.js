// Checks the website and the README (run by tools/build.js, or alone: node tools/check-links.js):
// - every page link (cards, language menu, breadcrumbs) points to an existing permalink,
// - every image, download, icon or full-size link points to an existing file,
// - every relative README link points to an existing file and every website link to a page.
const fs = require('fs');
const path = require('path');
const { ROOT, RAW, SITE, LANGS } = require('./lib/catalog');
const { prefix } = require('./lib/html');

function markdownPages(dir, found = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['_site', 'tools', 'node_modules', 'images'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) markdownPages(p, found);
    else if (e.name.endsWith('.md') && e.name !== 'README.md') found.push(p);
  }
  return found;
}

function checkLinks() {
  const pages = markdownPages(ROOT);
  const permalinks = new Set(pages.map((p) => (fs.readFileSync(p, 'utf8').match(/^permalink:\s*(\S+)/m) || [])[1]).filter(Boolean));
  let errors = 0;
  let links = 0;
  const fail = (where, msg) => { console.log(`${where}: ${msg}`); errors++; };
  const fileExists = (rel) => fs.existsSync(path.join(ROOT, rel.split('#')[0]));
  const check = (where, target) => {
    links++;
    if (target.startsWith(RAW)) { if (!fileExists(target.slice(RAW.length))) fail(where, `missing file ${target}`); }
    else if (/^\/(images|assets)\//.test(target)) { if (!fileExists(target.slice(1))) fail(where, `missing file ${target}`); }
    else if (!permalinks.has(target)) fail(where, `unknown page ${target}`);
  };

  for (const p of pages) {
    const where = path.relative(ROOT, p).replace(/\\/g, '/');
    const s = fs.readFileSync(p, 'utf8');
    if (!/^title:/m.test(s)) fail(where, 'no title');
    for (const [, t] of s.matchAll(/\{\{ '([^']+)' \| relative_url \}\}/g)) check(where, t);
    for (const [, t] of s.matchAll(/^\s*(?:url|image):\s*(\S+)/gm)) check(where, t);
    for (const [, t] of s.matchAll(/data-full="([^"]+)"/g)) check(where, t);
    const key = (s.match(/^path_key: "(.*)"/m) || [])[1];
    if (key !== undefined) for (const l of LANGS) check(where, prefix(l.code) + key);
  }

  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  for (const [, t] of readme.matchAll(/(?:\]\(|src=")([^)"\s#]+)/g)) {
    if (t.startsWith(SITE)) check('README.md', '/' + t.slice(SITE.length));
    else if (!/^https?:/.test(t)) { links++; if (!fileExists(t)) fail('README.md', `missing ${t}`); }
  }

  for (const inc of ['cards.html', 'header_custom.html', 'head_custom.html', 'footer_custom.html', 'lang-menu.html', 'title.html']) {
    if (!fs.existsSync(path.join(ROOT, '_includes', inc))) fail('_includes', `missing ${inc}`);
  }
  console.log(`${pages.length} pages, ${links} links checked, ${errors} problem(s)`);
  return errors === 0;
}

module.exports = { checkLinks };
if (require.main === module) process.exit(checkLinks() ? 0 : 1);
