import Recipecard from './Recipecard'
import { useEffect, useState } from 'react'
import type { Recipe } from '../Types/Recipes'

function Recipegrid(){
  const [Recipes, setRecipes] = useState<Recipe[]>([]) 
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}Recipes.json`)
    .then((Response)=>{
      if (!Response.ok){
        throw new Error("RECIPES NOT FOUND")
      }
      return Response.json() as Promise<Recipe[]>
    })
    .then((data) => {
      setRecipes(data)
      setLoading(false)
    })
    .catch(() => {
      setError("cant load recipes")
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <p>{error}</p>
  }

  if (Recipes.length === 0) {
    return <p>no recipes</p>
  }

  return (
    <div className='Recipe-grid'>
      {Recipes.map((recipe) => (
        <Recipecard key={recipe.id} {...recipe} />
      ))}
    </div>
  )
}
export default Recipegrid