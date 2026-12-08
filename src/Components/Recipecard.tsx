
export type Recipecardprop = {
  id: number
  title: string
  description: string
  cookingtime: string
  difficulty: string
  image: string
}

function Recipecard({
  title,
  description,
  cookingtime,
  difficulty,
  image,
}: Recipecardprop){
  return(
    <article className="Recipe-card">
      <img src={image} alt="/"/>
      <div className="Card-content">
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="Recipe-description">
          <span>{cookingtime}</span>
          <span>{difficulty}</span>
        </div>
        <button type="button">view</button>
      </div>
    </article>
  )
}

export default Recipecard