const backend = 'https://ratatouille-backend-production.up.railway.app/'

export const API = {
  recipes: `${backend}recipes`,
  recipeById: (id) => `${backend}recipes/${id}`,

  users: `${backend}users`,

  categories: `${backend}categories`,
};