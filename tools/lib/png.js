// Minimal PNG reader (no dependency): decodes a non-interlaced 8-bit PNG to RGBA pixels.
// Enough for the icons of this repository; other formats throw a clear error.
const fs = require('fs');
const zlib = require('zlib');

const CHANNELS = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }; // colour type -> samples per pixel

/** Reads a PNG file. Returns { width, height, rgba } (rgba: Uint8Array, 4 bytes per pixel). */
function readPng(file) {
  const buf = fs.readFileSync(file);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not a PNG file');
  let pos = 8;
  let header = null;
  let palette = null;
  let paletteAlpha = null;
  let transparentGrey = null;
  const data = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const chunk = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      header = { width: chunk.readUInt32BE(0), height: chunk.readUInt32BE(4), depth: chunk[8], colour: chunk[9], interlace: chunk[12] };
    } else if (type === 'PLTE') palette = chunk;
    else if (type === 'tRNS') {
      if (header.colour === 3) paletteAlpha = chunk;
      else if (header.colour === 0) transparentGrey = chunk.readUInt16BE(0);
    } else if (type === 'IDAT') data.push(chunk);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const { width, height, depth, colour, interlace } = header;
  if (depth !== 8 || interlace !== 0 || !(colour in CHANNELS)) {
    throw new Error(`unsupported PNG (bit depth ${depth}, colour type ${colour}, interlace ${interlace}): save it as 8-bit RGBA`);
  }
  const bpp = CHANNELS[colour];
  const stride = width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(data));
  const px = new Uint8Array(stride * height);
  // Undo the per-row filters.
  const zero = new Uint8Array(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const src = y * (stride + 1) + 1;
    const row = y * stride;
    const cur = px.subarray(row, row + stride);
    const up = y > 0 ? px.subarray(row - stride, row) : zero;
    cur.set(raw.subarray(src, src + stride));
    if (filter === 1) for (let x = bpp; x < stride; x++) cur[x] += cur[x - bpp];
    else if (filter === 2) for (let x = 0; x < stride; x++) cur[x] += up[x];
    else if (filter === 3) for (let x = 0; x < stride; x++) cur[x] += ((x >= bpp ? cur[x - bpp] : 0) + up[x]) >> 1;
    else if (filter === 4) {
      for (let x = 0; x < stride; x++) {
        const a = x >= bpp ? cur[x - bpp] : 0;
        const b = up[x];
        const c = x >= bpp ? up[x - bpp] : 0;
        const pa = Math.abs(b - c);
        const pb = Math.abs(a - c);
        const pc = Math.abs(a + b - 2 * c);
        cur[x] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
    }
  }
  // Convert to RGBA (already RGBA for colour type 6, the usual case).
  if (colour === 6) return { width, height, rgba: px };
  const rgba = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const s = i * bpp;
    let r, g, b, al;
    if (colour === 6) [r, g, b, al] = [px[s], px[s + 1], px[s + 2], px[s + 3]];
    else if (colour === 2) [r, g, b, al] = [px[s], px[s + 1], px[s + 2], 255];
    else if (colour === 4) [r, g, b, al] = [px[s], px[s], px[s], px[s + 1]];
    else if (colour === 0) [r, g, b, al] = [px[s], px[s], px[s], px[s] === transparentGrey ? 0 : 255];
    else {
      const k = px[s];
      [r, g, b] = [palette[k * 3], palette[k * 3 + 1], palette[k * 3 + 2]];
      al = paletteAlpha && k < paletteAlpha.length ? paletteAlpha[k] : 255;
    }
    rgba.set([r, g, b, al], i * 4);
  }
  return { width, height, rgba };
}

module.exports = { readPng };
