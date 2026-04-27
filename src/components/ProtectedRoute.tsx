import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const { authReady, isAuthenticated } = useAppContext();

  if (!authReady) {
    return <div>Checking authentication...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
