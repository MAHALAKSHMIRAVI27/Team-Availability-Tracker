import "./StatusFilter.css";

function StatusFilter({ filter, setFilter }) {
  return (
    <div className="filter-container">
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All Users</option>
        <option value="Available">Available</option>
        <option value="Busy">Busy</option>
        <option value="Offline">Offline</option>
      </select>
    </div>
  );
}

export default StatusFilter;