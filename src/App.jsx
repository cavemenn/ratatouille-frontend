import { useEffect, useState } from "react";

// Replace these URLs with your own API endpoints
const backend = 'https://ratatouille-backend-production.up.railway.app/'

const API = {
  recipes: `${backend}recipes`,
  recipeById: `${backend}recipes/1`,
  createRecipe: `${backend}recipes`,

  users: `${backend}users`,
  createUser: `${backend}users`,

  categories: `${backend}categories`,
};

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState("All");
  const [featured, setFeatured] = useState(null);

  useEffect(() => {
    fetch(API.recipes)
      .then((response) => response.json())
      .then((data) => {
        setRecipes(data);
        const randomIndex = Math.floor(Math.random() * data.length);
        setFeatured(data[randomIndex]);
      });
  }, []);

  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));
  })

  const filteredRecipes = selected === "All" ? recipes : recipes.filter((recipe) => recipe.category_name === selected);

  return (
    <section>

      {featured && (
        <div>
          <h2>Featured Recipe</h2>
          <h3>{featured.name}</h3>
          <p>Ingredients: {featured.ingredients}</p>
          <p>Instructions: {featured.instructions}</p>
          <small>
            Author: {featured.chef_name} | Category: {featured.category_name}
          </small>
        </div>
      )}

      <h2>Recipes</h2>

      <button onClick={() => setSelected("All")}>All</button>
      {categories.map((c) => (
        <button key={c.id} onClick={() => setSelected(c.category)}>
          {c.category}
        </button>
      ))}

      {filteredRecipes.map((recipe) => (
        <article key={recipe.id}>
          <h3>{recipe.name}</h3>
          <p>Ingredients: {recipe.ingredients}</p>
          <p>Instructions: {recipe.instructions}</p>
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
  const [chefId, setChefId] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [category, setCategory] = useState("");
  const [chefs, setChefs] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(API.users)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setChefs(data);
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

    await fetch(API.createRecipe, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        author: chefId,
        ingredients,
        instructions,
        category,
      }),
    });

    setName("");
    setChefId("")
    setIngredients("");
    setInstructions("");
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
        />

        <textarea
          placeholder="Ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
        />

        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
        />

        <select
          value={chefId}
          onChange={(event) => setChefId(event.target.value)}
        >
          <option value="">Choose a chef</option>
          {chefs.map((chef) => (
            <option key={chef.id} value={chef.id}>
              {chef.username}
            </option>
          ))}
        </select>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">Choose a category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.category}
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

    await fetch(API.createUser, {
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
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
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
      <p>A simple recipe collection.</p>

      <Recipes />
      <AddRecipe />

      <Users />
      <AddUser />

      <Categories />
    </main>
  );
}

export default App;