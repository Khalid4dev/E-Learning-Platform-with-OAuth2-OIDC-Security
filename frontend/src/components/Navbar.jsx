import React from 'react';
import { getUserInfo, logout, isAdmin } from '../services/keycloak';
import './Navbar.css';

/**
 * Navbar Component
 * 
 * Displays:
 * - User information (name, email)
 * - User roles
 * - Logout button
 * - Navigation links based on role
 */
const Navbar = () => {
  const userInfo = getUserInfo();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>🎓 E-Learning Platform</h1>
        </div>

        <div className="navbar-user">
          <div className="user-info">
            <span className="user-name">
              {userInfo?.fullName || userInfo?.username}
            </span>
            <span className="user-email">{userInfo?.email}</span>
            <div className="user-roles">
              {userInfo?.roles?.map((role) => (
                <span key={role} className={`role-badge ${role.toLowerCase()}`}>
                  {role}
                </span>
              ))}
            </div>
          </div>
          <button onClick={logout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
