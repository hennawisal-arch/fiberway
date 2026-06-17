import React from 'react';
import StatCard from '../shared/StatCard.jsx';
import './AgentOverview.css';

export default function AgentOverview({ stats }) {
  return (
    <div className="agent-overview">
      <div className="agent-overview__stats">
        <StatCard label="Assigned Leads" value={stats.assignedLeads} tone="clay" />
        <StatCard label="Active Orders" value={stats.activeOrders} tone="sage" />
        <StatCard label="Awaiting Reply" value={stats.awaitingReply} />
      </div>

      <div className="agent-overview__panel">
        <h3>Tasks needing attention</h3>
        <ul className="agent-overview__tasks">
          {stats.tasks.map((task) => (
            <li key={task.id}>
              <span className={`agent-overview__dot agent-overview__dot--${task.urgency}`} />
              <span>{task.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
