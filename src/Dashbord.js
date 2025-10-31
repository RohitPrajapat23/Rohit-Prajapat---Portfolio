import { Link, Outlet } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      
      {/* Navigation for nested routes */}
      <nav>
        <Link to="profile">Profile</Link> | 
        <Link to="settings">Settings</Link>
      </nav>

      <hr />

      {/* Renders the child route's component */}
      <Outlet />
    </div>
  );
}