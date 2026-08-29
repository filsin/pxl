import { Outlet, createFileRoute } from '@tanstack/react-router'
import { DocsLayout } from '../docs/navigation'

export const Route = createFileRoute('/docs')({ component: DocsRoute })

function DocsRoute() {
  return (
    <DocsLayout>
      <Outlet />
    </DocsLayout>
  )
}
