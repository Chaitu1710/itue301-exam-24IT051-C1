import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { user, token, role, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!token) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={role === 'doctor' ? '/doctor' : '/my-appointments'} className="navbar-brand">
          <span className="brand-dot" />
          MediSlot
        </Link>

        <nav className="navbar-links">
          {role === 'patient' && (
            <>
              <Link
                to="/book"
                className={`nav-link ${location.pathname === '/book' ? 'active' : ''}`}
              >
                Book Appointment
              </Link>
              <Link
                to="/my-appointments"
                className={`nav-link ${location.pathname === '/my-appointments' ? 'active' : ''}`}
              >
                My Appointments
              </Link>
            </>
          )}
          {role === 'doctor' && (
            <Link
              to="/doctor"
              className={`nav-link ${location.pathname === '/doctor' ? 'active' : ''}`}
            >
              Doctor Panel
            </Link>
          )}
        </nav>

        <div className="navbar-user">
          <span className="user-pill">
            {user?.name} ({role})
          </span>
          <button type="button" onClick={handleLogout} className="btn btn-outline btn-sm">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default NavBar;

