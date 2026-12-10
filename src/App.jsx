import ratatouilleLogo from "./assets/ratatouille-logo.png"

import FeaturedRecipe from "./components/FeaturedRecipe";
import Recipes from "./components/Recipes";
import AddRecipe from "./components/AddRecipes";
import Users from "./components/Users";
import AddUser from "./components/AddUser";
import Categories from "./components/Categories";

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
