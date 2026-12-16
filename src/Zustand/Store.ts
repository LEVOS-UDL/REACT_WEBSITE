import {create} from "zustand"

type StoreState = {
    StoreId: number[]
    toggleStore: (id: number) => void
}

export const useStore = create<StoreState>((set)=>({
    StoreId: [],
    toggleStore: (id) =>
        set((state) => ({
            StoreId: state.StoreId.includes(id)
            ? state.StoreId.filter((Storeid) => Storeid !== id)
            : [...state.StoreId, id],
        }))
}))