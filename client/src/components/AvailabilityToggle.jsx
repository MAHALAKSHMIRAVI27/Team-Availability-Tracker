import "../styles/AvailabilityToggle.css";

function AvailabilityToggle({ user, updateStatus }) {
  return (
    <div className="availability-toggle">

      <button
        className="available"
        onClick={() => updateStatus(user._id, "Available")}
      >
        Available
      </button>

      <button
        className="busy"
        onClick={() => updateStatus(user._id, "Busy")}
      >
        Busy
      </button>

      <button
        className="offline"
        onClick={() => updateStatus(user._id, "Offline")}
      >
        Offline
      </button>

    </div>
  );
}

export default AvailabilityToggle;