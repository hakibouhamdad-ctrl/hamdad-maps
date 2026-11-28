import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';

const read = name => readFile(new URL(`./${name}`, import.meta.url), 'utf8');
const [html, app, sw, tauri, manifest] = await Promise.all([
  read('index.html'), read('app.js'), read('sw.js'), read('src-tauri/tauri.conf.json'), read('manifest.webmanifest')
]);
assert.match(html, /Hamdad Maps/);
assert.match(html, /manifest\.webmanifest/);
assert.match(app, /tile\.openstreetmap\.org/);
assert.match(app, /World_Imagery/);
assert.match(app, /basemaps\.cartocdn\.com/);
assert.match(app, /calculateRoute/);
assert.match(app, /importGeoJSON/);
assert.match(app, /exportGPX/);
assert.match(app, /loadGlobe/);
assert.match(sw, /caches\.open/);
const config = JSON.parse(tauri); assert.equal(config.productName, 'Hamdad Maps'); assert.deepEqual(config.bundle.targets, ['nsis', 'msi']);
const webManifest = JSON.parse(manifest); assert.equal(webManifest.name, 'Hamdad Maps');
console.log('Hamdad Maps smoke test: PASS');
