// Builds the website pages (languages/<code>/) and the READMEs (README.md, README.fr.md) from the images/ folder, then checks every link and every translation.
// Run after adding, renaming or removing an image:  node tools/build.js
const fs = require('fs');
const path = require('path');
const { ROOT, total } = require('./lib/catalog');
const { buildPages } = require('./lib/pages');
const { readmes } = require('./lib/readme');
const { checkLinks } = require('./check-links');
const { checkI18n } = require('./check-i18n');

const pages = buildPages();
for (const [file, content] of readmes()) fs.writeFileSync(path.join(ROOT, file), content);
console.log(`${pages} pages and the READMEs written, ${total()} icons`);
// Both checks always run, so one report shows every problem.
const linksOk = checkLinks();
const i18nOk = checkI18n();
process.exit(linksOk && i18nOk ? 0 : 1);
