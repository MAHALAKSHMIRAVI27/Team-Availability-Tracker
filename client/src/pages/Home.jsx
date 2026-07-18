import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">

      <section className="hero">

        <div className="hero-content">

          <h1>
            Team Availability 
            Tracker
          </h1>

          <p>
            Manage your team members, monitor availability,
            and improve collaboration with a modern dashboard.
          </p>

          <div className="hero-buttons">

            <Link to="/register">
              <button className="primary-btn">
                Get Started
              </button>
            </Link>

            <Link to="/login">
              <button className="secondary-btn">
                Login
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-image">
          <img
            src="/team.jpg
            "
            alt="Team"
          />
        </div>

      </section>

      <section className="features">

        <div className="card">
          <h2>👥</h2>
          <h3>Manage Team</h3>
          <p>Add, update and delete team members.</p>
        </div>

        <div className="card">
          <h2>🟢</h2>
          <h3>Live Availability</h3>
          <p>Track team availability instantly.</p>
        </div>

        <div className="card">
          <h2>📊</h2>
          <h3>Analytics</h3>
          <p>Visualize team statistics with charts.</p>
        </div>

      </section>

    </div>
  );
}

export default Home;