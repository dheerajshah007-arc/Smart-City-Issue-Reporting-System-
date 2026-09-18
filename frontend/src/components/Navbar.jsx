import { useState } from 'react';
import { logout } from '../auth/auth.service';
import { getCurrentUser } from '../auth/auth.utils';
import { setTheme, getTheme } from '../utils/theme';

const Navbar = () => {
  const user = getCurrentUser();
  const [theme, setThemeState] = useState(getTheme());

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setThemeState(newTheme);
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-4 mb-4">
      <span className="navbar-brand">Smart City Issue Reporting System</span>

      {user && (
        <div className="ms-auto d-flex align-items-center">
          <button
            className="btn btn-outline-light btn-sm me-3"
            onClick={toggleTheme}
          >
            {theme === 'light' ? ' Dark' : ' Light'}
          </button>

          <span className="text-white me-3">
            {user.name} ({user.role})
          </span>

          <button
            className="btn btn-outline-warning btn-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
