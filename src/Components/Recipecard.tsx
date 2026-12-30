import type { Recipe } from "../Types/Recipes"
import { useNavigate } from "react-router-dom"
import {useStore} from "../Zustand/Store"

type Recipecardprop = Recipe


function Recipecard({
  id,
  title,
  description,
  cookingtime,
  difficulty,
  image,
}: Recipecardprop){
  
  const Navigate = useNavigate()
  const {StoreId, toggleStore} = useStore()
  const isStore = StoreId.includes(id)

  return(
    <article className="Recipe-card">
      <img src={`${import.meta.env.BASE_URL}${image.replace(/^\//,'')}`} alt="/"/>
      <div className="Card-content">
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="Recipe-description">
          <span>{cookingtime}</span>
          <span>{difficulty}</span>
        </div>
        <button onClick={() => Navigate(`/Recipes/${id}`)} type="button">view</button>
        <button type="button" onClick={() => toggleStore(id)}>{isStore ? "remove" : "add"}</button>
      </div>
    </article>
  )
}

export default Recipecard