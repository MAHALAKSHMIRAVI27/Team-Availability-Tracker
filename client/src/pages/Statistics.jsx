import { useEffect, useState } from "react";
import axios from "axios";
import StatisticsCard from "../components/StatisticsCard";
import Sidebar from "../components/Sidebar";
import "../styles/Statistics.css";

function Statistics() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/users"
        );

        setUsers(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchUsers();
  }, []);

  const total = users.length;
  const available = users.filter(
    (user) => user.availability === "Available"
  ).length;

  const busy = users.filter(
    (user) => user.availability === "Busy"
  ).length;

  const offline = users.filter(
    (user) => user.availability === "Offline"
  ).length;

  return (
    <div className="statistics-layout">
      <Sidebar />

      <div className="statistics-page">
        <h1>Team Statistics</h1>

        <StatisticsCard
          total={total}
          available={available}
          busy={busy}
          offline={offline}
        />
      </div>
    </div>
  );
}

export default Statistics;