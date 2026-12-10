import { useEffect, useState } from "react";
import { API } from "../api"

function Categories() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch(API.categories);
        if (!response.ok) {
          throw new Error("Failed to fetch categories")
        }
        const data = await response.json();
        setCategories(data);
      } catch(err){
        console.error(err);
        setError("Unable to load categories")
      }
    }
    fetchCategories();
  }, []);

  return (
    <section>
      <h2>Categories</h2>

      {error && <p>{error}</p>}

      {categories.map((category) => (
        <p key={category.id}>{category.category}</p>
      ))}
    </section>
  );
}

export default Categories;