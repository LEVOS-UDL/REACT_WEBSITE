import { useEffect, useState } from "react"
import type { Recipe } from "../Types/Recipes"
import Recipecard from "../Components/Recipecard"
import {useStore} from "../Zustand/Store"

function Favourites(){
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const StoreId = useStore(
    (state) => state.StoreId
  )


useEffect(() => {
  fetch(`${import.meta.env.BASE_URL}Recipes.json`)
  .then((response) => {
    if(!response.ok) {
      throw new Error("recipes unable to be loaded")
    }
    return response.json() as Promise<Recipe[]>
  })
  .then((data) => {
    setRecipes(data)
    setLoading(false)
  })
  .catch(() =>{
    setError("RECIPES LOAD ERROR")
    setLoading(false)
  })
}, [])

if (loading) return <p>loading</p>
if (error) return <p>{error}</p>

const FavouriteRecipes = recipes.filter((Recipe) => 
  StoreId.includes(Recipe.id)
)

return(
  <section>
    <h1>Favourites</h1>

    {FavouriteRecipes.length === 0 ? (
      <p>no favourites</p>
    ) : (
      <div className="Recipe-grid">
      {FavouriteRecipes.map((recipe) => (
        <Recipecard key={recipe.id} {...recipe} />
      ))}
    </div>
    )}
  </section>
)
}

export default Favourites