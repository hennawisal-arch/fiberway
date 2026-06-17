import React from 'react';
import StatCard from '../shared/StatCard.jsx';
import './AdminOverview.css';

export default function AdminOverview({ stats }) {
  return (
    <div className="admin-overview">
      <div className="admin-overview__stats">
        <StatCard label="New Quotes (7d)" value={stats.newQuotes} tone="clay" />
        <StatCard label="Active Orders" value={stats.activeOrders} tone="sage" />
        <StatCard label="Total Buyers" value={stats.totalBuyers} />
        <StatCard label="On-Time Rate" value={`${stats.onTimeRate}%`} trend="+2% vs last quarter" />
      </div>

      <div className="admin-overview__panels">
        <div className="admin-overview__panel">
          <h3>Orders by Stage</h3>
          <div className="admin-overview__bars">
            {stats.stageBreakdown.map((s) => (
              <div key={s.stage} className="admin-overview__bar-row">
                <span>{s.stage}</span>
                <div className="admin-overview__bar-track">
                  <div className="admin-overview__bar-fill" style={{ width: `${s.percent}%` }} />
                </div>
                <span className="admin-overview__bar-count">{s.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-overview__panel">
          <h3>Top Agents</h3>
          <ul className="admin-overview__agent-list">
            {stats.topAgents.map((a) => (
              <li key={a.name}>
                <span>{a.name}</span>
                <span className="admin-overview__agent-count">{a.activeOrders} active orders</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
