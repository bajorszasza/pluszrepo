import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { animals  } from '..'

export const Route = createFileRoute('/animals/$animalId/update')({
  component: RouteComponent,
})

function RouteComponent() {
  const params = Route.useParams()
  const navigate = useNavigate()
  const x = animals.find((cats) => cats.id.toString() === params.animalId)
  if(!x){
    navigate({
      to: "/animals"
    })
    return null;
  }
  return (
    <>
      <div key={x.id}>
        <p>Állat Azonosító: {x?.id}</p>
        <p>Állat Név: {x?.name}</p>
        <p>Állat Type: {x.type}</p>
      </div>
    </>
  )

}
