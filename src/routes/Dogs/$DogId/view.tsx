import { createFileRoute } from '@tanstack/react-router'
import { useNavigate } from '@tanstack/react-router'
import axios from "axios"
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/Dogs/$DogId/view')({
  component: RouteComponent,
})


type Dog = {
  id: string,
  attname: string,
  description: string,
  hypoallergenic: string
  
}
function RouteComponent() {
    const params = Route.useParams()
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(true)
    const [dog, setDog] = useState<Dog>({} as Dog)

    useEffect( () => {
        axios.get(`https://dogapi.dog/api/v2/breeds/${params.DogId}`)
        .then(
          (response) => {
              console.log(response.data);
              dog.id = response.data.data.id
              dog.attname = response.data.data.attributes.name  
              dog.description = response.data.data.attributes.description
              dog.hypoallergenic = response.data.data.attributes.hypoallergenic.toString()
              
              setDog(dog)
              setLoading(false)
          }
        ).finally(() => {setLoading(false)})
    }, [] )
    if(loading){
        return <p>Betöltés...</p>
      }

  return (
    <>
      <h1>Dog Detail View</h1>
      <p>Dog ID: {params.DogId}</p>
      <br />
      <p>Dog name: {dog.attname}</p>
      <br />
      <p>Dog description: {dog.description}</p>
      <br />
      <p>Dog hypoallergenic: {dog.hypoallergenic === "true" ? 'Yes' : 'No'}</p>

      <button onClick={() => {
        navigate( 
            {
              to: "/Dogs"
            }
        )
      }}>Vissza</button>
    </>
  )
}
