import { Link } from "react-router-dom";
import "../styles/Sidebar.css";


function Sidebar() {

  return (

    <aside className="sidebar">


      <h2 className="sidebar-logo">
        Team Tracker
      </h2>



      <ul className="sidebar-menu">


        <li>
          <Link to="/dashboard">
            🏠 Dashboard
          </Link>
        </li>


        <li>
          <Link to="/team">
            👥 Team Members
          </Link>
        </li>


        <li>
          <Link to="/statistics">
            📊 Statistics
          </Link>
        </li>


        <li>
          <Link to="/profile">
            👤 Profile
          </Link>
        </li>


        <li>
          <Link to="/settings">
            ⚙️ Settings
          </Link>
        </li>


        <li>
          <Link to="/">
            🚪 Logout
          </Link>
        </li>


      </ul>


    </aside>

  );

}


export default Sidebar;