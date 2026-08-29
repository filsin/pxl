import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/docs/components')({ component: ComponentsRoute })

function ComponentsRoute() {
  return <Outlet />
}
