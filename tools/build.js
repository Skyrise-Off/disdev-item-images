// Builds the website pages (languages/<code>/) and README.md from the images/ folder, then checks every link.
// Run after adding, renaming or removing an image:  node tools/build.js
const fs = require('fs');
const path = require('path');
const { ROOT, total } = require('./lib/catalog');
const { buildPages } = require('./lib/pages');
const { readme } = require('./lib/readme');
const { checkLinks } = require('./check-links');

const pages = buildPages();
fs.writeFileSync(path.join(ROOT, 'README.md'), readme());
console.log(`${pages} pages and README.md written, ${total()} icons`);
process.exit(checkLinks() ? 0 : 1);
