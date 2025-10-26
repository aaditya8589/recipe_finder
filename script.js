const searchBtn = document.getElementById("searchBtn");
const randomBtn = document.getElementById("randomBtn");
const searchInput = document.getElementById("searchInput");
const recipesContainer = document.getElementById("recipes");
const themeToggle = document.getElementById("themeToggle");
const vegToggle = document.getElementById("vegToggle");

const nonVegKeywords = ["chicken", "mutton", "fish", "egg", "prawn", "beef", "crab"];
let allIndianMeals = [];

// 🌶️ Local extra recipes to add more variety
const extraRecipes = [
  { strMeal: "Rajma Chawal", strMealThumb: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/rajma-chawal.jpg", idMeal: "local1" },
  { strMeal: "Paneer Butter Masala", strMealThumb: "https://www.cookwithmanali.com/wp-content/uploads/2020/04/Paneer-Butter-Masala-Restaurant-Style.jpg", idMeal: "local2" },
  { strMeal: "Chole Bhature", strMealThumb: "https://www.vegrecipesofindia.com/wp-content/uploads/2021/02/chole-bhature-recipe-1.jpg", idMeal: "local3" },
  { strMeal: "Masala Dosa", strMealThumb: "https://www.vegrecipesofindia.com/wp-content/uploads/2021/06/masala-dosa-recipe.jpg", idMeal: "local4" },
  { strMeal: "Pav Bhaji", strMealThumb: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/pav-bhaji-recipe.jpg", idMeal: "local5" },
];

// Initial Load
fetchIndianRecipes();

// Search
searchBtn.addEventListener("click", () => filterAndDisplay(searchInput.value.trim().toLowerCase()));
searchInput.addEventListener("keypress", e => e.key === "Enter" && searchBtn.click());

// Random Recipe
randomBtn.addEventListener("click", () => {
  const meals = getFilteredMeals();
  const randomMeal = meals[Math.floor(Math.random() * meals.length)];
  showRecipeDetails(randomMeal.idMeal);
});

// Veg Filter
vegToggle.addEventListener("change", () => filterAndDisplay(searchInput.value.trim().toLowerCase()));

// Dark Mode
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Fetch Recipes from API
async function fetchIndianRecipes() {
  recipesContainer.innerHTML = "<p>Loading Indian recipes...</p>";
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian");
  const data = await res.json();
  allIndianMeals = [...(data.meals || []), ...extraRecipes];
  filterAndDisplay();
}

// Filter and Display
function filterAndDisplay(query = "") {
  let meals = getFilteredMeals();

  if (query) {
    meals = meals.filter(m => m.strMeal.toLowerCase().includes(query));
  }

  if (meals.length === 0) {
    recipesContainer.innerHTML = `<p>No results for "<b>${query}</b>"</p>`;
  } else {
    displayRecipes(meals);
  }
}

// Apply Veg/Non-Veg Filter
function getFilteredMeals() {
  if (!vegToggle.checked) return allIndianMeals;
  return allIndianMeals.filter(m => !nonVegKeywords.some(k => m.strMeal.toLowerCase().includes(k)));
}

// Display Cards
function displayRecipes(meals) {
  recipesContainer.innerHTML = "";
  meals.forEach(meal => {
    const div = document.createElement("div");
    div.classList.add("recipe");
    div.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
      <button class="view-btn" data-id="${meal.idMeal}">View Recipe</button>
    `;
    recipesContainer.appendChild(div);
  });

  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => showRecipeDetails(btn.getAttribute("data-id")));
  });
}

// Show Modal Details
async function showRecipeDetails(id) {
  const modal = document.getElementById("recipeModal");
  const modalBody = document.getElementById("modalBody");
  modal.style.display = "flex";

  // Local recipes (no API data)
  const local = extraRecipes.find(r => r.idMeal === id);
  if (local) {
    modalBody.innerHTML = `
      <h2>${local.strMeal}</h2>
      <img src="${local.strMealThumb}" style="width:100%;border-radius:12px">
      <p>This is a local recipe placeholder for authentic Indian food. Try searching online for its full recipe instructions!</p>
    `;
    return;
  }

  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  const data = await res.json();
  const meal = data.meals[0];

  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`;
    }
  }

  modalBody.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" style="width:100%;border-radius:12px">
    <h3>Ingredients</h3>
    <ul>${ingredients}</ul>
    <h3>Instructions</h3>
    <p>${meal.strInstructions}</p>
    ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank">🎥 Watch on YouTube</a>` : ""}
  `;
}

document.getElementById("closeModal").onclick = () => document.getElementById("recipeModal").style.display = "none";
window.onclick = (e) => { if (e.target === document.getElementById("recipeModal")) document.getElementById("recipeModal").style.display = "none"; };
