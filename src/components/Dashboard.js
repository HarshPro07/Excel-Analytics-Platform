import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1 className="title">Dashboard</h1>
      <nav className="nav">
        <ul>
          <li><Link to="/upload">Upload Excel</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Dashboard;
