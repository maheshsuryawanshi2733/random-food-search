const categories = [
  "pizza",
  "salad",
  "dessert",
  "soup",
  "steak",
  "pasta",
  "seafood",
  "breakfast"
];

const recipeNames = [
  "Chicken palte",
  "Chicken Alfredo",
  "Chicken grill",
  "Grilled Steak",
  "Grilled Steak",
  "Spaghetti Bolognese",
  "Garlic Shrimp",
  "Pancake Stack",
  "sause mashroom",
  "veg beas",
  "bread sandwich",
  "bangan bharta",
  "fish fry",
  "Fettuccine Alfredo",
  "Salmon Fillet",
  "French Toast",
  "Pepperoni rice",
  "Cobb Salad",
  "chicken Biryani",
  "Minestrone",
  "Egg Tenderloin",
  "Pesto burger",
  "Lobster Roll",
  "shrimp noodles",
  "Hawaiian biscuit",
  "Quinoa Cake",
  "Egg Rice",
  "Clam Chowder",
  "Steak Frites",
  "Carbonara"
];

function randomRating(min = 3.5, max = 5) {
  return (Math.random() * (max - min) + min).toFixed(1);
}

const recipes = Array.from({ length: 30 }, (_, idx) => {
  const id = idx + 1;
  return {
    id,
    name: recipeNames[idx] || `Recipe ${id}`,
    image: `/Images/recipe ${id}.jpg`,
    rating: randomRating(),
    category: categories[idx % categories.length],
    description: `A tasty ${recipeNames[idx] || `Recipe ${id}`} — quick and easy to make.`
  };
});

export default recipes;