# pxl

`pxl` est un laboratoire de design system pixel-art pour le web. Il combine une
grille virtuelle CSS, des primitives React et une app TanStack Start qui sert à
la fois de documentation et d’exemple d’intégration.

Le rendu conserve la palette emerald/teal du projet SteelMC et s’inspire des
surfaces et bevels de l’interface Bedrock/OreUI.

## Workspace

```text
apps/docs/                 TanStack Start : docs + exemple consommateur
packages/pixel-grid/       librairie React, CSS, BlockFont et effets WebGL
docs/                      notes d’architecture et recherche de déploiement
```

La page d’origine a été conservée dans l’app à la route `/archive`.

## Installation

```bash
npm install
npm run dev
```

La homepage est disponible sur `http://localhost:3000`. La documentation est
sur `/docs`.

## Utiliser la librairie

```bash
npm install @pxl/pixel-grid
```

Dans la feuille Tailwind v4 de l’application consommatrice :

```css
@import "tailwindcss";
@import "@pxl/pixel-grid/css";
```

Puis monter un canvas commun :

```tsx
import { BlockButton, PixelCanvas } from '@pxl/pixel-grid'

export function App() {
  return (
    <PixelCanvas pixelSize={1.5}>
      <BlockButton variant="white">PLAY</BlockButton>
    </PixelCanvas>
  )
}
```

L’entrée CSS remplace les tokens `text-*`, `leading-*`, spacing et borders
Tailwind par des valeurs exprimées en multiples de `--pixel`. Les classes
Tailwind normales restent donc utilisables ; les composants ajoutent seulement
les métriques nécessaires à leur contrat visuel.

## Commandes du monorepo

```bash
npm run generate-routes  # régénère l’arbre TanStack Router
npm run typecheck        # vérifie le package et l’app
npm run build            # build Turbo du package puis de l’app
npm run preview          # prévisualise l’app compilée
```

`npm run dev` construit d’abord la librairie puis lance Turbo avec l’app et le
watcher TypeScript du package. Les modifications de `packages/pixel-grid`
restent ainsi visibles dans l’app de documentation.

## Déploiement Cloudflare

Deux sorties sont disponibles parce que TanStack Start peut être utilisé comme
application SSR ou comme site documentaire pré-rendu.

### Cloudflare Workers — cible SSR recommandée

La configuration officielle actuelle de TanStack Start pour Cloudflare utilise
`@cloudflare/vite-plugin`, `wrangler` et l’entrée
`@tanstack/react-start/server-entry` :

```bash
npm run deploy
```

Cette commande lance le build Turbo puis `wrangler deploy` dans `apps/docs`.
Pour un projet Workers Builds, configure le root directory sur `apps/docs`, ou
utilise le build filtré depuis la racine :

```bash
npx turbo run build --filter=@pxl/docs...
```

Voir la [configuration d’hébergement TanStack Start](https://tanstack.com/start/latest/docs/framework/react/guide/hosting)
et le [guide Cloudflare TanStack Start](https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/).

### Cloudflare Pages — sortie statique

La documentation n’a pas besoin de server functions : le build active le
pré-rendu des routes et écrit les pages HTML dans `apps/docs/dist/client`.
Pour un projet Pages, configure depuis la racine du dépôt :

```text
Root directory: /
Build command: npm run build
Build output directory: apps/docs/dist/client
```

Ou déploie localement avec :

```bash
npm run deploy:pages
```

Cette voie est statique et ne doit pas être utilisée si l’app ajoute ensuite de
l’authentification, des server functions ou du SSR dépendant d’une requête ;
dans ce cas, utilise Workers. Les réglages de root directory et de build sont
documentés dans la [configuration Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/)
et le fonctionnement des monorepos dans la [documentation Pages monorepos](https://developers.cloudflare.com/pages/configuration/monorepos/).

Les détails vérifiés et les commandes Workers Builds sont conservés dans
[`docs/research/cloudflare-turbo-deployment.md`](docs/research/cloudflare-turbo-deployment.md).

## Contribution

Commence par `/docs/how-it-works`, puis lis
[`docs/architecture/current-contract.md`](docs/architecture/current-contract.md).
Une modification du package doit être vérifiée avec `npm run typecheck` et
`npm run build`, puis contrôlée visuellement dans l’app.
