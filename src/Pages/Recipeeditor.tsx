import { useEffect, useState } from "react"
import type { Recipe } from "../Types/Recipes"
import { useStore } from "../Zustand/Store"
import { useParams } from "react-router-dom"

function Recipeeditor(){
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [difficulty, setDifficulty] = useState("")
  const [image, setImage] = useState("")
  const [cookingtime, setCookingtime] = useState("")
  const addRecipe = useStore((state) => state.addRecipe)
  const recipes = useStore((state) => state.recipes)
  const {id} = useParams()

  useEffect(() => {
    if (id) {
      const existingrecipe = recipes.find(recipe => recipe.id === Number(id)
    )

    if(existingrecipe){
      setTitle(existingrecipe.title)
      setDescription(existingrecipe.description)
      setDifficulty(existingrecipe.difficulty)
      setCookingtime(existingrecipe.cookingtime)
      setImage(existingrecipe.image)
    }
    }
  }, [id, recipes])

  function submit(event: React.FormEvent<HTMLFormElement>){
    event.preventDefault()

    if (title.trim().length < 5){
      alert("must be longer than 5 characters")
      return
    }

    if (description.trim().length < 15){
      alert("description must have at least 15 characters")
      return
    }

    if (!cookingtime.trim()){
      alert ("must enter amount of time")
      return
    }
    const newRecipe: Recipe = {
      id: recipes.length > 0 ? Math.max(...recipes.map((recipe) => recipe.id)) + 1 : 1,
      title,
      difficulty,
      description,
      cookingtime,
      image
    }

    addRecipe(newRecipe)
    alert("submitted")
  }
  return(
    <section>
      <h1>add recipe</h1>
      <form onSubmit={submit}>
        <label htmlFor="recipe-title">RECIPE TITLE</label>
        <input type="text" id="recipe-title" value={title} onChange={(event) => setTitle(event.target.value)}></input>
        <label htmlFor="description">DESCRIPTION</label>
        <textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)}></textarea>
        <label>DIFFICULTY</label>
        <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
          <option value="easy">easy</option>
          <option value="medium">medium</option>
          <option value="hard">hard</option>
        </select>
        <label htmlFor="cooking-time">COOKING TIME</label>
        <input id="cooking-time" type="text" value={cookingtime} onChange={(event) => setCookingtime(event.target.value)}></input>
        <label>IMAGE</label>
        <input type="text" value={image} onChange={(event) => setImage(event.target.value)}></input>
        <button type="submit">ADD Recipe</button>
      </form>
    </section>
  )
}


export default Recipeeditor