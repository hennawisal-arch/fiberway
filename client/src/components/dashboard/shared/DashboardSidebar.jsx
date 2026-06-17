import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext.jsx';
import './DashboardSidebar.css';

const NAV_BY_ROLE = {
  admin: [
    { to: '/dashboard', label: 'Overview', end: true },
    { to: '/dashboard/quotes', label: 'Quotes & Leads' },
    { to: '/dashboard/orders', label: 'Orders' },
    { to: '/dashboard/products', label: 'Catalog' },
    { to: '/dashboard/users', label: 'Team & Buyers' },
  ],
  agent: [
    { to: '/dashboard', label: 'Overview', end: true },
    { to: '/dashboard/quotes', label: 'My Leads' },
    { to: '/dashboard/orders', label: 'My Orders' },
    { to: '/dashboard/messages', label: 'Messages' },
  ],
  buyer: [
    { to: '/dashboard', label: 'Overview', end: true },
    { to: '/dashboard/my-quotes', label: 'My Quote Requests' },
    { to: '/dashboard/my-orders', label: 'My Orders' },
    { to: '/dashboard/messages', label: 'Messages' },
  ],
};

export default function DashboardSidebar() {
  const { role, user } = useAuth();
  const items = NAV_BY_ROLE[role] || [];

  if (!user) return null; // ProtectedRoute ensures this won't render without a session, but guard anyway

  return (
    <aside className="dash-sidebar">
      <div className="dash-sidebar__brand">
        <span className="dash-sidebar__mark">F</span>
        <span>Fibreway</span>
      </div>

      <nav className="dash-sidebar__nav">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `dash-sidebar__link ${isActive ? 'is-active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="dash-sidebar__user">
        <div className="dash-sidebar__avatar">{user.name.charAt(0)}</div>
        <div>
          <strong>{user.name}</strong>
          <span>{role.charAt(0).toUpperCase() + role.slice(1)}</span>
        </div>
      </div>
    </aside>
  );
}
