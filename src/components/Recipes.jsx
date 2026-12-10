import { useEffect, useState } from "react";
import { API } from "../api"

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRecipes() {
      try {
        const response = await fetch(API.recipes);

        if (!response.ok){
          throw new Error("Failed to fetch recipes")
        }

        const data = await response.json();

        setRecipes(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load recipes");
      }
    }

    fetchRecipes();
  }, []);

  return (
    <section>
      <h2>Recipes</h2>

      {error && <p>{error}</p>}

      {recipes.map((recipe) => (
        <article key={recipe.id}>
          <h3>{recipe.name}</h3>
          <p>{recipe.ingredients}</p>
          <p>{recipe.instructions}</p>
          <small>
            Author: {recipe.chef_name} | Category: {recipe.category_name}
          </small>
        </article>
      ))}
    </section>
  );
}

export default Recipes;