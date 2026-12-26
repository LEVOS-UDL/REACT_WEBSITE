import {useEffect, useState} from "react"
import { useParams } from "react-router-dom"
import type { Recipe } from "../Types/Recipes"
import { useNavigate } from "react-router-dom"
import { useStore } from "../Zustand/Store"

function Recipedetail(){
    const {id} = useParams()
    const Navigate = useNavigate()
    const [Recipe, setRecipe] = useState<Recipe | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const deleterecipe = useStore((state) => state.deleteRecipe)

    useEffect(() => {
      fetch(`${import.meta.env.BASE_URL}Recipes.json`)
      .then ((response) =>{
        if (!response.ok){
          throw new Error("load error")
        }
        return response.json() as Promise<Recipe[]>
      })
      .then((data) =>{
        const selectedRecipe = data.find(
          (item) => String(item.id) === id
        )
        if(!selectedRecipe){
          setError("Recipe unavailable")
        } else {
          setRecipe(selectedRecipe)
        }
        setLoading(false)
      })
      .catch(() => {
        setError("something went wrong")
        setLoading(false)
      })
    }, [id])
    if(loading) {
      return<p>loading</p>
    }
    if (error){
      return<p>{error}</p>
    }
    if(!Recipe){
      return<p>recipe not found</p>
    }

    return(
      <article className="Detail">
        <div className="Detail-img">
          <img src={Recipe.image} alt={Recipe.title} />
        </div>
        <div className="Detail-Description">
          {Recipe.description}
        </div>
        <div className="Details">
          <p>Time to make: {Recipe.cookingtime}</p>
          <p>Difficulty: {Recipe.difficulty}</p>
        </div>
        <div className="Detail-content">
          <h1>{Recipe.title}</h1>
        </div>
        <button onClick={() => Navigate(`/Recipes/edit/${Recipe.id}`)}>
          edit
        </button>
        <button onClick={() =>{if (window.confirm("delete recipe?")){deleterecipe(Recipe.id);Navigate("/")}}}>
          delete recipe
        </button>
      </article>
    )
}

export default Recipedetail