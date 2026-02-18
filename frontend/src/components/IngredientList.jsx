export default function IngredientList({ ingredients, setIngredients }) {
  const updateIngredient = (index, value) => {
    const updated = [...ingredients];
    updated[index] = value;
    setIngredients(updated);
  };

  const removeIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const addIngredient = () => {
    setIngredients([...ingredients, ""]);
  };

  return (
    <div>
      {ingredients.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-4xl mb-2">🍅</p>
          <p>No ingredients detected. Add them manually!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {ingredients.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 group animate-fadeIn">
              <span className="text-green-600 font-bold text-sm flex-shrink-0 w-6">
                {idx + 1}.
              </span>
              <input
                value={item}
                onChange={(e) => updateIngredient(idx, e.target.value)}
                placeholder="Enter ingredient..."
                className="flex-1 border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 bg-white font-medium"
              />
              <button
                onClick={() => removeIngredient(idx)}
                className="flex-shrink-0 w-10 h-10 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white rounded-lg font-bold transition-all duration-200 flex items-center justify-center group-hover:scale-110 shadow-sm hover:shadow-md"
                title="Remove ingredient"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={addIngredient}
        className="mt-4 w-full bg-green-100 hover:bg-green-200 text-green-800 py-3 px-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 border-2 border-green-200 hover:border-green-300 shadow-sm hover:shadow-md"
      >
        <span className="text-xl">+</span>
        <span>Add Another Ingredient</span>
      </button>
    </div>
  );
}