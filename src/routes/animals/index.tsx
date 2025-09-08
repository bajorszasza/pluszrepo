import { createFileRoute, useNavigate } from '@tanstack/react-router'
import axios from "axios"
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/animals/')({
  component: RouteComponent,
})

export const animals = [
  {
    id: 1,
    name: "Morzsi",
    type: "kutya"
  },
    {
    id: 2,
    name: "Cica",
    type: "Macska"
  }
]

type Cat = {
  height: number,
  id: number,
  url: string,
  width: number
}
function RouteComponent() {
  //https://api.thecatapi.com/v1/images/search?limit=10
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(true)
  const [cats, setCats] = useState<Cat[]>([]) 

  useEffect( () => {
    axios.get("https://api.thecatapi.com/v1/images/search?limit=10")
    .then(
      (tomb) => {
          setCats(tomb.data)
          setLoading(false)
      }
    ).finally(() => {setLoading(false)})
  }, [] )
  if(loading){
    return <p>Betöltés...</p>
  }
  
  return (
    <>
      <button onClick={() => {
        navigate(
          {
            to: "/animals/create"
          }
        )
      }}>Létrehozzás</button>
      <table>
        <thead>
          <th>Azonosító</th>
          <th>url</th>
          <th>Magasság</th>
          <th>Szélesség</th>
        </thead>
        <tbody>
          {cats.map((animal) => {
            return (
            <tr key={animal.id}>
              <td>{animal.id}</td>
              <td>{animal.url}</td>
              <td>{animal.height}</td>
              <td>{animal.width}</td>
              <td>
                <button onClick={() => {
                  navigate({
                    to: "/animals/$animalId/update",
                    params: {
                      animalId: animal.id.toString()
                    }
                  })
                }}>Módosítás</button>
              </td>
                <td>
                <button onClick={() => {
                  navigate({
                    to: "/animals/$animalId/delete",
                    params: {
                      animalId: animal.id.toString()
                    }
                  })
                }}>Törlés</button>
              </td>
            </tr>
            )
          })}

        </tbody>
      </table>
    </>
  )
}
