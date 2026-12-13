// Prepares the files of a GitHub release in dist/ (not committed), then prints the command that publishes it.
//   node tools/release.js 1.1.0
// Assets: every 256 px icon (<item>.png) and full-size picture (<item>_full.png) on its own, so GitHub counts the
// downloads of each one, plus two zips that keep the category folders. Needs bsdtar (Windows 10+, macOS).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { ROOT } = require('./lib/catalog');

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version || '')) { console.log('Usage: node tools/release.js <version>, for example 1.1.0'); process.exit(1); }
const changelog = fs.readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8');
const section = changelog.split(/^## /m).find((s) => s.startsWith(`[${version}]`));
if (!section) { console.log(`CHANGELOG.md has no [${version}] section yet.`); process.exit(1); }

const dist = path.join(ROOT, 'dist');
const assets = path.join(dist, 'assets');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(assets, { recursive: true });

const icons = [];
const sources = [];
(function walk(rel) {
  for (const e of fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true })) {
    const p = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.png')) (rel.endsWith('/sources') ? sources : icons).push(p);
  }
})('images');

const copy = (p, name) => {
  const target = path.join(assets, name);
  if (fs.existsSync(target)) throw new Error(`Two files would share the asset name ${name}`);
  fs.copyFileSync(path.join(ROOT, p), target);
};
icons.forEach((p) => copy(p, path.basename(p)));
sources.forEach((p) => copy(p, path.basename(p).replace(/\.png$/, '_full.png')));

const zip = (name, files) => {
  const list = path.join(dist, `${name}.txt`);
  fs.writeFileSync(list, files.join('\n'));
  execFileSync('tar', ['-a', '-c', '-f', path.join(assets, name), '-C', ROOT, '-T', list]);
  fs.rmSync(list);
};
zip('disdev-item-images-icons.zip', icons);
zip('disdev-item-images-sources.zip', sources);

const body = section.replace(/^\[[^\]]+\][^\n]*\n/, '').replace(/\n\[[^\]]+\]: .*/g, '').trim();
fs.writeFileSync(path.join(dist, 'notes.md'), `${body}

## Downloads

- \`disdev-item-images-icons.zip\`: every 256 x 256 icon, sorted by category.
- \`disdev-item-images-sources.zip\`: every full-size picture.
- Each icon on its own (\`<item>.png\`) and each full-size picture (\`<item>_full.png\`).

Browse them on the website: https://skyrise-off.github.io/disdev-item-images/

## License and credits

Images by DisDev, [CC0 1.0](https://github.com/Skyrise-Off/disdev-item-images/blob/main/LICENSE) (public domain): use them in free or paid servers and scripts, no credit required (a credit is welcome).
Generated with AI (ChatGPT) and edited by DisDev.

**Trademark notice:** CC0 covers only our own work. The fictional brand names and logos from Grand Theft Auto V on some icons (vehicle keys and the GTA brands category) belong to Rockstar Games and Take-Two Interactive and are not covered by CC0. Using them is your own responsibility.
Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive.
`);
const count = fs.readdirSync(assets).length;
console.log(`dist/assets: ${count} files (${icons.length} icons, ${sources.length} full-size pictures, 2 zips). Publish with:`);
console.log(`gh release create v${version} dist/assets/* --title "v${version}" --notes-file dist/notes.md`);
