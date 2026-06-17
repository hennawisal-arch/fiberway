import React from 'react';
import StatCard from '../shared/StatCard.jsx';
import './BuyerOverview.css';

export default function BuyerOverview({ stats }) {
  return (
    <div className="buyer-overview">
      <div className="buyer-overview__stats">
        <StatCard label="Active Orders" value={stats.activeOrders} tone="clay" />
        <StatCard label="Pending Quotes" value={stats.pendingQuotes} tone="sage" />
        <StatCard label="Your Agent" value={stats.agentName} />
      </div>
    </div>
  );
}
