import React from 'react';
import { Navigate } from 'react-router-dom';
import { hasRole } from '../services/keycloak';

/**
 * ProtectedRoute Component
 * 
 * Protects routes based on user roles
 * Redirects unauthorized users to home page
 * 
 * Props:
 * - children: Component to render if authorized
 * - allowedRoles: Array of roles allowed to access the route
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  // Check if user has any of the allowed roles
  const hasAccess = allowedRoles.some((role) => hasRole(role));

  if (!hasAccess) {
    // Redirect to home page if user doesn't have required role
    return <Navigate to="/" replace />;
  }

  // Render the protected component
  return children;
};

export default ProtectedRoute;
