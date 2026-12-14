// Builds the website pages (languages/<code>/) and the READMEs (README.md, README.fr.md) from the images/ folder, then checks every link.
// Run after adding, renaming or removing an image:  node tools/build.js
const fs = require('fs');
const path = require('path');
const { ROOT, total } = require('./lib/catalog');
const { buildPages } = require('./lib/pages');
const { readmes } = require('./lib/readme');
const { checkLinks } = require('./check-links');

const pages = buildPages();
for (const [file, content] of readmes()) fs.writeFileSync(path.join(ROOT, file), content);
console.log(`${pages} pages and the READMEs written, ${total()} icons`);
process.exit(checkLinks() ? 0 : 1);
