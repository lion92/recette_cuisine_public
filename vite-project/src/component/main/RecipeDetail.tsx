import { useParams, Link } from "react-router-dom";
import { useRecipeStore } from "../../store/TheMealStore/TheMealStore.tsx";
import {useEffect} from "react";
function RecipeDetail() {

    const { id } = useParams();

    const { selectedRecipe, getRecipeById, loading } = useRecipeStore();

    useEffect(() => {
        getRecipeById(id);
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (!selectedRecipe) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <div className="text-center p-10">
                    <p className="text-6xl mb-4">🍽️</p>
                    <h2 className="text-2xl font-bold mb-2">Recette non trouvée</h2>
                    <Link to="/recipe" className="btn btn-primary rounded-xl">
                        ← Retour aux recettes
                    </Link>
                </div>
            </div>
        );
    }

    // récupérer les ingrédients automatiquement
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
        const ingredient = selectedRecipe[`strIngredient${i}`];
        const measure = selectedRecipe[`strMeasure${i}`];

        if (ingredient) {
            ingredients.push(`${measure} ${ingredient}`);
        }
    }

    return (
        <div className="bg-base-200 min-h-screen py-8 px-4 md:px-10">

            <div className="max-w-5xl mx-auto">

                <Link to="/recipe" className="btn btn-ghost btn-sm mb-6">
                    ← Retour aux recettes
                </Link>

                <div className="card lg:card-side bg-base-100 shadow-xl overflow-hidden">

                    <figure className="lg:w-1/2">
                        <img
                            src={selectedRecipe.strMealThumb}
                            alt={selectedRecipe.strMeal}
                            className="w-full h-full object-cover"
                        />
                    </figure>

                    <div className="card-body p-8">

                        <h1 className="text-3xl font-bold mb-6">
                            {selectedRecipe.strMeal}
                        </h1>

                        {/* ingrédients */}
                        <div className="mb-5">
                            <h2 className="font-bold mb-3">🧂 Ingrédients</h2>

                            <ul className="flex flex-col gap-2">
                                {ingredients.map((ingredient, index) => (
                                    <li key={index} className="text-sm">
                                        • {ingredient}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* instructions */}
                        <div>
                            <h2 className="font-bold mb-3">👨‍🍳 Préparation</h2>

                            <p className="text-sm leading-relaxed">
                                {selectedRecipe.strInstructions}
                            </p>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default RecipeDetail;