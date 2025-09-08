import { Button } from '@/components/ui/button';
import { createFileRoute } from '@tanstack/react-router'
import { useNavigate } from '@tanstack/react-router'
import axios from "axios"
import { useEffect, useState } from 'react';


export const Route = createFileRoute('/Dogs/')({
  component: RouteComponent,
})


type Dog = {
  id: number,
  name: string
}

function RouteComponent() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(true)
    const [dogs, setDogs] = useState<Dog[]>([])

useEffect( () => {
    axios.get("https://dogapi.dog/api/v2/breeds")
    .then(
      (response) => {
        response.data.data.map( (item: { id: number; name: string }) => {
            dogs.push({id: item.id, name: item.name})
        })
          setDogs(dogs)
          setLoading(false)
      }
    ).finally(() => {setLoading(false)})
}, [] )
 if(loading){
    return <p>Betöltés...</p>
  }

  return (
  <>
    <table>

        <thead>
            <th>Id</th>
            <th>name</th>
        </thead>
        <tbody>
            {dogs.map((dog) => (
                <tr key={dog.id}>
                    <td>{dog.id}</td>
                    <td>{dog.name}</td>
                    <td><Button variant={"ghost"} onClick={() => {
                        navigate(
                            {to: "/Dogs/$DogId/view", params: { DogId: dog.id.toString() }
                        })
                    }}>Megtekintés</Button></td>
                </tr>
            ))}
        </tbody>
    </table>
  </>
  )
}
