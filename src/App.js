import React, { useState, useMemo } from "react";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";
import RecipeModal from "./components/RecipeModal";
import recipes from "./data/recipes";

export default function App() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null); // 🔥 for modal
  const suggestions = ["egg", "tomato", "onion", "garlic", "pasta", "potato"];

  const provided = useMemo(() => {
    return query.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  }, [query]);

  const results = useMemo(() => {
    if (!provided.length) return recipes.map((r) => ({ r, matched: 0 }));
    return recipes
      .map((r) => {
        const matched = r.ingredients.filter((ing) =>
          provided.includes(ing.toLowerCase())
        ).length;
        return { r, matched };
      })
      .filter(({ matched }) => matched > 0)
      .sort((a, b) => b.matched - a.matched);
  }, [provided]);

  const onSearch = () => {
    setQuery((q) => q.trim().replace(/\s*,\s*/g, ", "));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <header className="py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl text-blue-900 font-extrabold tracking-tight">🍳 Recipe Finder</h1>
          <p className="mt-2 text-gray-600">
            Enter the ingredients you have and we’ll suggest tasty recipes.
          </p>
          <div className="mt-6">
            <SearchBar
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onSearch={onSearch}
              suggestions={suggestions}
            />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-16">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {provided.length === 0 ? (
            recipes.slice(0, 6).map((r) => (
              <RecipeCard key={r.id} recipe={r} matched={0} onClick={setSelected} />
            ))
          ) : results.length === 0 ? (
            <div className="col-span-full text-center p-16 bg-white rounded-2xl shadow">
              <h3 className="text-xl font-semibold">No recipes found</h3>
              <p className="mt-2 text-gray-600">Try adding different ingredients.</p>
            </div>
          ) : (
            results.map(({ r, matched }) => (
              <RecipeCard key={r.id} recipe={r} matched={matched} onClick={setSelected} />
            ))
          )}
        </section>
      </main>

      {/* Modal */}
      <RecipeModal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        recipe={selected}
      />
    </div>
  );
}
