import type { ReactNode } from 'react'
import { CodeBlock, PixelText, Text } from '@pxl/pixel-grid'

export function DocPage({
  eyebrow = 'pxl documentation',
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <article className="docs-page">
      <Text as="p" size="xs" className="docs-eyebrow m-0">
        {eyebrow}
      </Text>
      <PixelText as="h1" size="3xl" className="docs-page-title">
        {title}
      </PixelText>
      <Text as="p" size="lg" className="docs-page-lead">
        {description}
      </Text>
      <div className="docs-page-content">{children}</div>
    </article>
  )
}

export function DocSection({
  title,
  id,
  children,
}: {
  title: string
  id?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="docs-section">
      <PixelText as="h2" size="2xl" className="docs-section-title">
        {title}
      </PixelText>
      {children}
    </section>
  )
}

export function CodeSample({ title, children }: { title?: string; children: string }) {
  return (
    <CodeBlock title={title} className="docs-code-block">
      {children}
    </CodeBlock>
  )
}
