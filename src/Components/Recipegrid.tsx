import Recipecard from './Recipecard'
import { useEffect, useState } from 'react'
import type { Recipe } from '../Types/Recipes'
import { useStore } from '../Zustand/Store'

function Recipegrid(){
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const recipes = useStore((state) => state.recipes)
  const setRecipes = useStore((state) => state.setRecipes)


  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}Recipes.json`)
    .then((Response)=>{
      if (!Response.ok){
        throw new Error("RECIPES NOT FOUND")
      }
      return Response.json() as Promise<Recipe[]>
    })
    .then((data) => {
      if(useStore.getState().recipes.length === 0){
        setRecipes(data)
      }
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

  if (recipes.length === 0) {
    return <p>no recipes</p>
  }

  return (
    <div className='Recipe-grid'>
      {recipes.map((recipe) => (
        <Recipecard key={recipe.id} {...recipe} />
      ))}
    </div>
  )
}
export default Recipegrid