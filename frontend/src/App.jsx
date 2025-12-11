import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { initKeycloak, isAdmin, getUserInfo } from './services/keycloak';
import Navbar from './components/Navbar';
import CourseList from './components/CourseList';
import CourseManagement from './components/CourseManagement';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

/**
 * Main App Component
 * 
 * Handles:
 * - Keycloak initialization
 * - Routing based on user roles
 * - Navigation between pages
 */
function App() {
  const [initialized, setInitialized] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Initialize Keycloak on app load
    const init = async () => {
      try {
        await initKeycloak();
        setInitialized(true);
      } catch (err) {
        console.error('Failed to initialize Keycloak:', err);
        setError('Failed to initialize authentication. Please refresh the page.');
      }
    };

    init();
  }, []);

  if (error) {
    return (
      <div className="error-page">
        <h1>⚠️ Authentication Error</h1>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  if (!initialized) {
    return (
      <div className="loading-page">
        <div className="spinner-large"></div>
        <h2>Initializing Authentication...</h2>
        <p>Please wait while we connect to Keycloak</p>
      </div>
    );
  }

  const userInfo = getUserInfo();

  return (
    <Router>
      <div className="app">
        <Navbar />
        
        <div className="navigation-tabs">
          <Link to="/" className="nav-tab">
            📚 Courses
          </Link>
          {isAdmin() && (
            <Link to="/manage" className="nav-tab">
              🔧 Manage Courses
            </Link>
          )}
        </div>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<CourseList />} />
            
            <Route
              path="/manage"
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <CourseManagement />
                </ProtectedRoute>
              }
            />

            <Route
              path="*"
              element={
                <div className="not-found">
                  <h1>404 - Page Not Found</h1>
                  <Link to="/" className="home-link">Go to Home</Link>
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="footer">
          <p>
            🎓 E-Learning Platform | Secured with OAuth2 + Keycloak
          </p>
          <p className="user-status">
            Logged in as: <strong>{userInfo?.username}</strong> (
            {userInfo?.roles?.join(', ')})
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
