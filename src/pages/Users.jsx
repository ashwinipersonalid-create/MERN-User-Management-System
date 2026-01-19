import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const result = await axios.get("http://localhost:5000/users");
      setUsers(result.data);
    } catch (error) {
      console.error("Load failed:", error);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this user?");
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      setUsers(users.filter(u => u._id !== id)); // instant UI update
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Delete failed");
    }
  };

  if (loading) {
    return <div className="p-10">Loading users...</div>;
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">User Management System</h1>

      <Link
        to="/add"
        className="px-4 py-2 rounded bg-blue-600 text-white"
      >
        Add User
      </Link>

      <div className="mt-6 space-y-3">
        {users.length === 0 && (
          <p className="text-gray-500">No users found.</p>
        )}

        {users.map((u) => (
          <div
            key={u._id}
            className="border p-3 flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">{u.name}</div>
              <div className="text-sm text-gray-600">{u.email}</div>
            </div>

            <div className="space-x-4">
              <Link
                to={`/edit/${u._id}`}
                className="text-green-600 font-medium"
              >
                Edit
              </Link>

              <button
                onClick={() => deleteUser(u._id)}
                className="text-red-600 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
