import { useRecipeStore } from "../../store/TheMealStore/TheMealStore";
import { useEffect } from "react";
import SearchRecipes from "../search/SearchRecipes";
import { Link } from "react-router-dom";

function RecettePage() {

    const { recipes, searchRecipes } = useRecipeStore();

    useEffect(() => {
        searchRecipes("chicken");
    }, []);

    return (
        <div className="min-h-screen bg-base-200 p-10">

            <h1 className="text-3xl font-bold mb-6">
                🍽️ Nos recettes
            </h1>

            <SearchRecipes />

            <div className="grid md:grid-cols-3 gap-6">

                {recipes?.map((recipe) => (
                    <div key={recipe.idMeal} className="card bg-base-100 shadow">

                        <figure>
                            <img
                                src={recipe.strMealThumb}
                                alt={recipe.strMeal}
                            />
                        </figure>

                        <div className="card-body">

                            <h2 className="card-title">
                                {recipe.strMeal}
                            </h2>

                            <div className="card-actions justify-end">
                                <Link to={`/recipe/${recipe.idMeal}`}>
                                    <button className="btn btn-primary btn-sm">
                                        Voir la recette
                                    </button>
                                </Link>
                            </div>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default RecettePage;