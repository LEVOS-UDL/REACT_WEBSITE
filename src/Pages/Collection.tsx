import { useStore } from "../Zustand/Store"
import Recipecard from "../Components/Recipecard"

function Collection(){
    const recipes = useStore((state) => state.recipes)

    const userRecipes = recipes.filter(
        (recipe) => recipe.useradded === true
    )
    return(
        <section>
            <h1>collection</h1>

            {userRecipes.length === 0 ? (
                <p>no recipes added</p>
            ) : (
                <div className="Recipe-grid">
                    {userRecipes.map((recipe) => (
                        <Recipecard key={recipe.id} {...recipe} />
                    ))}
                </div>
            )}
        </section>
    )
}


export default Collection