import { useEffect, useState } from "react";
import ratatouilleLogo from "./assets/ratatouille-logo.png"

// Replace these URLs with your own API endpoints
const backend = 'https://ratatouille-backend-production.up.railway.app/'

const API = {
  recipes: `${backend}recipes`,
  recipeById: (id) => `${backend}recipes/${id}`,

  users: `${backend}users`,

  categories: `${backend}categories`,
};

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

function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers(){
      try {
        const response = await fetch(API.users);

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(data);

      } catch (err) {
        console.error(err);
        setError("Unable to load users")
      }
    }

    fetchUsers();
  }, []);

  return (
    <section>
      <h2>Users</h2>

      {error && <p>{error}</p>}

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
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(API.users, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
        }),
      });
      
      if (!response.ok){
        throw new Error("Failed to add user")
      }

      setUsername("");
      setEmail("");
  
      alert("User added!");
      window.location.reload();
    } catch(err) {
      console.error(err);
      setError("Unable to add user")
    }
  }

  return (
    <section>
      <h2>Add User</h2>

      {error && <p>{error}</p>}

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

function App() {
  return (
    <main>
      <header>
        <img src={ratatouilleLogo} alt="Ratatouille Logo" className="logo"/>
        <div>
          <h1>Ratatouille</h1>
          <p>A birth-child of Gusteau's</p>
        </div>
      </header>

      <div className="layout">
        <div className="left-column">
          <FeaturedRecipe />
          <Recipes />
          <AddRecipe />
        </div>

        <aside className="sidebar">
          <Users />
          <AddUser />
          <Categories />
        </aside>
      </div>


    </main>
  );
}

export default App;
