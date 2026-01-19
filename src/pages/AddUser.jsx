import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddUser = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: ""
  });

  const navigate = useNavigate();

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault(); 

    try {
      console.log("Sending user:", user); 

      await axios.post("http://localhost:5000/users", user);

      alert("User saved successfully");
      navigate("/");
    } catch (error) {
      console.error("Save failed:", error);
      alert("Save failed");
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-xl font-bold mb-4">Add User</h2>

      
      <form onSubmit={submit}>
        <input
          className="border p-2 w-full mb-3"
          placeholder="Name"
          name="name"
          value={user.name}
          onChange={onInputChange}
          required
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Email"
          name="email"
          value={user.email}
          onChange={onInputChange}
          required
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Age"
          name="age"
          value={user.age}
          onChange={onInputChange}
          required
        />

        
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default AddUser;
