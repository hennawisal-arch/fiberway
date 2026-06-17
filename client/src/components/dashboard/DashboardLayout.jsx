import React from 'react';
import { Outlet } from 'react-router-dom';
import DashboardSidebar from './shared/DashboardSidebar.jsx';
import './DashboardLayout.css';

export default function DashboardLayout() {
  return (
    <div className="dash-layout">
      <DashboardSidebar />
      <div className="dash-layout__content">
        <Outlet />
      </div>
    </div>
  );
}
