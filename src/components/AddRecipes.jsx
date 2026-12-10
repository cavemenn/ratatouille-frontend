import { useEffect, useState } from "react";
import { API } from "../api"

function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);

  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try{
        const response = await fetch(API.users);

        if (!response.ok){
          throw new Error("Failed to fetch users")
        }

        const data = await response.json();

        setUsers(data);

      } catch (err) {
        console.error(err)
        setError("Unable to load chefs")
      }
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    async function fetchCategories(){
      try{
        const response = await fetch(API.categories);

        if (!response.ok){
          throw new Error("Failed to fetch categories");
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

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(API.recipes, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          ingredients,
          instructions,
          author: Number(author),
          category: Number(category),
        }),
      });
  
      if (!response.ok) {
        throw new Error("Failed to add recipe")
      }
  
      setName("");
      setIngredients("");
      setInstructions("");
      setAuthor("");
      setCategory("");
  
      alert("Recipe added!");
      window.location.reload();
    } catch(err) {
      console.error(err);
      setError("Unable to add recipe!")
    }

  }

  return (
    <section>
      <h2>Add Recipe</h2>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Recipe name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <textarea
          placeholder="Ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
          required
        />

        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
        />

        <select
          value={author}
          onChange={(e)=> setAuthor(e.target.value)}
          required
        >
          <option value="">Select a chef</option>

          {users.map((user)=>(
            <option key={user.id} value={user.id}>
              {user.username}
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={(e)=> setCategory(e.target.value)}
          required
        >
          <option value="">Select a category</option>

          {categories.map((item)=> (
            <option key={item.id} value={item.id}>
              {item.category}
            </option>
          ))}
        </select>


        <button type="submit">Add Recipe</button>
      </form>
    </section>
  );
}

export default AddRecipe;