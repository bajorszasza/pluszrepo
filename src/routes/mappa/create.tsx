import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/mappa/create')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()

  return (
    <>
    <div>Hello "/mappa/create"!</div>
    <button onClick={ () => {
      navigate({
        to: "/mappa"
      })
    }}>Vissza</button>
    </>
  )
}
