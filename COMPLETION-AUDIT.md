# Hamdad Maps — completion audit

This audit preserves the original scope; it does not treat the current frontend as the finished Windows product.

## Verified in this workspace

- [x] Hamdad Maps identity, developer signature, dark/light theme, responsive navigation, collapsible sidebar.
- [x] On-demand standard, dark, and satellite tile layers with attribution.
- [x] Search/geocoding, saved places, local history, markers, GeoJSON and GPX import/export.
- [x] Online car/walking route requests with distance, duration, source label, and route geometry display.
- [x] CesiumJS lazy-load path with an honest ellipsoid-only fallback.
- [x] User-triggered visible-tile caching, offline shell service worker, connection-state indicator, and cache deletion confirmation.
- [x] Tauri 2 scaffold, metadata, CSP, NSIS/MSI target configuration, PWA manifest, local server, and smoke test.
- [x] GitHub Actions workflows for Windows build artifacts and tagged GitHub Releases.
- [x] `npm test` currently passes.

## Not yet proven or complete

- [ ] Rust/Tauri compilation and a signed Windows `.exe` installer. The workflow is prepared, but it still needs to run successfully in the target GitHub repository.
- [ ] Full PMTiles/MBTiles regional packaging with styles, sprites, fonts, terrain, and integrity checks.
- [ ] Offline routing engine and downloaded routing graph.
- [ ] Provider-authorized offline satellite/terrain packages.
- [ ] Cesium terrain, satellite imagery, or 3D buildings from configured providers.
- [ ] SQLite-backed native persistence; the current frontend uses browser storage.
- [ ] End-to-end Windows install, restart, offline, and uninstall test.

The unchecked items are required before claiming the complete product described in the brief.
