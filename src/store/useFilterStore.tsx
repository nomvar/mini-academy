import { create } from "zustand"

interface FilterState {
    searchQuery: string,
    category: string | null;

}

interface FilterAction {
    setSearchQuery: (query: string) => void
    setCategory: (category: string | null) => void
}

export const useFilterStore = create<FilterState & FilterAction>((set) => ({
    searchQuery: '',
    category: null,
    setSearchQuery: (query) => set({ searchQuery: query }),
    setCategory(category) {set({category})},
}))