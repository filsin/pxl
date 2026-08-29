import { createFileRoute } from '@tanstack/react-router'
import { Code } from '@pxl/pixel-grid'
import { CodeSample, DocPage, DocSection } from '../../docs/DocPage'

export const Route = createFileRoute('/docs/install')({ component: InstallPage })

function InstallPage() {
  return (
    <DocPage
      eyebrow="getting started"
      title="How to install"
      description="Le package contient les composants React, les utilitaires CSS, BlockFont et les métriques de grille."
    >
      <DocSection title="1. Installer le package">
        <CodeSample title="terminal">npm install @pxl/pixel-grid</CodeSample>
      </DocSection>

      <DocSection title="2. Importer le CSS après Tailwind">
        <CodeSample title="src/styles.css">{`@import "tailwindcss";
@import "@pxl/pixel-grid/css";`}</CodeSample>
        <p className="docs-prose">
          L’ordre est important : Tailwind est initialisé en premier, puis pxl ajoute
          ses tokens, utilitaires et composants CSS. L’entrée publique importe les
          feuilles spécialisées ainsi que <Code>BlockFont</Code>.
        </p>
      </DocSection>

      <DocSection title="3. Monter le canvas">
        <CodeSample title="src/app.tsx">{`import { PixelCanvas } from "@pxl/pixel-grid"

export function App() {
  return (
    <PixelCanvas pixelSize={1.5}>
      <Documentation />
    </PixelCanvas>
  )
}`}</CodeSample>
        <p className="docs-prose">
          <Code>PixelCanvas</Code> est le seam entre le runtime React et les règles CSS :
          il publie <Code>--pixel</Code>, fournit le contexte à <Code>usePixelGrid</Code>
          et peut afficher l’overlay de diagnostic.
        </p>
      </DocSection>

      <DocSection title="Développement dans ce monorepo">
        <CodeSample title="terminal">{`npm install
npm run dev
npm run typecheck
npm run build`}</CodeSample>
        <p className="docs-prose">
          L’app <Code>@pxl/docs</Code> est à la fois la documentation et le consommateur
          de workspace de <Code>@pxl/pixel-grid</Code>. Les tâches sont orchestrées par
          Turbo ; une modification du package est donc vérifiée par les mêmes commandes
          que l’application.
        </p>
      </DocSection>
    </DocPage>
  )
}
