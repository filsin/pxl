import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  BlockButton,
  BlockCard,
  CodeBlock,
  PixelText,
  Text,
} from '@pxl/pixel-grid'

export const Route = createFileRoute('/')({ component: PxlHome })

function PxlHome() {
  const navigate = useNavigate()

  return (
    <main className="home-page">
      <section className="home-hero">
        <Text as="p" size="xs" className="home-eyebrow m-0">
          PIXEL-GRID ENGINE / LABORATORY
        </Text>
        <PixelText as="h1" size="5xl" bold className="home-title">
          pxl
        </PixelText>
        <Text as="p" size="xl" className="home-lead">
          Un design system pixel-art pour construire des interfaces nettes,
          composables et alignées sur une grille virtuelle CSS.
        </Text>
        <div className="home-actions">
          <BlockButton variant="white" onClick={() => navigate({ to: '/docs' })}>
            READ THE DOCS
          </BlockButton>
          <BlockButton variant="dark" onClick={() => navigate({ to: '/archive' })}>
            VIEW ARCHIVE
          </BlockButton>
        </div>
      </section>

      <section className="home-objectives">
        <div className="home-section-heading">
          <PixelText as="h2" size="2xl" bold>
            Objectifs
          </PixelText>
          <Text as="p" size="base">
            Le projet garde la palette emerald/teal et l’énergie visuelle d’OreUI,
            tout en cachant la géométrie pixel dans des primitives réutilisables.
          </Text>
        </div>
        <div className="home-objective-grid">
          <BlockCard variant="dark" padding="p-5">
            <PixelText as="h3" size="lg" bold className="m-0">
              Quantized by default
            </PixelText>
            <Text as="p" size="sm" className="m-0 mt-2">
              Les tailles, espaces, borders et tracks Tailwind s’expriment en
              pixels virtuels sans renoncer aux classes habituelles.
            </Text>
          </BlockCard>
          <BlockCard variant="dark" padding="p-5">
            <PixelText as="h3" size="lg" bold className="m-0">
              Components + CSS
            </PixelText>
            <Text as="p" size="sm" className="m-0 mt-2">
              Le package porte les composants React, les tokens CSS, BlockFont et
              les helpers de layout ; cette app les documente et les démontre.
            </Text>
          </BlockCard>
        </div>
      </section>

      <section className="home-install">
        <div>
          <PixelText as="h2" size="2xl" bold>
            Installer en quelques lignes
          </PixelText>
          <Text as="p" size="base">
            Installe la librairie, importe son entrée CSS après Tailwind, puis
            place tes écrans sous PixelCanvas.
          </Text>
        </div>
        <CodeBlock title="terminal" className="home-code">
          npm install @pxl/pixel-grid
        </CodeBlock>
        <Text as="p" size="sm" className="home-footnote">
          Pour la configuration complète et le fonctionnement de la grille,
          consulte la documentation.
        </Text>
      </section>
    </main>
  )
}
