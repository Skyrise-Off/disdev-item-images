// Builds the website pages (languages/<code>/) and the READMEs (README.md, README.fr.md) from the images/ folder, then checks every link, every translation and the transparent background of every image.
// Run after adding, renaming or removing an image:  node tools/build.js
const fs = require('fs');
const path = require('path');
const { ROOT, total } = require('./lib/catalog');
const { buildPages } = require('./lib/pages');
const { readmes } = require('./lib/readme');
const { checkLinks } = require('./check-links');
const { checkI18n } = require('./check-i18n');
const { checkTransparency } = require('./check-transparency');

const pages = buildPages();
for (const [file, content] of readmes()) fs.writeFileSync(path.join(ROOT, file), content);
console.log(`${pages} pages and the READMEs written, ${total()} icons`);
// Every check always runs, so one report shows every problem.
const linksOk = checkLinks();
const i18nOk = checkI18n();
const transparentOk = checkTransparency();
process.exit(linksOk && i18nOk && transparentOk ? 0 : 1);
