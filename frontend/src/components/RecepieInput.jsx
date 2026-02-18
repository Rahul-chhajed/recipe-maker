import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ImageUpload from "./ImageUpload";
import IngredientList from "./IngredientList";
import { postJSON, isAuthenticated } from "../utils/api";

export default function RecipeInput() {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [mealType, setMealType] = useState("breakfast");
  const [cuisine, setCuisine] = useState("any");
  const [servings, setServings] = useState(1);
  const [loading, setLoading] = useState(false);
  const [inputMode, setInputMode] = useState("image"); // "image" or "manual"

  const submitHandler = async () => {
    if (!ingredients.length) {
      alert("Add at least one ingredient!");
      return;
    }

    // Check if user is authenticated before making request
    if (!isAuthenticated()) {
      navigate("/login", { 
        state: { message: "Please login to generate recipes." } 
      });
      return;
    }

    setLoading(true);

    try {
      const data = await postJSON("/generate-recipe", {
        ingredients,
        mealType,
        cuisine,
        servings,
      }, navigate);

      const generatedRecipe = data.recipe;
      
      // Navigate to recipe display page with state
      navigate("/generated-recipe", {
        state: {
          recipe: generatedRecipe,
          servings,
          cuisine,
          ingredients,
          mealType
        }
      });
    } catch (err) {
      console.error(err);
      if (err.message !== "Authentication required") {
        alert("Failed to generate recipe");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 p-4 md:p-6 lg:p-8 flex flex-col items-center">

      {/* Header */}
      <div className="w-full max-w-5xl mb-8 mt-4">
        <h1 className="flex items-center justify-center gap-3
                   text-5xl md:text-6xl font-black
                   mb-3 tracking-tight text-center">
          <span className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
            🍳
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600">
            Smart Recipe Maker
          </span>
        </h1>

        <p className="text-center text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
          Upload photos of your ingredients and let AI create delicious recipes for you
        </p>
      </div>


      {/* Main Card */}
      <div className="w-full max-w-5xl bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-6 md:p-10 flex flex-col gap-8 transition-all duration-300 hover:shadow-3xl">

        {/* Input Mode Toggle */}
        <div className="flex gap-3 p-2 bg-gray-100 rounded-2xl">
          <button
            onClick={() => setInputMode("image")}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm md:text-base transition-all duration-200 ${
              inputMode === "image"
                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
                : "bg-transparent text-gray-600 hover:bg-gray-200"
            }`}
          >
            📷 Upload Images
          </button>
          <button
            onClick={() => setInputMode("manual")}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm md:text-base transition-all duration-200 ${
              inputMode === "manual"
                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md"
                : "bg-transparent text-gray-600 hover:bg-gray-200"
            }`}
          >
            ✍️ Manual Entry
          </button>
        </div>

        {/* Image Upload - only show in image mode */}
        {inputMode === "image" && (
          <ImageUpload
            images={images}
            previews={previews}
            setImages={setImages}
            setPreviews={setPreviews}
            setIngredients={setIngredients}
          />
        )}

        {/* Show form after images OR in manual mode */}
        {(images.length > 0 || inputMode === "manual") && (
          <div className="flex flex-col gap-6 animate-fadeIn">
            {/* Meal Type & Cuisine */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="group">
                <label className="block font-bold mb-2 text-green-800 text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="text-lg">🍽️</span> Meal Type
                </label>
                <select
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 bg-white cursor-pointer hover:border-green-300 font-medium"
                >
                  <option value="breakfast">🌅 Breakfast</option>
                  <option value="lunch">☀️ Lunch</option>
                  <option value="dinner">🌙 Dinner</option>
                  <option value="snacks">🍿 Snacks</option>
                </select>
              </div>

              <div className="group">
                <label className="block font-bold mb-2 text-green-800 text-sm uppercase tracking-wide flex items-center gap-2">
                  <span className="text-lg">🌍</span> Cuisine
                </label>
                <select
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 bg-white cursor-pointer hover:border-green-300 font-medium"
                >
                  <option value="any">🌎 Any</option>
                  <option value="indian">🇮🇳 Indian</option>
                  <option value="italian">🇮🇹 Italian</option>
                  <option value="chinese">🇨🇳 Chinese</option>
                  <option value="mexican">🇲🇽 Mexican</option>
                </select>
              </div>
            </div>

            {/* Servings */}
            <div className="group">
              <label className="block font-bold mb-2 text-green-800 text-sm uppercase tracking-wide flex items-center gap-2">
                <span className="text-lg">👥</span> Servings
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={servings}
                  onChange={(e) => setServings(Number(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <div className="w-16 text-center">
                  <span className="inline-block bg-green-100 text-green-800 font-bold px-4 py-2 rounded-lg text-lg">
                    {servings}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 p-6 space-y-4 shadow-inner">
              <h3 className="text-xl font-bold text-green-900 flex items-center gap-2">
                <span className="text-2xl">🥗</span>
                <span>Detected Ingredients</span>
              </h3>

              <IngredientList
                ingredients={ingredients}
                setIngredients={setIngredients}
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={submitHandler}
              disabled={loading}
              className="group relative w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-4 rounded-2xl font-bold text-xl shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
            >
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
              <span className="relative flex items-center justify-center gap-3">
                {loading ? (
                  <>
                    <span className="animate-spin text-2xl">🍲</span>
                    <span>Cooking Your Recipe...</span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-200">🍽️</span>
                    <span>Generate Recipe</span>
                  </>
                )}
              </span>
            </button>
          </div>
        )}
      </div>

    </div>
  );
}