import { Link, createFileRoute } from '@tanstack/react-router'
import { BlockCard, PixelText, Text } from '@pxl/pixel-grid'
import { componentDocs } from '../../../docs/catalog'
import { DocPage, DocSection } from '../../../docs/DocPage'

export const Route = createFileRoute('/docs/components/')({ component: ComponentsIndex })

function ComponentsIndex() {
  return (
    <DocPage
      eyebrow="component reference"
      title="Components"
      description="Chaque primitive garde une interface courte, des métriques quantifiées et un point d’extension className fusionné par cn()."
    >
      <DocSection title="Catalogue">
        <div className="docs-component-index">
          {componentDocs.map((component) => (
            <Link
              key={component.slug}
              to="/docs/components/$component"
              params={{ component: component.slug }}
              className="docs-component-link"
            >
              <BlockCard variant="dark" padding="p-4" className="h-full">
                <Text as="p" size="xs" className="m-0 text-emerald-300">
                  {component.kind}
                </Text>
                <PixelText as="h3" size="lg" bold className="m-0 mt-2">
                  {component.name}
                </PixelText>
                <Text as="p" size="sm" className="m-0 mt-2 text-zinc-400">
                  {component.summary}
                </Text>
              </BlockCard>
            </Link>
          ))}
        </div>
      </DocSection>
    </DocPage>
  )
}
