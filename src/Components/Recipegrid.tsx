import Recipecard, { type Recipecardprop } from './Recipecard'

function Recipegrid(){
  const Recipe: Recipecardprop[] = [
    {
      id: 1,
      title: "pizza",
      description: "Good",
      difficulty: "medium",
      cookingtime: "1 hour",
      image: "/"
    },
    {
      id: 2,
      title: "hotdog",
      description: "ok",
      difficulty: "easy",
      cookingtime: "30 minutes",
      image: "/"
    }
  ]

  return(
    <div className='Recipe-grid'>
      {Recipe.map((Recipe)=>(
        <Recipecard key={Recipe.id}
        {...Recipe}
      />
      ))}
    </div>
  )
}

export default Recipegrid