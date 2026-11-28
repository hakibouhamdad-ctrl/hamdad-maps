import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const png = await readFile(join(root, 'hamdad-maps-logo.png'));
const outDir = join(root, 'src-tauri', 'icons');
const ico = Buffer.alloc(22 + png.length);
ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico[6] = 0; ico[7] = 0; ico[8] = 0; ico[9] = 0;
ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(png.length, 14); ico.writeUInt32LE(22, 18); png.copy(ico, 22);
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, 'icon.ico'), ico);
console.log('Generated src-tauri/icons/icon.ico from hamdad-maps-logo.png');
