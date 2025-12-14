import React, { useState } from "react";
import { fetchRecipes } from "../services/api";
import defaultRecipes from "../data/Recipe";

const PAGE_SIZE = 10;

export default function HomePage() {
  const [page, setPage] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [recipes, setRecipes] = useState(defaultRecipes);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const totalPages = Math.max(1, Math.ceil(recipes.length / PAGE_SIZE));

  const start = page * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const recipesToShow = recipes.slice(start, end);

  const handleSearch = async (text) => {
    setSearchText(text);
    setPage(0);
    if (!text || text.trim().length === 0) {
      setRecipes(defaultRecipes);
      return;
    }
    setLoading(true);
    try {
      const data = await fetchRecipes(text, 1);
      setRecipes(data?.results ?? []);
    } catch (err) {
      console.error("Search error", err);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const goPrev = async () => {
    const newPage = Math.max(page - 1, 0);
    setPage(newPage);
    if (searchText) {
      setLoading(true);
      try {
        const data = await fetchRecipes(searchText, newPage + 1);
        setRecipes(data?.results ?? []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const goNext = async () => {
    const newPage = Math.min(page + 1, totalPages - 1);
    setPage(newPage);
    if (searchText) {
      setLoading(true);
      try {
        const data = await fetchRecipes(searchText, newPage + 1);
        setRecipes(data?.results ?? []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const openRecipe = (recipe) => setSelectedRecipe(recipe);
  const closeRecipe = () => setSelectedRecipe(null);

  return (
    <div className="px-4">
      {/* Recipe details modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={closeRecipe}
            aria-hidden="true"
          />
          <div
            className="relative bg-white rounded-lg p-6 w-full max-w-2xl mx-4 overflow-auto shadow-lg z-10"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold">
                {selectedRecipe.title ?? selectedRecipe.name}
              </h3>
              <button
                onClick={closeRecipe}
                aria-label="Close recipe"
                className="ml-4 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
              >
                Close
              </button>
            </div>
            <div className="mt-4">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title ?? selectedRecipe.name}
                className="w-full rounded-md object-cover mb-4 max-h-64 mx-auto"
              />
              <p className="text-sm text-gray-700 mb-4">
                {selectedRecipe.description ?? selectedRecipe.summary ?? ""}
              </p>
              <h4 className="font-semibold mb-2">Making Tips</h4>
              <p className="text-sm text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco
                labori.
              </p>
            </div>
          </div>
        </div>
      )}
      {/* End modal */}
      <h2 className="text-2xl font-bold text-center mt-8">
        Welcome to the Random Recipe Finder!
      </h2>

      <div className="w-full flex flex-col items-center py-6">
        <div className="w-full max-w-lg mt-4">
          <input
            type="text"
            value={searchText}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search recipes..."
            className="border p-2 rounded w-full"
          />
        </div>

        <div
          className="grid auto-rows-fr gap-6 w-full mt-4"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          }}
        >
          {loading ? (
            <div className="col-span-full text-center">Loading...</div>
          ) : recipesToShow.length === 0 ? (
            <div className="col-span-full text-center">No recipes found.</div>
          ) : (
            recipesToShow.map((recipe) => (
              <div
                key={recipe.id}
                className="flex flex-col items-center cursor-pointer"
                onClick={() => openRecipe(recipe)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && openRecipe(recipe)}
              >
                <img
                  src={recipe.image}
                  alt={recipe.title ?? recipe.name}
                  className="w-full aspect-square rounded-xl shadow-md object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/Images/fallback.jpg";
                  }}
                  loading="lazy"
                />
                <div className="mt-3 text-center">
                  <h3 className="text-lg font-semibold">
                    {recipe.title ?? recipe.name}
                  </h3>
                  {recipe.rating || recipe.category ? (
                    <p className="text-sm text-gray-600">
                      {recipe.rating ? `⭐ ${recipe.rating}` : null}{" "}
                      {recipe.category ? `• ${recipe.category}` : null}
                    </p>
                  ) : null}
                  <p className="text-sm text-gray-500 mt-1">
                    {recipe.description ?? recipe.summary ?? ""}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex mt-6 items-center space-x-4">
          <button
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50"
            onClick={goPrev}
            disabled={page === 0}
            aria-label="Previous page"
          >
            ←
          </button>
          <span>
            Page {page + 1} / {totalPages}
          </span>
          <button
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50"
            onClick={goNext}
            disabled={page === totalPages - 1}
            aria-label="Next page"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
