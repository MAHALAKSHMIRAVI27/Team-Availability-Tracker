import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./EditUserModal.css";

function EditUserModal({ user, onClose, fetchUsers }) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    availability: user.availability,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/users/${user._id}`,
        formData
      );

      toast.success("User Updated Successfully");

      fetchUsers();

      onClose();
    } catch (error) {
      console.log(error);

      toast.error("Update Failed");
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">

        <h2>Edit User</h2>

        <form onSubmit={handleUpdate}>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
          >
            <option value="Available">Available</option>
            <option value="Busy">Busy</option>
            <option value="Offline">Offline</option>
          </select>

          <div className="modal-buttons">

            <button
              type="submit"
              className="save-btn"
            >
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EditUserModal;