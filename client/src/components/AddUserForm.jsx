import { useState } from "react";
import axios from "axios";
import "./AddUserForm.css";

function AddUserForm({ fetchUsers }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [availability, setAvailability] = useState("Available");

  const addUser = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/users", {
        name,
        email,
        availability,
      });

      setName("");
      setEmail("");
      setAvailability("Available");

      fetchUsers();

      alert("User Added Successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to Add User");
    }
  };

  return (
    <div className="add-user-card">
      <h2>Add New User</h2>

      <form onSubmit={addUser}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
        >
          <option value="Available">Available</option>
          <option value="Busy">Busy</option>
          <option value="Offline">Offline</option>
        </select>

        <button type="submit">
          Add User
        </button>

      </form>
    </div>
  );
}

export default AddUserForm;