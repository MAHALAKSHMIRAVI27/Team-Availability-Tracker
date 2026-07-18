import { useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Settings.css";

function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  return (
    <div className="settings-layout">
      <Sidebar />

      <div className="settings-page">
        <h1>Settings</h1>

        <div className="settings-card">

          <div className="setting-item">
            <label>🌙 Dark Mode</label>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          </div>

          <div className="setting-item">
            <label>🔔 Notifications</label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
          </div>

          <div className="setting-item">
            <label>🌐 Language</label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>English</option>
              <option>Tamil</option>
              <option>Hindi</option>
            </select>

          </div>

          <button className="logout-btn">
            Logout
          </button>

        </div>
      </div>
    </div>
  );
}

export default Settings;