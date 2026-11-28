# Hamdad Maps

Interface de travail pour Hamdad Maps, développée par **HAKIBOU Hamdad**.

## Lancer localement

Depuis ce dossier (sans téléchargement de dépendance) :

```powershell
npm start
```

Puis ouvrir l’URL indiquée par `serve`.

## Compilation Windows avec Tauri 2

Après installation de Rust, WebView2 et de la CLI Tauri :

```powershell
npm install
npm run tauri:build
```

Le fichier `src-tauri/rust-toolchain.toml` cible la chaîne stable et la cible Windows MSVC.

## Compilation GitHub Actions

Deux workflows sont inclus dans `.github/workflows/` :

- `windows-build.yml` compile les bundles NSIS/MSI et les publie comme artefacts pour chaque push, pull request ou lancement manuel.
- `release.yml` compile et publie automatiquement les installateurs dans une GitHub Release lorsqu’un tag `vX.Y.Z` est poussé.

Exemple :

```powershell
git tag v0.1.0
git push origin v0.1.0
```

Le dépôt GitHub doit autoriser les workflows à écrire dans les Releases pour le workflow de publication.

Les installateurs NSIS et MSI seront générés dans `src-tauri/target/release/bundle/`.

## Vérification

```powershell
npm test
```

Le smoke test vérifie le shell, le service worker, les intégrations de carte, le globe, les outils GeoJSON/GPX et les métadonnées Tauri. Il ne remplace pas une compilation Windows ni un test de fournisseur réseau.

## Ce qui est inclus

- Interface sombre/ claire responsive, navigation latérale et paramètres.
- Recherche géographique via Nominatim à la demande, avec message d’erreur hors connexion.
- Positionnement via l’API de géolocalisation du navigateur.
- Préférences et bibliothèque locale conservées dans `localStorage`.
- Mise en cache locale de la vue courante (jusqu’à 25 tuiles visibles) via Cache Storage, avec service worker pour le shell de l’application.
- Structure de navigation pour globe, satellite, cartes hors connexion, lieux, itinéraires et outils.
- Logo temporaire remplaçable : remplacer `logo-placeholder.svg` par le logo définitif en conservant ce nom, ou modifier la fonction `logo()`.

## Limites honnêtes de cette livraison

Ce dossier est une base fonctionnelle front-end et ne prétend pas fournir un installateur Windows, un globe Cesium ou un stockage PMTiles/MBTiles complet. La machine de travail ne dispose pas de Rust/Tauri. Pour activer le produit Windows complet, il faut installer Rust + Tauri 2, choisir un fournisseur de tuiles autorisant le téléchargement hors connexion, puis connecter le gestionnaire à des sources PMTiles/MBTiles et à un moteur de routage local. Aucun téléchargement massif n’est effectué depuis les serveurs publics standards d’OpenStreetMap.

Les tuiles et services externes sont consultés uniquement à la demande de l’utilisateur; les licences et attributions doivent rester visibles dans toute intégration de fournisseur.
# Déploiement web avec Vercel

Hamdad Maps peut être servi comme une PWA statique. Dans Vercel, importer le dépôt GitHub puis choisir `Other`, sans commande de build et avec le répertoire de sortie `.`. Le site doit être ouvert en HTTPS pour permettre l'installation et le service worker.

Après le premier chargement en ligne, le shell de l'application est mis en cache. Les cartes et autres données géographiques devront ensuite être téléchargées par l'application et stockées localement avant de pouvoir être utilisées hors connexion.
