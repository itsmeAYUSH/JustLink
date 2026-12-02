// Draws the extension's toolbar icons (the JustLink mark on an indigo tile) as PNGs in static/icons.
// Run it again only to change the icon: `pnpm --filter extension icons`.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "static", "icons");
mkdirSync(out, { recursive: true });

// The JustLink logo (the same shapes as the site and app: components/logo.tsx), on an indigo tile.
const INDIGO = [79, 70, 229];
const CORAL = [255, 122, 89];

/** Signed distance to a rounded square filling the unit box. */
function tile(x, y, radius) {
  const qx = Math.abs(x - 0.5) - (0.5 - radius);
  const qy = Math.abs(y - 0.5) - (0.5 - radius);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - radius;
}

/** Distance from (x, y) to a vertical segment. */
function vertical(x, y, ax, y0, y1) {
  const cy = Math.max(y0, Math.min(y1, y));
  return Math.hypot(x - ax, y - cy);
}

/** Distance to a half circle (centre cx, cy; radius r) on the lower or upper side. */
function half(x, y, cx, cy, r, lower) {
  const onSide = lower ? y >= cy : y <= cy;
  if (onSide) return Math.abs(Math.hypot(x - cx, y - cy) - r);
  return Math.min(Math.hypot(x - (cx - r), y - cy), Math.hypot(x - (cx + r), y - cy));
}

/** In the logo's 64-unit box: coverage of the curl (stroke 11, round caps), and of the dot. */
function logo(u, v, strokeScale) {
  const curl = Math.min(
    vertical(u, v, 47.5, 26.5, 39),
    half(u, v, 31, 39, 16.5, true),
    half(u, v, 23.25, 39, 8.75, false),
  );
  if (curl <= (11 * strokeScale) / 2) return "curl";
  if (Math.hypot(u - 47.5, v - 10) <= 7.75 * strokeScale) return "dot";
  return null;
}

function render(size) {
  const samples = 4; // 4x4 supersampling for smooth edges
  const rgba = Buffer.alloc(size * size * 4);
  const strokeScale = size <= 16 ? 1.25 : size <= 32 ? 1.1 : 1;
  const zoom = size <= 32 ? 0.86 : 0.74;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < samples; sy++) {
        for (let sx = 0; sx < samples; sx++) {
          const x = (px + (sx + 0.5) / samples) / size;
          const y = (py + (sy + 0.5) / samples) / size;
          if (tile(x, y, 0.23) > 0) continue;
          const hit = logo((x * 64 - 32) / zoom + 32, (y * 64 - 32) / zoom + 32, strokeScale);
          const [cr, cg, cb] = hit === "curl" ? [255, 255, 255] : hit === "dot" ? CORAL : INDIGO;
          r += cr; g += cg; b += cb; a += 255;
        }
      }
      const n = samples * samples;
      const i = (py * size + px) * 4;
      const coverage = a / 255;
      rgba[i] = coverage ? Math.round(r / coverage) : 0;
      rgba[i + 1] = coverage ? Math.round(g / coverage) : 0;
      rgba[i + 2] = coverage ? Math.round(b / coverage) : 0;
      rgba[i + 3] = Math.round(a / n);
    }
  }
  return rgba;
}

// ─── A minimal PNG encoder (RGBA, 8 bits per channel) ───

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function png(size, rgba) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8; // bit depth
  header[9] = 6; // RGBA
  const rows = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    rows[y * (size * 4 + 1)] = 0; // no filter
    rgba.copy(rows, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(rows, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

for (const size of [16, 32, 48, 128]) {
  writeFileSync(join(out, `icon-${size}.png`), png(size, render(size)));
}
console.log(`Wrote icons to ${out}`);
