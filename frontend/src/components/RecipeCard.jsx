export default function RecipeCard({
  recipe,
  servings,
  cuisine,
  onRegenerate,
  onEdit,
}) {
  if (!recipe) return null;

  return (
    <div className="w-full max-w-5xl animate-slideUp">
      <div className="bg-gradient-to-br from-white to-green-50/30 rounded-3xl shadow-2xl border border-white/50 backdrop-blur-sm overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-8 text-white">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
            {recipe.title || "Your Recipe"}
          </h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm md:text-base">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-xl">⏱</span>
              <span className="font-semibold">{recipe.cooking_time || "-"}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-xl">🍽</span>
              <span className="font-semibold">{servings} servings</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <span className="text-xl">🌍</span>
              <span className="font-semibold capitalize">{cuisine}</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 md:p-10 space-y-8">
          {/* Ingredients */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
            <h3 className="font-black text-2xl mb-4 text-green-900 flex items-center gap-3">
              <span className="text-3xl">🧾</span>
              <span>Ingredients</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recipe.ingredients?.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg shadow-sm">
                  <span className="text-green-600 font-bold text-sm mt-0.5">✓</span>
                  <span className="text-gray-800 flex-1">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div>
            <h3 className="font-black text-2xl mb-5 text-green-900 flex items-center gap-3">
              <span className="text-3xl">👩‍🍳</span>
              <span>Cooking Steps</span>
            </h3>
            <div className="space-y-4">
              {recipe.steps?.map((step, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-full flex items-center justify-center font-bold shadow-md group-hover:scale-110 transition-transform duration-200">
                    {idx + 1}
                  </div>
                  <div className="flex-1 bg-white p-4 rounded-xl shadow-sm border border-gray-100 group-hover:shadow-md group-hover:border-green-200 transition-all duration-200">
                    <p className="text-gray-800 leading-relaxed">{step}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          {recipe.tips && (
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 p-6 rounded-xl shadow-sm">
              <div className="flex items-start gap-3">
                <span className="text-3xl">💡</span>
                <div>
                  <p className="font-bold text-amber-900 text-lg mb-2">Chef's Tip</p>
                  <p className="text-gray-700 leading-relaxed">{recipe.tips}</p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={onRegenerate}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span className="text-xl">🔄</span>
              <span>Regenerate Recipe</span>
            </button>

            <button
              onClick={onEdit}
              className="flex-1 border-2 border-gray-300 hover:border-green-600 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition-all duration-200 text-gray-700 hover:text-green-800 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <span className="text-xl">✏️</span>
              <span>Edit Ingredients</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
