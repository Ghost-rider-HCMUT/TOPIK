import zlib from 'node:zlib';

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function sdRoundedBox(px, py, cx, cy, hx, hy, r) {
  const qx = Math.abs(px - cx) - hx + r;
  const qy = Math.abs(py - cy) - hy + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax;
  const pay = py - ay;
  const bax = bx - ax;
  const bay = by - ay;
  const h = clamp((pax * bax + pay * bay) / (bax * bax + bay * bay || 1), 0, 1);
  return Math.hypot(pax - bax * h, pay - bay * h);
}

/**
 * Pure Node.js anti-aliased RGBA PNG icon generator for TOPIK II Academy (zero deps).
 * Renders a modern dark-navy squircle with a Hangul-inspired geometric book/Taegeuk ring emblem.
 */
export function generateAppIconPng(size, { maskable = false } = {}) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  const aa = 1.6 / size;
  const artScale = maskable ? 0.72 : 0.92;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 4);
    raw[rowStart] = 0;
    const uy = ((y + 0.5) / size) * 2 - 1;

    for (let x = 0; x < size; x++) {
      const ux = ((x + 0.5) / size) * 2 - 1;
      const px = ux / artScale;
      const py = uy / artScale;

      // Deep indigo-slate gradient background
      const diag = clamp((ux + uy + 2) / 4, 0, 1);
      let r = lerp(12, 17, diag);
      let g = lerp(20, 32, diag);
      let b = lerp(44, 62, diag);

      // Subtle emerald-sky radial glow
      const rad = Math.hypot(px, py);
      const glow = Math.exp(-rad * rad * 2.1);
      r += glow * 22;
      g += glow * 90;
      b += glow * 116;

      let alpha = 255;
      if (!maskable) {
        const bgDist = sdRoundedBox(ux, uy, 0, 0, 0.96, 0.96, 0.40);
        const bgCov = 1 - smoothstep(-aa, aa, bgDist);
        if (bgCov <= 0.002) {
          const p = rowStart + 1 + x * 4;
          raw[p] = 0; raw[p + 1] = 0; raw[p + 2] = 0; raw[p + 3] = 0;
          continue;
        }
        const rimCov = 1 - smoothstep(0, aa * 2.4, Math.abs(bgDist + 0.025));
        r = lerp(r, 56, rimCov * 0.45);
        g = lerp(g, 189, rimCov * 0.45);
        b = lerp(b, 248, rimCov * 0.45);
        alpha = Math.round(bgCov * 255);
      }

      // Outer luminous ring emblem
      const ringDist = Math.abs(Math.hypot(px, py) - 0.54) - 0.055;
      const ringCov = 1 - smoothstep(-aa * 1.4, aa * 1.4, ringDist);
      if (ringCov > 0) {
        const t = clamp((px + 0.6) / 1.2, 0, 1);
        r = lerp(r, lerp(56, 52, t), ringCov);
        g = lerp(g, lerp(189, 211, t), ringCov);
        b = lerp(b, lerp(248, 153, t), ringCov);
      }

      // Stylized geometric Hangul "한" / Book-T emblem in center
      const sTopBar = sdSegment(px, py, -0.26, -0.22, 0.26, -0.22) - 0.058;
      const sStem = sdSegment(px, py, 0.0, -0.22, 0.0, 0.28) - 0.058;
      const sMidCircle = Math.abs(Math.hypot(px, py - 0.05) - 0.16) - 0.048;
      const glyphDist = Math.min(sTopBar, sStem, sMidCircle);
      const glyphCov = 1 - smoothstep(-aa * 1.4, aa * 1.4, glyphDist);
      if (glyphCov > 0) {
        r = lerp(r, 241, glyphCov);
        g = lerp(g, 245, glyphCov);
        b = lerp(b, 249, glyphCov);
      }

      // Accent dot above top bar (like ㅎ in 한)
      const dotDist = Math.hypot(px, py + 0.36) - 0.062;
      const dotCov = 1 - smoothstep(-aa * 1.4, aa * 1.4, dotDist);
      if (dotCov > 0) {
        r = lerp(r, 52, dotCov);
        g = lerp(g, 211, dotCov);
        b = lerp(b, 153, dotCov);
      }

      const p = rowStart + 1 + x * 4;
      raw[p] = clamp(Math.round(r), 0, 255);
      raw[p + 1] = clamp(Math.round(g), 0, 255);
      raw[p + 2] = clamp(Math.round(b), 0, 255);
      raw[p + 3] = alpha;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 6 });
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}
