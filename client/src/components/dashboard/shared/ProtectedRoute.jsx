import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext.jsx';

// Wraps the dashboard route tree. Redirects to /login if no session exists,
// preserving the page the user was trying to reach so login can send them
// back afterward.
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div style={{ padding: '60px', textAlign: 'center', color: '#6b6759' }}>Checking your session…</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}
