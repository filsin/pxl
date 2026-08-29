import { createFileRoute } from '@tanstack/react-router'
import { Code, Text } from '@pxl/pixel-grid'
import { getComponentDoc } from '../../../docs/catalog'
import { CodeSample, DocPage, DocSection } from '../../../docs/DocPage'

export const Route = createFileRoute('/docs/components/$component')({ component: ComponentDetail })

function ComponentDetail() {
  const { component: slug } = Route.useParams()
  const component = getComponentDoc(slug)

  if (!component) {
    return (
      <DocPage
        eyebrow="component reference"
        title="Component not found"
        description={`No component matches “${slug}”.`}
      >
        <Text as="p">Retourne au catalogue Components.</Text>
      </DocPage>
    )
  }

  return (
    <DocPage
      eyebrow={`${component.kind} reference`}
      title={component.name}
      description={component.summary}
    >
      <DocSection title="Live demo">
        <div className="component-demo">{component.demo()}</div>
      </DocSection>

      <DocSection title="Import">
        <CodeSample>{component.importStatement}</CodeSample>
      </DocSection>

      <DocSection title="Usage">
        <CodeSample>{component.usage}</CodeSample>
      </DocSection>

      <DocSection title="Contract">
        <ul className="docs-list">
          {component.notes.map((note) => (
            <li key={note}>
              <Text as="span" size="base">
                {note}
              </Text>
            </li>
          ))}
        </ul>
        <p className="docs-prose">
          Les composants exposent <Code>className</Code> quand cela a du sens ; la
          fusion est centralisée dans <Code>cn()</Code>, donc une surcharge Tailwind
          reste lisible au point d’utilisation.
        </p>
      </DocSection>
    </DocPage>
  )
}
