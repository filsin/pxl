import type { ReactNode } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { Column, PixelText, Text, cn } from '@pxl/pixel-grid'
import { componentNavItems } from './component-nav'
import { cssFiles } from './css-catalog'

type StaticDocsPath =
  | '/'
  | '/docs'
  | '/docs/install'
  | '/docs/how-it-works'
  | '/docs/components'
  | '/docs/css'
  | '/archive'

function StaticNavLink({
  to,
  children,
  active = false,
}: {
  to: StaticDocsPath
  children: ReactNode
  active?: boolean
}) {
  return (
    <Link
      to={to}
      className={cn('docs-nav-link', active && 'docs-nav-link-active')}
    >
      {children}
    </Link>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <Text as="p" size="xs" className="docs-nav-section-label m-0">
      {children}
    </Text>
  )
}

export function DocsSidebar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const activePath = pathname.replace(/\/$/, '') || '/'

  return (
    <aside className="docs-sidebar" aria-label="Documentation navigation">
      <Column gap={5}>
        <div>
          <PixelText as="p" size="lg" bold className="m-0 text-white">
            pxl docs
          </PixelText>
          <Text as="p" size="xs" className="m-0 mt-1 text-zinc-500">
            Pixel-grid design system
          </Text>
        </div>

        <nav className="docs-nav">
          <Column gap={1}>
            <StaticNavLink to="/docs" active={activePath === '/docs'}>
              Overview
            </StaticNavLink>
            <StaticNavLink to="/docs/install" active={activePath === '/docs/install'}>
              How to install
            </StaticNavLink>
            <StaticNavLink to="/docs/how-it-works" active={activePath === '/docs/how-it-works'}>
              How it works
            </StaticNavLink>
          </Column>

          <SectionLabel>Components</SectionLabel>
          <Column gap={1} className="mt-2">
            <StaticNavLink to="/docs/components" active={activePath === '/docs/components'}>
              All components
            </StaticNavLink>
            {componentNavItems.map((item) => (
              <Link
                key={item.slug}
                to="/docs/components/$component"
                params={{ component: item.slug }}
                className={cn(
                  'docs-nav-link docs-nav-link-child',
                  activePath === `/docs/components/${item.slug}` && 'docs-nav-link-active',
                )}
              >
                {item.name}
              </Link>
            ))}
          </Column>

          <SectionLabel>CSS</SectionLabel>
          <Column gap={1} className="mt-2">
            <StaticNavLink to="/docs/css" active={activePath === '/docs/css'}>
              CSS installation
            </StaticNavLink>
            {cssFiles.map((file) => (
              <Link
                key={file.slug}
                to="/docs/css/$file"
                params={{ file: file.slug }}
                className={cn(
                  'docs-nav-link docs-nav-link-child',
                  activePath === `/docs/css/${file.slug}` && 'docs-nav-link-active',
                )}
              >
                {file.name}
              </Link>
            ))}
          </Column>
        </nav>
      </Column>
    </aside>
  )
}

export function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="docs-shell">
      <header className="docs-header">
        <Link to="/" className="docs-brand">
          <PixelText as="span" size="lg" bold>
            pxl
          </PixelText>
          <Text as="span" size="xs" className="text-zinc-500">
            pixel grid engine
          </Text>
        </Link>
        <nav className="docs-header-actions" aria-label="Project navigation">
          <Link to="/archive" className="docs-header-link">
            Archived page
          </Link>
        </nav>
      </header>

      <div className="docs-layout">
        <DocsSidebar />
        <main className="docs-main">{children}</main>
      </div>
    </div>
  )
}
