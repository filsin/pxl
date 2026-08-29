import { createFileRoute } from '@tanstack/react-router'
import { Code, PixelText } from '@pxl/pixel-grid'
import { CodeSample, DocPage, DocSection } from '../../docs/DocPage'

export const Route = createFileRoute('/docs/how-it-works')({ component: HowItWorksPage })

function HowItWorksPage() {
  return (
    <DocPage
      eyebrow="architecture"
      title="How it works"
      description="pxl ne redessine pas chaque composant : il donne à Tailwind et aux helpers un même système de coordonnées."
    >
      <DocSection title="Le pixel virtuel">
        <p className="docs-prose">
          Le token <Code>--pixel</Code> vaut <Code>1.5px</Code> par défaut. Une valeur
          numérique de spacing, de border ou de taille devient un multiple de ce token.
          Le navigateur peut toujours rasteriser une valeur CSS fractionnaire, mais chaque
          frontière logique tombe sur la même suite de coordonnées.
        </p>
        <CodeSample title="CSS math">{`:root {
  --pixel: 1.5px;
}

.space-example {
  padding: calc(4 * var(--pixel));
}`}</CodeSample>
      </DocSection>

      <DocSection title="Pourquoi round()">
        <p className="docs-prose">
          Les fractions distribuées par <Code>1fr</Code>, flex-grow ou une largeur en
          pourcentage peuvent déplacer une frontière d’un demi-pixel. Les tracks de
          <Code>Grid</Code> et les distributions de <Code>Row</Code>/<Code>Column</Code>
          utilisent donc <Code>round(down, …, var(--pixel))</Code>, puis gardent le reste
          sur le bord final.
        </p>
        <CodeSample title="grid.css">{`.pixel-grid {
  grid-template-columns: repeat(
    var(--pixel-grid-column-count),
    round(down, var(--available-track), var(--pixel))
  );
}`}</CodeSample>
      </DocSection>

      <DocSection title="Typographie et sémantique">
        <p className="docs-prose">
          <PixelText as="span" size="lg" bold>Text</PixelText> est la base sémantique :
          son prop <Code>as</Code> choisit la balise et <Code>size</Code> choisit une
          classe Tailwind dont la valeur est remplacée par un token quantifié.{' '}
          <Code>PixelText</Code> dérive de cette API et ne change que la police en
          BlockFont.
        </p>
        <p className="docs-prose">
          Le texte inline reste intrinsèque : la largeur d’un fragment dans une phrase
          dépend du contenu précédent et ne peut pas promettre un x-origin global. Les
          surfaces en mode block et les containers marqués strict sont, eux, inspectables
          par le debugger.
        </p>
      </DocSection>

      <DocSection title="Le contrat de debug">
        <CodeSample title="strict vs intrinsic">{`<Code mode="inline">inline</Code>
<Code mode="block">block</Code>

<BlockCard data-pixel-align="strict">
  Layout surface
</BlockCard>`}</CodeSample>
        <p className="docs-prose">
          Le rapport de <Code>validateLayoutAlignment</Code> ne prétend pas que tous les
          glyphes et effets WebGL peuvent être strictement alignés. Il inspecte les
          surfaces qui possèdent un contrat géométrique, et laisse les textes inline ou
          <Code>PixelBlast</Code> dans la catégorie intrinsèque/décorative.
        </p>
      </DocSection>

      <DocSection title="Build et déploiement">
        <CodeSample title="terminal">{`npm run build
npm run deploy       # Cloudflare Workers / SSR
npm run deploy:pages # Cloudflare Pages / statique`}</CodeSample>
        <p className="docs-prose">
          Le build pré-rend les routes documentaires dans <Code>apps/docs/dist/client</Code>,
          ce qui permet un déploiement Pages statique. La sortie Worker dans{' '}
          <Code>apps/docs/dist/server</Code> reste la cible recommandée si l’app a besoin
          de SSR ou de server functions.
        </p>
      </DocSection>
    </DocPage>
  )
}
