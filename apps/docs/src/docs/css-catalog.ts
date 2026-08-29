export interface CssFileDoc {
  slug: string
  name: string
  path: string
  summary: string
  responsibilities: string[]
  install: string
}

export const cssFiles: CssFileDoc[] = [
  {
    slug: 'index',
    name: 'index.css',
    path: 'src/css/index.css',
    summary: 'Le point d’entrée public du design system CSS.',
    responsibilities: [
      'Importe les polices et les feuilles spécialisées dans le bon ordre.',
      'Déclare --pixel, les tokens Tailwind quantifiés et les utilitaires de spacing/border.',
      'Expose le canvas et les overlays de debug de la grille virtuelle.',
    ],
    install: '@import "@pxl/pixel-grid/css";',
  },
  {
    slug: 'grid',
    name: 'grid.css',
    path: 'src/css/grid.css',
    summary: 'Fait atterrir les colonnes de Grid sur des frontières de pixels virtuels.',
    responsibilities: [
      'Remplace la distribution fractionnaire de 1fr par des tracks arrondis avec round(down, …).',
      'Conserve le reste de largeur sur le bord final au lieu de le propager dans chaque colonne.',
      'Fournit les variantes pixel-grid-cols-* et leurs breakpoints.',
    ],
    install: '@import "@pxl/pixel-grid/css/grid.css";',
  },
  {
    slug: 'flex',
    name: 'flex.css',
    path: 'src/css/flex.css',
    summary: 'Fournit les rails CSS consommés par Row, Column, Stack, Cluster et les effets block.',
    responsibilities: [
      'Définit les primitives flex et la distribution quantifiée des helpers.',
      'Centralise pixel-border, pixel-shadow et pixel-pressable.',
      'Donne aux surfaces BlockButton et BlockCard leurs displays structurels.',
    ],
    install: '@import "@pxl/pixel-grid/css/flex.css";',
  },
  {
    slug: 'components',
    name: 'components.css',
    path: 'src/css/components.css',
    summary: 'Regroupe les métriques par défaut des composants et de la typographie.',
    responsibilities: [
      'Quantifie les tailles, line-heights, paddings et ombres des composants.',
      'Laisse les classes Tailwind explicites et les style props reprendre la main.',
      'Définit le contrat strict/intrinsic de Code et les métriques de texte.',
    ],
    install: '@import "@pxl/pixel-grid/css/components.css";',
  },
  {
    slug: 'fonts',
    name: 'fonts.css',
    path: 'src/css/fonts.css',
    summary: 'Enregistre les quatre variantes WOFF de BlockFont fournies par le package.',
    responsibilities: [
      'Expose BlockFont en regular, italic, bold et bold italic.',
      'Garde les fichiers de police avec la librairie au lieu de les laisser dans public/.',
      'Permet à font-block de rester utilisable dans une autre app consommatrice.',
    ],
    install: '@import "@pxl/pixel-grid/css/fonts.css";',
  },
  {
    slug: 'app-styles',
    name: 'styles.css',
    path: 'apps/docs/src/styles.css',
    summary: 'Feuille privée de l’app qui compose la homepage et le shell de documentation.',
    responsibilities: [
      'Importe Tailwind puis l’entrée publique @pxl/pixel-grid/css pour cet exemple consommateur.',
      'Définit uniquement la mise en page de la homepage, de la sidebar et des pages de docs.',
      'Ne fait pas partie du package : une app consommatrice garde sa propre feuille shell.',
    ],
    install: `@import "tailwindcss";
@import "@pxl/pixel-grid/css";

/* puis les styles propres à votre application */`,
  },
]

export function getCssFile(slug: string) {
  return cssFiles.find((file) => file.slug === slug)
}
