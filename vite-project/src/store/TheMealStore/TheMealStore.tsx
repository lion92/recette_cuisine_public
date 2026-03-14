// store/recipeStore.js
import { create } from "zustand";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

export const useRecipeStore = create((set) => ({
    recipes: [],
    selectedRecipe: null,
    loading: false,

    searchRecipes: async (query = "poulet") => {
        const res = await fetch(`${API_URL}/search.php?s=${query}&lang=fr`);
        const data = await res.json();

        set({
            recipes: data.meals || [],
        });
    },

    getRecipeById: async (id) => {
        set({ loading: true });

        const res = await fetch(`${API_URL}/lookup.php?i=${id}&lang=fr`);
        const data = await res.json();

        set({
            selectedRecipe: data.meals ? data.meals[0] : null,
            loading: false,
        });
    },
}));