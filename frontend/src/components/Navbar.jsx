import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <h2 className="navbar-logo">NextGen CRM</h2>

      <nav className="navbar-links">
        {!user ? (
          <>
            <NavLink to="/login" className="nav-item">Login</NavLink>
            <NavLink to="/register" className="nav-item">Register</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard" className="nav-item">Dashboard</NavLink>
            <NavLink to="/leads" className="nav-item">Leads</NavLink>
            {user.role === 'ADMIN' && (
              <NavLink to="/users" className="nav-item">Users</NavLink>
            )}
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        )}
      </nav>
    </header>
  );
}