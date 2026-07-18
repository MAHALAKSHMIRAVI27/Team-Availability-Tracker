import { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "../components/UserCard";
import "../styles/Team.css";

function Team() {
  const [users, setUsers] = useState([]);

 
useEffect(() => {
  const loadUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/users"
      );

      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  loadUsers();
}, []);
  return (
    <div className="team-page">
      <h1>👥 Team Members</h1>

      <div className="users-container">
        {users.map((user) => (
          <UserCard
            key={user._id}
            user={user}
            updateStatus={() => {}}
            deleteUser={() => {}}
            editUser={() => {}}
          />
        ))}
      </div>
    </div>
  );
}

export default Team;