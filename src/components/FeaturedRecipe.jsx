import { useEffect, useState } from "react";
import { API } from "../api"

function FeaturedRecipe() {
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const response = await fetch(API.recipes);

        if (!response.ok){
          throw new Error("Failed to fetch recipes")
        }

        const data = await response.json();
        if (data.length === 0){
          setError("No recipes yet")
          return
        }

        const randomIndex = Math.floor(Math.random()*data.length);
        setRecipe(data[randomIndex]);
      } catch (err) {
        console.error(err)
        setError("Unable to load featured recipe")
      }
    }
    fetchFeatured();
  },[]);
  
  if (error) return <p>{error}</p>
  if (!recipe) return <p>Loading...</p>

  return (
    <section>
      <h2>Featured Recipe</h2>
      <h3>{recipe.name}</h3>
      <p>{recipe.ingredients}</p>
      <p>{recipe.instructions}</p>
      <small>
        Author: {recipe.chef_name} | Category: {recipe.category_name}
      </small>
    </section>
  )
}

export default FeaturedRecipe;