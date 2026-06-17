import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext.jsx';
import './DashboardTopbar.css';

export default function DashboardTopbar({ title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="dash-topbar">
      <h1>{title}</h1>
      <div className="dash-topbar__user">
        <span className="dash-topbar__name">
          {user?.name} <span className="dash-topbar__role">({user?.role})</span>
        </span>
        <button className="dash-topbar__logout" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </header>
  );
}
