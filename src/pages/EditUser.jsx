import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    age: ""
  });

  // Load existing user
  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/users/${id}`);
        setUser(res.data);
      } catch (error) {
        console.error("Load failed:", error);
        alert("Failed to load user");
      }
    };

    loadUser();
  }, [id]); 

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const update = async (e) => {
    e.preventDefault(); 

    try {
      console.log("Updating user:", user);

      await axios.put(`http://localhost:5000/users/${id}`, user);

      alert("User updated successfully");
      navigate("/");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Update failed");
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-xl font-bold mb-4">Edit User</h2>

      
      <form onSubmit={update}>
        <input
          className="border p-2 w-full mb-3"
          name="name"
          value={user.name}
          onChange={onInputChange}
          required
        />

        <input
          className="border p-2 w-full mb-3"
          name="email"
          value={user.email}
          onChange={onInputChange}
          required
        />

        <input
          className="border p-2 w-full mb-3"
          name="age"
          value={user.age}
          onChange={onInputChange}
          required
        />

        
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default EditUser;
