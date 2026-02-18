import { useLocation, useNavigate } from "react-router-dom";
import RecipeCard from "./RecipeCard";
import { postJSON, isAuthenticated } from "../utils/api";

export default function RecipeDisplay() {
  const location = useLocation();
  const navigate = useNavigate();
  const { recipe, servings, cuisine, ingredients, mealType } = location.state || {};

  // If no recipe data, redirect to generate page
  if (!recipe) {
    navigate("/generate");
    return null;
  }

  const handleRegenerate = async () => {
    // Check if user is authenticated
    if (!isAuthenticated()) {
      navigate("/login", { 
        state: { message: "Please login to regenerate recipes." } 
      });
      return;
    }

    try {
      const data = await postJSON("/generate-recipe", {
        ingredients,
        mealType,
        cuisine,
        servings,
      }, navigate);

      const newRecipe = data.recipe;
      
      // Update the current page with new recipe
      navigate("/generated-recipe", {
        state: {
          recipe: newRecipe,
          servings,
          cuisine,
          ingredients,
          mealType
        },
        replace: true
      });
    } catch (err) {
      console.error(err);
      if (err.message !== "Authentication required") {
        alert("Failed to regenerate recipe");
      }
    }
  };

  const handleEdit = () => {
    navigate("/generate");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 p-4 md:p-6 lg:p-8 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-5xl mb-8 mt-4">
        <button
          onClick={() => navigate("/generate")}
          className="mb-6 flex items-center gap-2 text-green-700 hover:text-green-900 font-semibold transition-colors group"
        >
          <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
          <span>Back to Generator</span>
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full shadow-xl mb-4 animate-slideUp">
            <span className="text-3xl">✨</span>
            <h1 className="text-2xl md:text-3xl font-black">Your Recipe is Ready!</h1>
            <span className="text-3xl">✨</span>
          </div>
          <p className="text-gray-600 text-sm md:text-base">
            Enjoy your delicious AI-generated recipe
          </p>
        </div>
      </div>

      {/* Recipe Card */}
      <RecipeCard
        recipe={recipe}
        servings={servings}
        cuisine={cuisine}
        onRegenerate={handleRegenerate}
        onEdit={handleEdit}
      />
    </div>
  );
}
