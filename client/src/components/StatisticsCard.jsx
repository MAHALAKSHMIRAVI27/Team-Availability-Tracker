import "./StatisticsCard.css";

function StatisticsCard({ total, available, busy, offline }) {
  return (
    <div className="stats-container">

      <div className="stat-card total">
        <h2>{total}</h2>
        <p>Total Users</p>
      </div>

      <div className="stat-card available">
        <h2>{available}</h2>
        <p>Available</p>
      </div>

      <div className="stat-card busy">
        <h2>{busy}</h2>
        <p>Busy</p>
      </div>

      <div className="stat-card offline">
        <h2>{offline}</h2>
        <p>Offline</p>
      </div>

    </div>
  );
}

export default StatisticsCard;