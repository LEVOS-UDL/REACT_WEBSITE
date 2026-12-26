import {create} from "zustand"
import type { Recipe } from "../Types/Recipes"

type StoreState = {
    StoreId: number[]
    toggleStore: (id: number) => void
    recipes: Recipe[]
    addRecipe: (recipe:Recipe) => void
    deleteRecipe: (id: number) => void
    updateRecipe: (recipe: Recipe) => void
    setRecipes: (recipes: Recipe[]) => void
    loggedin: boolean
    login: () => void
    logout: () => void
}

export const useStore = create<StoreState>((set)=>({
    loggedin: false,
    login: () => set ({loggedin: true}),
    logout: () => set ({loggedin: false}),
    recipes: [],
    StoreId: [],
    toggleStore: (id) => set((state) => ({
            StoreId: state.StoreId.includes(id)
            ? state.StoreId.filter((Storeid) => Storeid !== id)
            : [...state.StoreId, id],
        })),

        setRecipes: (recipes) => set({recipes}),

        addRecipe: (recipe) => set((state) =>({
            recipes: [...state.recipes, {...recipe, useradded: true}], 
        })),

        deleteRecipe: (id) => set((state) => ({
            recipes: state.recipes.filter((recipe) => recipe.id !== id),
        })),

        updateRecipe: (updateRecipe) => set((state) => ({
            recipes: state.recipes.map((recipe) => recipe.id === updateRecipe.id ? updateRecipe : recipe),
        }))
}))