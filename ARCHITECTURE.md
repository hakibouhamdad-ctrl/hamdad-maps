# Hamdad Maps — architecture

## Frontend

The current interface is a dependency-light browser frontend. `app.js` owns navigation state and local persistence; `styles.css` and `overrides.css` provide the responsive visual system. The Explorer uses a small slippy-map renderer that requests only visible tiles.

## Local data

Preferences, saved places, routes, imported GeoJSON/GPX features, and cached-view metadata are stored locally. The service worker caches the application shell. The browser Cache Storage API stores only the visible tile set when the user explicitly chooses “Mettre en cache”.

## Data providers

- OpenStreetMap raster tiles: standard map display, with visible attribution.
- Nominatim: user-triggered geocoding/search only.
- OSRM demo router: user-triggered online driving routes only; no live traffic is claimed.
- Esri World Imagery: user-triggered satellite display only; offline caching depends on provider terms.
- CesiumJS: lazy-loaded 3D globe engine. The default ellipsoid globe does not claim terrain, satellite imagery, or 3D buildings.

No bulk download from public OpenStreetMap servers is implemented.

## Native boundary

`src-tauri/` contains the Tauri 2 Windows packaging boundary. The frontend remains usable as a local web/PWA build; the Rust shell provides the path to a Windows executable and NSIS/MSI installers once the Rust toolchain and provider configuration are installed.

## Known limitations

The current environment does not contain Rust/Tauri, so no `.exe` or installer has been compiled here. Full PMTiles/MBTiles region packaging, offline routing, terrain providers, 3D buildings, and interactive map-drawing tools still require native/provider integrations.
