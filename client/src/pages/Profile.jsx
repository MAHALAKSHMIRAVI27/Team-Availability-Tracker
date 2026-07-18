import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Profile.css";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/users"
        );

        if (response.data.length > 0) {
          setUser(response.data[0]);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadProfile();
  }, []);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="profile">
      <img
        src="/avatar.jpg"
        alt="Avatar"
        className="profile-img"
      />

      <h2>{user.name}</h2>

      <p><strong>Email:</strong> {user.email}</p>

      <p>
        <strong>Status:</strong> {user.availability}
      </p>
    </div>
  );
}

export default Profile;