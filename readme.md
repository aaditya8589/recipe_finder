# 🍛 Indian Recipe Finder

Discover delicious **Indian recipes** from both **online sources (TheMealDB API)** and **locally curated favorites** — all in one elegant and responsive web app.  

Built using **HTML, CSS, and JavaScript**, this app helps users explore authentic Indian dishes, switch between light and dark mode, filter by vegetarian options, and view detailed recipe instructions.

---

## ✨ Features

### 🇮🇳 Indian Recipes Only
Fetches recipes filtered for **Indian cuisine** from [TheMealDB API](https://www.themealdb.com), combined with **extra Indian dishes** manually added for variety — like *Paneer Butter Masala*, *Chole Bhature*, and *Masala Dosa*.

### 🔍 Smart Search
Search recipes instantly by keyword (e.g. “paneer”, “dal”, “chicken”).

### 🥦 Veg / Non-Veg Filter
Toggle between **All Recipes** or **Vegetarian Only**.  
Non-vegetarian dishes (containing chicken, mutton, fish, etc.) are automatically filtered out.

### 🎲 Random Recipe
Feeling adventurous? Get a **random Indian recipe** suggestion with a single click.

### 🌙 Dark / Light Mode
Switch between light and dark themes.  
Your preference is **saved automatically** for the next visit.

### 🍽️ Recipe Details Modal
Click **“View Recipe”** on any card to open a modal showing:
- Full dish image  
- Ingredients list  
- Step-by-step cooking instructions  
- YouTube video tutorial (if available)

### 💄 Beautiful UI
- Gradient header and color-coded accents  
- Responsive grid layout  
- Hover animations and soft shadows  
- Smooth transitions between light/dark themes  
- Fully mobile-friendly design  

---

## 🧰 Technologies Used

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure of the app |
| **CSS3 (Grid & Flexbox)** | Layout and responsive styling |
| **JavaScript (ES6)** | Logic, API integration, DOM manipulation |
| **TheMealDB API** | Fetch real recipe data |
| **Custom Local JSON Array** | Adds extra Indian dishes manually |

---

## 🧩 Project Structure

```bash
recipe-finder/
│
├── index.html      # Main page
├── style.css       # All styling and themes
└── script.js       # Logic, API calls, and features

```
 ## ⚙️ How It Works

On load, the app fetches Indian recipes from TheMealDB API.
It then merges them with locally added Indian favorites.
Users can:
🔍 Search by dish name
🥦 Filter vegetarian recipes
🎲 Get a random recipe
Clicking a recipe opens a modal with details.
Dark Mode 🌙 and Light Mode ☀️ are available anytime.
```
## 🔧 Installation & Setup

<details> <summary>💻 Click to view setup instructions</summary>

Clone this repository:
```bash
git clone https://github.com/yourusername/indian-recipe-finder.git
cd indian-recipe-finder
```
Open the project:
Simply open index.html in your browser.
Or use VS Code Live Server for live reloading.

Search & Explore:
Type a dish name (like “paneer”) and click Search.
Try toggling Veg-Only mode or switch to Dark Mode.
</details>

```
## 🔗 API Information

Base API: TheMealDB

Endpoints used:
```bash
https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian
https://www.themealdb.com/api/json/v1/1/search.php?s={query}
```
## 🧠 Example Searches
| Query	   | Example Results |
|-------------|----------|
| **Paneer** | Paneer Butter Masala, Palak Paneer |
| **Dal**   | Dal Fry, Tadka Dal |
| **Chicken**  | Chicken Handi, Butter Chicken |
| **Chole**   | Chole Bhature |

## 🧑‍🍳 Screenshots

🌞 Light Mode	
![Uploading Screenshot 2025-10-26 at 7.20.32 PM.png…]()


🌙 Dark Mode
<img width="1466" height="831" alt="Screenshot 2025-10-26 at 7 20 50 PM" src="https://github.com/user-attachments/assets/9e84970d-83c1-4c59-929d-1dac5f91be77" />

	
## 🪔 Future Enhancements

⭐ Favorites / Bookmarks (save recipes to localStorage)

⏲️ Cooking Time & Difficulty indicators

🔈 Voice Search for hands-free browsing

📱 PWA (Progressive Web App) for offline access

## 💡 Credits

Developer: Aaditya Agarwal

API Source: TheMealDB

Cuisine Inspiration: Traditional Indian Recipes
## 🏁 License

This project is licensed under the MIT License — you’re free to use, modify, and distribute it with credit.

🧡 “Good food brings good mood.”
— Indian Recipe Finder
