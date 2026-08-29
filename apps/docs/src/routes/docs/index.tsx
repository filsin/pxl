import { Link, createFileRoute } from '@tanstack/react-router'
import { BlockCard, Column, PixelText, Text } from '@pxl/pixel-grid'
import { DocPage, DocSection } from '../../docs/DocPage'

export const Route = createFileRoute('/docs/')({ component: DocsOverview })

function DocsOverview() {
  return (
    <DocPage
      eyebrow="pxl / documentation"
      title="Build on the virtual grid"
      description="Guide de prise en main pour utiliser pxl dans une app et contribuer au moteur pixel-art."
    >
      <DocSection title="Par où commencer">
        <div className="docs-card-grid">
          <BlockCard variant="dark" padding="p-5">
            <PixelText as="h3" size="lg" bold className="m-0">
              01 / Install
            </PixelText>
            <Text as="p" size="sm" className="m-0 mt-2">
              Ajoute le package React et branche son CSS dans ta feuille Tailwind.
            </Text>
            <Link to="/docs/install" className="docs-inline-link mt-4">
              Lire l’installation →
            </Link>
          </BlockCard>
          <BlockCard variant="dark" padding="p-5">
            <PixelText as="h3" size="lg" bold className="m-0">
              02 / Understand
            </PixelText>
            <Text as="p" size="sm" className="m-0 mt-2">
              Comprends le rôle de --pixel, de round() et du contrat strict de debug.
            </Text>
            <Link to="/docs/how-it-works" className="docs-inline-link mt-4">
              Voir le modèle →
            </Link>
          </BlockCard>
        </div>
      </DocSection>

      <DocSection title="Références">
        <Column gap={3}>
          <Text as="p" size="base" className="m-0">
            La catégorie <Link to="/docs/components" className="docs-inline-link">Components</Link>{' '}
            documente chaque primitive React avec un exemple vivant et son contrat.
          </Text>
          <Text as="p" size="base" className="m-0">
            La catégorie <Link to="/docs/css" className="docs-inline-link">CSS</Link>{' '}
            explique l’installation globale puis le rôle de chaque fichier de la librairie.
          </Text>
        </Column>
      </DocSection>
    </DocPage>
  )
}
