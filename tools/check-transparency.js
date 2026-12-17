// Checks that every icon and every full-size picture has a transparent background (run by tools/build.js,
// or alone: node tools/check-transparency.js). An image fails when:
// - one of its four corners (8 x 8 px) is not transparent;
// - its border band (outer 1/64 of the side, at least 2 px) is too opaque: more than 1 % of the band for a 256 px
//   icon (icons keep a margin), more than 15 % for a full-size picture (the object may touch the edge, a background
//   fills the whole band);
// - it keeps a light background haze: more than 5 % of the picture made of half-transparent, light grey or white
//   pixels (a background that was only partly removed, as on a white studio backdrop). Clear plastic or glass
//   objects stay well under this limit.
// Images with a background are not fixed by hand: they are removed and listed in docs/BACKLOG.md to be made again.
const path = require('path');
const fs = require('fs');
const { ROOT } = require('./lib/catalog');
const { readPng } = require('./lib/png');

const CORNER = 8; // px, side of each corner square
const CORNER_ALPHA = 16; // highest alpha allowed in a corner (0-255)
const BAND_ALPHA = 64; // a band pixel above this alpha counts as opaque
const BAND_MAX = { icon: 0.01, source: 0.15 };
const HAZE_MAX = 0.05;

/** Every PNG under images/ (Git files plus new files on disk), as paths relative to the repository. */
function images() {
  const found = [];
  const walk = (rel) => fs.readdirSync(path.join(ROOT, rel), { withFileTypes: true }).forEach((e) => {
    const p = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.png')) found.push(p);
  });
  walk('images');
  return found.sort();
}

/** Problems of one image, as short texts (empty when the background is transparent). */
function inspect(file) {
  const { width: w, height: h, rgba } = readPng(path.join(ROOT, file));
  const alpha = (x, y) => rgba[(y * w + x) * 4 + 3];
  const problems = [];

  const corners = [[0, 0], [w - CORNER, 0], [0, h - CORNER], [w - CORNER, h - CORNER]];
  const names = ['top left', 'top right', 'bottom left', 'bottom right'];
  corners.forEach(([cx, cy], i) => {
    let max = 0;
    for (let y = cy; y < cy + CORNER; y++) for (let x = cx; x < cx + CORNER; x++) max = Math.max(max, alpha(x, y));
    if (max > CORNER_ALPHA) problems.push(`${names[i]} corner not transparent (alpha ${max})`);
  });

  const band = Math.max(2, Math.round(Math.min(w, h) / 64));
  let bandPixels = 0;
  let bandOpaque = 0;
  let haze = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const a = rgba[i + 3];
      if (x < band || y < band || x >= w - band || y >= h - band) {
        bandPixels++;
        if (a > BAND_ALPHA) bandOpaque++;
      }
      if (a > 16 && a < 224) {
        const lo = Math.min(rgba[i], rgba[i + 1], rgba[i + 2]);
        const hi = Math.max(rgba[i], rgba[i + 1], rgba[i + 2]);
        if (lo > 200 && hi - lo < 24) haze++;
      }
    }
  }
  const kind = file.includes('/sources/') ? 'source' : 'icon';
  const opaqueShare = bandOpaque / bandPixels;
  if (opaqueShare > BAND_MAX[kind]) problems.push(`border not transparent (${(opaqueShare * 100).toFixed(1)} % opaque)`);
  const hazeShare = haze / (w * h);
  if (hazeShare > HAZE_MAX) problems.push(`light background left around the object (${(hazeShare * 100).toFixed(1)} % of the picture)`);
  return problems;
}

/** Checks every image; prints the problems and returns true when there is none. */
function checkTransparency() {
  const files = images();
  let bad = 0;
  for (const file of files) {
    let problems;
    try {
      problems = inspect(file);
    } catch (e) {
      problems = [e.message];
    }
    if (problems.length) {
      bad++;
      console.log(`BACKGROUND ${file}: ${problems.join('; ')}`);
    }
  }
  console.log(`Transparency: ${files.length} images checked, ${bad} problem(s)`);
  return bad === 0;
}

module.exports = { checkTransparency, inspect };

if (require.main === module) process.exit(checkTransparency() ? 0 : 1);
