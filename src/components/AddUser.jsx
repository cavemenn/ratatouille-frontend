import { useState } from "react";
import { API } from "../api"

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

export default AddUser;