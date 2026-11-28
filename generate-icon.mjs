import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = join(root, 'src-tauri', 'icons');
const width = 256, height = 256, stride = width * 4;
const raw = Buffer.alloc((stride + 1) * height);

for (let y = 0; y < height; y++) {
  const row = y * (stride + 1); raw[row] = 0;
  for (let x = 0; x < width; x++) {
    const dx = x - 128, dy = y - 82;
    const circle = dx * dx + dy * dy <= 53 * 53;
    const half = Math.max(0, 53 * (207 - y) / 125);
    const tail = y >= 72 && y <= 207 && Math.abs(dx) <= half;
    const pin = circle || tail;
    const hole = dx * dx + dy * dy <= 20 * 20;
    const offset = row + 1 + x * 4;
    raw[offset] = 18; raw[offset + 1] = 24; raw[offset + 2] = 32; raw[offset + 3] = pin && !hole ? 255 : 0;
  }
}

const crc32 = data => { let c = 0xffffffff; for (const byte of data) { c ^= byte; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const t = Buffer.from(type); const out = Buffer.alloc(12 + data.length); out.writeUInt32BE(data.length, 0); t.copy(out, 4); data.copy(out, 8); out.writeUInt32BE(crc32(Buffer.concat([t, data])), 8 + data.length); return out; };
const png = Buffer.concat([Buffer.from('\x89PNG\r\n\x1a\n', 'binary'), chunk('IHDR', (() => { const b = Buffer.alloc(13); b.writeUInt32BE(width, 0); b.writeUInt32BE(height, 4); b[8] = 8; b[9] = 6; return b; })()), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
const ico = Buffer.alloc(22 + png.length); ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4); ico[6] = 0; ico[7] = 0; ico[8] = 0; ico[9] = 0; ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(png.length, 14); ico.writeUInt32LE(22, 18); png.copy(ico, 22);
await mkdir(outDir, { recursive: true }); await writeFile(join(outDir, 'icon.ico'), ico); console.log('Generated src-tauri/icons/icon.ico');
