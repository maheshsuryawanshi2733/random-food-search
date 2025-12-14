import React, { useMemo, useState } from "react";
import recipes from "../data/Recipe";

const Category = () => {
  const categories = useMemo(() => {
    const set = new Set(recipes.map((r) => r.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, []);

  const [selected, setSelected] = useState("All");

  const filtered = selected === "All" ? recipes : recipes.filter((r) => r.category === selected);

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-bold text-center mb-6">Browse All Recipes</h2>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Categories */}
        <aside className="md:w-56">
          <ul className="flex md:flex-col gap-3 overflow-auto">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => setSelected(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    selected === cat
                      ? "bg-amber-700 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-amber-100"
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-600">Showing {filtered.length} recipe(s)</p>
        </aside>

        {/* Recipe Grid */}
        <main className="flex-1">
          <div
            className="grid gap-6 w-full"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
          >
            {filtered.map((recipe) => (
              <div key={recipe.id} className="flex flex-col items-center bg-white p-4 rounded-xl shadow">
                <img
                  id={`recipe-img-${recipe.id}`}
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full aspect-square rounded-lg object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/Images/fallback.jpg";
                  }}
                  loading="lazy"
                />
                <div className="mt-3 text-center">
                  <h3 className="text-lg font-semibold">{recipe.name}</h3>
                  <p className="text-sm text-gray-600">⭐ {recipe.rating} • {recipe.category}</p>
                  <p className="text-sm text-gray-500 mt-1">{recipe.description}</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Category;