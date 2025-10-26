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
