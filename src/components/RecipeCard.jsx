import React from "react";

export default function RecipeCard({ recipe, matched = 0, onClick }) {
  const total = recipe.ingredients.length;
  const pct = total ? Math.round((matched / total) * 100) : 0;

  return (
    <div
      onClick={() => onClick?.(recipe)}
      className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition cursor-pointer"
    >
      {/* ...existing content... */}
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 rounded-xl flex items-center justify-center bg-gradient-to-br from-yellow-200 to-red-200 text-white font-semibold text-lg">
          {recipe.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold">{recipe.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{recipe.description}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{matched} matched</span>
          <span>{pct}%</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div
            style={{ width: `${pct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-green-400 to-blue-500 transition-all"
          />
        </div>
      </div>
    </div>
  );
}

