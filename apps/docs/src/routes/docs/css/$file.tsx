import { createFileRoute } from '@tanstack/react-router'
import { Code, PixelText, Text } from '@pxl/pixel-grid'
import { getCssFile } from '../../../docs/css-catalog'
import { CodeSample, DocPage, DocSection } from '../../../docs/DocPage'

export const Route = createFileRoute('/docs/css/$file')({ component: CssFilePage })

function CssFilePage() {
  const { file: slug } = Route.useParams()
  const file = getCssFile(slug)

  if (!file) {
    return (
      <DocPage
        eyebrow="css reference"
        title="CSS file not found"
        description={`No CSS file matches “${slug}”.`}
      >
        <Text as="p">Retourne à l’index CSS.</Text>
      </DocPage>
    )
  }

  return (
    <DocPage eyebrow={`css / ${file.path}`} title={file.name} description={file.summary}>
      <DocSection title="What it does">
        <ul className="docs-list">
          {file.responsibilities.map((responsibility) => (
            <li key={responsibility}>
              <Text as="span" size="base">{responsibility}</Text>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection title="How to install it">
        <CodeSample title={file.path}>{file.install}</CodeSample>
        <p className="docs-prose">
          En général, préfère l’entrée <Code>@pxl/pixel-grid/css</Code> : elle garantit
          l’ordre des imports et installe le contrat complet. Les sous-chemins sont utiles
          pour isoler une expérimentation ou inspecter un module CSS.
        </p>
      </DocSection>

      <DocSection title="Contribution note">
        <p className="docs-prose">
          Le fichier appartient à <Code>packages/pixel-grid/src/css</Code>. Modifie son
          implémentation dans le package, puis vérifie l’app avec <Code>npm run build</Code>
          et le rapport visuel du canvas.
        </p>
        <PixelText as="p" size="sm" italic className="text-zinc-500">
          Keep the public entry point boring: consumers should not need to know the internal file graph.
        </PixelText>
      </DocSection>
    </DocPage>
  )
}
