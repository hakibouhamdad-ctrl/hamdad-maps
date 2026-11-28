import { cp, mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const dist = join(root, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const file of ['index.html', 'app.js', 'styles.css', 'overrides.css', 'sw.js', 'logo-placeholder.svg', 'hamdad-maps-logo.png', 'manifest.webmanifest']) {
  await cp(join(root, file), join(dist, file));
}
console.log(`Prepared Tauri frontend in ${dist}`);
