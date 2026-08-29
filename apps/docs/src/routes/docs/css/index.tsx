import { Link, createFileRoute } from '@tanstack/react-router'
import { BlockCard, Code, PixelText, Text } from '@pxl/pixel-grid'
import { DocPage, DocSection, CodeSample } from '../../../docs/DocPage'
import { cssFiles } from '../../../docs/css-catalog'

export const Route = createFileRoute('/docs/css/')({ component: CssOverview })

function CssOverview() {
  return (
    <DocPage
      eyebrow="css reference"
      title="CSS installation"
      description="Le package fournit une entrée Tailwind v4 composable ; l’app de démonstration ajoute ensuite sa propre feuille de shell."
    >
      <DocSection title="Import public">
        <CodeSample title="src/styles.css">{`@import "tailwindcss";
@import "@pxl/pixel-grid/css";`}</CodeSample>
        <Text as="p" size="base" className="docs-prose">
          N’importe quelle app Tailwind v4 peut importer cette feuille. Il n’y a pas de
          preset JavaScript obligatoire : les <Code>@utility</Code> et <Code>@theme</Code>
          font partie de l’entrée CSS.
        </Text>
      </DocSection>

      <DocSection title="Choisir une feuille">
        <div className="docs-card-grid">
          {cssFiles.map((file) => (
            <Link key={file.slug} to="/docs/css/$file" params={{ file: file.slug }} className="docs-component-link">
              <BlockCard variant="dark" padding="p-4" className="h-full">
                <PixelText as="h3" size="lg" bold className="m-0">
                  {file.name}
                </PixelText>
                <Text as="p" size="sm" className="m-0 mt-2 text-zinc-400">
                  {file.summary}
                </Text>
              </BlockCard>
            </Link>
          ))}
        </div>
      </DocSection>
    </DocPage>
  )
}
