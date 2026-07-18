import "./UserCard.css";

function UserCard({
  user,
  updateStatus,
  deleteUser,
  editUser,
}) {
  return (
    <div className="user-card">
<img
  src="/avatar.jpg"
  alt="Avatar"
  className="user-avatar"
/>
      <h3>{user.name}</h3>

      <p>{user.email}</p>

      <span
        className={`status ${user.availability.toLowerCase()}`}
      >
        {user.availability}
      </span>

      <div className="btn-group">

        <button
          className="toggle-btn"
          onClick={() =>
            updateStatus(
              user._id,
              user.availability === "Available"
                ? "Offline"
                : "Available"
            )
          }
        >
          Toggle
        </button>

        <button
          className="edit-btn"
          onClick={() => editUser(user)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteUser(user._id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default UserCard;