import { useEffect, useState } from "react";

// Replace these URLs with your own API endpoints
const backend = 'https://ratatouille-backend-production.up.railway.app/'

const API = {
  recipes: `${backend}recipes`,
  recipeById: `${backend}recipes/1`,

  users: `${backend}users`,

  categories: `${backend}categories`,
};

function Recipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch(API.recipes)
      .then((response) => response.json())
      .then((data) => setRecipes(data));
  }, []);

  return (
    <section>
      <h2>Recipes</h2>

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

function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(API.users)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setUsers(data);
      })
  }, []);

  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setCategories(data);
      })
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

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
      alert("Failed to add recipe!");
      return;
    }

    setName("");
    setIngredients("");
    setInstructions("");
    setAuthor("");
    setCategory("");

    alert("Recipe added!");
  }

  return (
    <section>
      <h2>Add Recipe</h2>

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

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(API.users)
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <section>
      <h2>Users</h2>

      {users.map((user) => (
        <p key={user.id}>
          {user.username} - {user.email}
        </p>
      ))}
    </section>
  );
}

function AddUser() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    await fetch(API.users, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
      }),
    });

    setUsername("");
    setEmail("");

    alert("User added!");
  }

  return (
    <section>
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <button type="submit">Add User</button>
      </form>
    </section>
  );
}

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <section>
      <h2>Categories</h2>

      {categories.map((category) => (
        <p key={category.id}>{category.category}</p>
      ))}
    </section>
  );
}

function App() {
  return (
    <main>
      <h1>Ratatouille</h1>
      <p>A birth-child of Gusteau's</p>

      <Recipes />
      <AddRecipe />

      <Users />
      <AddUser />

      <Categories />
    </main>
  );
}

export default App;
