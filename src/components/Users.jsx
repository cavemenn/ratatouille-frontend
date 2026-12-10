import { useEffect, useState } from "react";
import { API } from "../api"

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

export default Users;