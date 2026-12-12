// Makes the large previews shown in the lightbox, from the full-size pictures in images/**/sources/.
//   NODE_PATH=<folder with playwright-core> node tools/previews.js
// Output: assets/previews/<512|1024>/<item>.webp (transparent, longest side 512 or 1024 px, never enlarged).
// Uses Chrome through playwright-core to resize and encode WebP. Existing previews are kept unless the source is newer.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');
const { ROOT } = require('./lib/catalog');

const SIZES = [512, 1024];
const MAX_KB = { 512: 60, 1024: 120 };
const OUT = path.join(ROOT, 'assets', 'previews');

function sources(dir = path.join(ROOT, 'images'), found = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) sources(p, found);
    else if (e.name.endsWith('.png') && path.basename(dir) === 'sources') found.push(p);
  }
  return found;
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  let made = 0;
  for (const src of sources()) {
    const item = path.basename(src, '.png');
    for (const size of SIZES) {
      const target = path.join(OUT, String(size), `${item}.webp`);
      if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(src).mtimeMs) continue;
      const data = 'data:image/png;base64,' + fs.readFileSync(src).toString('base64');
      const url = await page.evaluate(async ({ data, size, maxBytes }) => {
        const img = new Image();
        img.src = data;
        await img.decode();
        const scale = Math.min(1, size / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let out = '';
        for (let q = 0.85; q >= 0.6; q -= 0.05) {
          out = canvas.toDataURL('image/webp', q);
          if (out.length * 0.75 <= maxBytes) break;
        }
        return out;
      }, { data, size, maxBytes: MAX_KB[size] * 1024 });
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, Buffer.from(url.split(',')[1], 'base64'));
      made++;
    }
  }
  await browser.close();
  console.log(`${made} preview(s) written in assets/previews/`);
})();
