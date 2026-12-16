// Checks the website and the README (run by tools/build.js, or alone: node tools/check-links.js):
// - every page link (cards, language menu, breadcrumbs) points to an existing permalink,
// - every image, download, icon or full-size link points to an existing file,
// - every relative link of the READMEs points to an existing file and every website link to a page.
const fs = require('fs');
const path = require('path');
const { ROOT, SITE, LANGS, RELEASE } = require('./lib/catalog');
const { prefix } = require('./lib/html');

// Repository documents, not website pages.
const REPO_DOCS = ['README.md', 'README.fr.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'PULL_REQUEST_TEMPLATE.md', 'RELEASE-POST.md'];

function markdownPages(dir, found = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['_site', 'tools', 'node_modules', 'images', 'dist'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) markdownPages(p, found);
    else if (e.name.endsWith('.md') && !REPO_DOCS.includes(e.name)) found.push(p);
  }
  return found;
}

// Files tools/release.js attaches to a release: every icon, every full-size picture as <item>_full.png, two zips.
function releaseAssets() {
  const names = new Set(['disdev-item-images-icons.zip', 'disdev-item-images-sources.zip']);
  const walk = (dir, full) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    if (e.isDirectory()) walk(path.join(dir, e.name), full || e.name === 'sources');
    else if (e.name.endsWith('.png')) names.add(full ? e.name.replace(/\.png$/, '_full.png') : e.name);
  });
  walk(path.join(ROOT, 'images'), false);
  return names;
}

function checkLinks() {
  const releaseFiles = releaseAssets();
  const pages = markdownPages(ROOT);
  const permalinks = new Set(pages.map((p) => (fs.readFileSync(p, 'utf8').match(/^permalink:\s*(\S+)/m) || [])[1]).filter(Boolean));
  let errors = 0;
  let links = 0;
  const fail = (where, msg) => { console.log(`${where}: ${msg}`); errors++; };
  const fileExists = (rel) => fs.existsSync(path.join(ROOT, rel.split('#')[0]));
  const check = (where, target) => {
    links++;
    if (target.startsWith(RELEASE)) { if (!releaseFiles.has(target.slice(RELEASE.length))) fail(where, `not a release asset ${target}`); }
    else if (/^\/(images|assets)\//.test(target)) { if (!fileExists(target.slice(1))) fail(where, `missing file ${target}`); }
    else if (!permalinks.has(target)) fail(where, `unknown page ${target}`);
  };

  for (const p of pages) {
    const where = path.relative(ROOT, p).replace(/\\/g, '/');
    const s = fs.readFileSync(p, 'utf8');
    if (!/^title:/m.test(s)) fail(where, 'no title');
    for (const [, t] of s.matchAll(/\{\{ '([^']+)' \| relative_url \}\}/g)) check(where, t);
    for (const [, t] of s.matchAll(/^\s*(?:url|image):\s*(\S+)/gm)) check(where, t);
    for (const [, t] of s.matchAll(/data-preview="\{\{ '([^']+)'/g)) check(where, t.replace('/1024/', '/512/'));
    for (const [, t] of s.matchAll(/(?:data-full|href)="(https:\/\/github\.com\/[^"]+\/releases\/latest\/download\/[^"]+)"/g)) check(where, t);
    const key = (s.match(/^path_key: "(.*)"/m) || [])[1];
    if (key !== undefined) for (const l of LANGS) check(where, prefix(l.code) + key);
  }

  for (const file of ['README.md', 'README.fr.md']) {
    const readme = fs.readFileSync(path.join(ROOT, file), 'utf8');
    for (const [, t] of readme.matchAll(/(?:\]\(|src=")([^)"\s#]+)/g)) {
      if (t.startsWith(SITE)) check(file, '/' + t.slice(SITE.length));
      else if (t.startsWith(RELEASE)) check(file, t);
      else if (!/^https?:/.test(t)) { links++; if (!fileExists(t)) fail(file, `missing ${t}`); }
    }
  }

  for (const inc of ['cards.html', 'header_custom.html', 'head_custom.html', 'footer_custom.html', 'lang-menu.html', 'title.html']) {
    if (!fs.existsSync(path.join(ROOT, '_includes', inc))) fail('_includes', `missing ${inc}`);
  }
  console.log(`${pages.length} pages, ${links} links checked, ${errors} problem(s)`);
  return errors === 0;
}

module.exports = { checkLinks };
if (require.main === module) process.exit(checkLinks() ? 0 : 1);
