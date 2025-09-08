import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/mappa/$mappaid/update')({
  component: RouteComponent,
})

function RouteComponent() {
    const params = Route.useParams()
    const navigate = useNavigate()
    return (
    <>
      <div>Hello "/mappa/{params.mappaid}"!</div>
      <button onClick={ () => {
        navigate({
          to: "/mappa"
        })
      }}>Vissza</button>
    </>
  )
}
