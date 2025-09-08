import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/mappa/')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()

  return (
    <>
      <div>Én vagyok a mappa táblázatos nézete!</div>
      <button onClick={() => navigate({
        to: "/mappa/create"
      })}>Létrehozás</button>

      <table>
        <tbody>
          <td>#1 mappa</td>
          <td><button onClick={ () =>{navigate({to: "/mappa/$mappaid/update", params: {
            mappaid: "1"
          }})}}>Módosítás</button></td>
        </tbody>
      </table>
    </>
  )
}
