import { useRecipeStore } from "../../store/TheMealStore/TheMealStore.tsx";
import {useState} from "react";

function SearchRecipes() {

    const [query, setQuery] = useState("");

    const { searchRecipes } = useRecipeStore();

    const handleSearch = (e) => {
        e.preventDefault();
        searchRecipes(query);
    };

    return (
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">

            <input
                type="text"
                placeholder="Rechercher une recette..."
                className="input input-bordered w-full"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <button className="btn btn-primary">
                Rechercher
            </button>

        </form>
    );
}

export default SearchRecipes;