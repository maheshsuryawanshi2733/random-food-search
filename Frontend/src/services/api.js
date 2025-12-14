

const API_BASE = import.meta.env.VITE_RECIPE_API_BASE || "http://localhost:3000/api/recipes"; 
const USE_PROXY = import.meta.env.VITE_USE_PROXY === "true";
const PROXY_URL = import.meta.env.VITE_PROXY_URL || "http://localhost:3000/api";


const API_URL = "http://localhost:3000/api/recipes";

export async function fetchRecipes(query, page = 1) {
  const res = await fetch(`${API_URL}?q=${query}&page=${page}&pageSize=10`);
  return res.json();
}
