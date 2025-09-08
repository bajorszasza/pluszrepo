import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/animals/$animalId/delete')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/animals/$animalId/delete"!</div>
}
