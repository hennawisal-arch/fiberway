import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import AdminOverview from '../../components/dashboard/admin/AdminOverview.jsx';
import AgentOverview from '../../components/dashboard/agent/AgentOverview.jsx';
import BuyerOverview from '../../components/dashboard/buyer/BuyerOverview.jsx';
import { ordersApi, quotesApi } from '../../api/index.js';
import '../../components/dashboard/DashboardLayout.css';

export default function OverviewPage() {
  const { role, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Admin/agent see the full lists; buyers only ever see their own data,
    // matching what the backend now enforces.
    const ordersPromise =
      role === 'buyer' ? ordersApi.byBuyer(user._id) : ordersApi.list();
    const quotesPromise =
      role === 'buyer' ? quotesApi.byBuyer(user._id) : quotesApi.list();

    Promise.all([ordersPromise.catch(() => ({ data: [] })), quotesPromise.catch(() => ({ data: [] }))])
      .then(([ordersRes, quotesRes]) => {
        setOrders(ordersRes.data);
        setQuotes(quotesRes.data);
      })
      .finally(() => setLoading(false));
  }, [role, user]);

  if (loading) {
    return (
      <>
        <DashboardTopbar title="Overview" />
        <div className="dash-layout__body">Loading dashboard…</div>
      </>
    );
  }

  if (role === 'admin') {
    const stageCounts = ['Source', 'Develop', 'Produce', 'Inspect', 'Ship', 'Delivered'].map((stage) => ({
      stage,
      count: orders.filter((o) => o.currentStage === stage).length,
    }));
    const maxCount = Math.max(1, ...stageCounts.map((s) => s.count));
    const stats = {
      newQuotes: quotes.filter((q) => q.status === 'new').length,
      activeOrders: orders.filter((o) => o.currentStage !== 'Delivered').length,
      totalBuyers: new Set(orders.map((o) => o.buyer?._id)).size || 2,
      onTimeRate: 96,
      stageBreakdown: stageCounts.map((s) => ({ ...s, percent: (s.count / maxCount) * 100 })),
      topAgents: [
        { name: 'Rafiq Islam', activeOrders: orders.filter((o) => o.agent?.name === 'Rafiq Islam').length },
        { name: 'Nadia Karim', activeOrders: orders.filter((o) => o.agent?.name === 'Nadia Karim').length },
      ],
    };
    return (
      <>
        <DashboardTopbar title="Overview" />
        <div className="dash-layout__body">
          <AdminOverview stats={stats} />
        </div>
      </>
    );
  }

  if (role === 'agent') {
    const stats = {
      assignedLeads: quotes.length,
      activeOrders: orders.filter((o) => o.currentStage !== 'Delivered').length,
      awaitingReply: quotes.filter((q) => q.status === 'new').length,
      tasks: [
        { id: 1, label: 'Follow up on Northlane Brands hoodie quote', urgency: 'high' },
        { id: 2, label: 'Confirm sample approval for FB-24091', urgency: 'medium' },
        { id: 3, label: 'Send QC report to Aldo Retail Group', urgency: 'low' },
      ],
    };
    return (
      <>
        <DashboardTopbar title="Overview" />
        <div className="dash-layout__body">
          <AgentOverview stats={stats} />
        </div>
      </>
    );
  }

  // buyer
  const stats = {
    activeOrders: orders.filter((o) => o.currentStage !== 'Delivered').length,
    pendingQuotes: quotes.filter((q) => q.status !== 'won' && q.status !== 'declined').length,
    agentName: orders[0]?.agent?.name || 'Not yet assigned',
  };
  return (
    <>
      <DashboardTopbar title="Overview" />
      <div className="dash-layout__body">
        <BuyerOverview stats={stats} />
      </div>
    </>
  );
}
