import React from 'react';
import { useAuth } from '../../../context/AuthContext.jsx';

export default function RoleGuard({ allow, children }) {
  const { role } = useAuth();
  if (!allow.includes(role)) {
    return (
      <div style={{ padding: '32px' }}>
        <h2 style={{ marginBottom: '8px' }}>Not available for this role</h2>
        <p style={{ color: '#6b6759', fontSize: '0.9rem' }}>
          This page is restricted to: {allow.join(', ')}. Sign in with an account that has one of
          these roles to view it.
        </p>
      </div>
    );
  }
  return children;
}
