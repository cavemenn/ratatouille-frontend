# Ratatouille 🐀

A birth-child of Gusteau's. Ratatouille is a recipe website built with React. You can browse recipes, add your own, and manage chefs and categories.

![Website SS](<Screenshot From 2026-12-10 16-30-06.png>)

![Website SS](<Screenshot From 2026-12-10 16-30-15.png>)

## API Endpoints

Can refer to backend API documentation here: https://ratatouille-backend-production.up.railway.app/

## Features

- **Featured Recipe**: shows a random recipe every time the page loads
- **Recipes**: view all recipes with their ingredients, instructions, author and category
- **Add Recipe**: submit a new recipe by choosing a chef and a category
- **Users**: view all chefs
- **Add User**: add a new chef with a username and email
- **Categories**: view all recipe categories
- Loading and error messages when the backend can't be reached

## Tech Stack

- React
- Vite
- JavaScript (ES6+)
- Fetch API for talking to the backend
- Backend hosted on Railway

## Getting Started

### 1. Clone the project

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm run dev
```

Then open the link shown in your terminal (usually `http://localhost:5173`).
