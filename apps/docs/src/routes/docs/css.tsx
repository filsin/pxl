import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/docs/css')({ component: CssRoute })

function CssRoute() {
  return <Outlet />
}
