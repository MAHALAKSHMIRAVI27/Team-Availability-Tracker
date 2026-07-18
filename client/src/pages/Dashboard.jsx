import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/StatusFilter";
import StatisticsCard from "../components/StatisticsCard";
import UserChart from "../components/UserChart";
import AddUserForm from "../components/AddUserForm";
import UserCard from "../components/UserCard";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";
import EditUserModal from "../components/EditUserModal";

import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  // Login Check
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/users"
        );

        setUsers(response.data);
      } catch (error) {
        console.log(error);
        toast.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [navigate]);

  // Refresh Users
  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/users"
      );

      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Logout
  const logoutHandler = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Update Status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/users/${id}`,
        {
          availability: status,
        }
      );

      toast.success("Status Updated");
      fetchUsers();
    } catch (error) {
      toast.error("Update Failed");
    }
  };

  // Delete User
  const deleteUser = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/users/${id}`
      );

      toast.success("User Deleted");
      fetchUsers();
    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  // Edit User
  const editUser = (user) => {
    setEditingUser(user);
  };

  const closeModal = () => {
    setEditingUser(null);
  };

  // Search & Filter
  const filteredUsers = users.filter((user) => {
    return (
      user.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "All" || user.availability === filter)
    );
  });

  const total = users.length;
  const available = users.filter(
    (u) => u.availability === "Available"
  ).length;
  const busy = users.filter(
    (u) => u.availability === "Busy"
  ).length;
  const offline = users.filter(
    (u) => u.availability === "Offline"
  ).length;

  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">

        <div className="dashboard-header">
          <div>
            <h1>Team Availability Tracker</h1>
            <p>Welcome Back, Admin 👋</p>
          </div>

          <div className="header-buttons">
            <button
              className="back-btn"
              onClick={() => navigate("/")}
            >
              ← Home
            </button>

            <ThemeToggle />

<div className="header-buttons">

  <button
  className="back-btn"
  onClick={() => navigate("/")}
>
   ← Back
</button>

</div>
            <button
              className="logout-btn"
              onClick={logoutHandler}
            >
              Logout
            </button>
          </div>
        </div>

        <StatisticsCard
          total={total}
          available={available}
          busy={busy}
          offline={offline}
        />

        <UserChart
          available={available}
          busy={busy}
          offline={offline}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <StatusFilter
          filter={filter}
          setFilter={setFilter}
        />

        <AddUserForm fetchUsers={fetchUsers} />

        <div className="users-container">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <UserCard
                key={user._id}
                user={user}
                updateStatus={updateStatus}
                deleteUser={deleteUser}
                editUser={editUser}
              />
            ))
          ) : (
            <h2>No Users Found</h2>
          )}
        </div>

        {editingUser && (
          <EditUserModal
            user={editingUser}
            onClose={closeModal}
            fetchUsers={fetchUsers}
          />
        )}

        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;