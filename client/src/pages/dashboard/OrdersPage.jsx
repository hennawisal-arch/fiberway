import React, { useEffect, useState } from 'react';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import DataTable from '../../components/dashboard/shared/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { ordersApi } from '../../api/index.js';
import { STAGES } from '../../components/common/StageTracker.jsx';
import '../../components/dashboard/DashboardLayout.css';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadOrders() {
    setLoading(true);
    ordersApi
      .list()
      .then((res) => setOrders(res.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }

  useEffect(loadOrders, []);

  async function handleStageChange(id, stage) {
    await ordersApi.advanceStage(id, { stage, note: `Stage updated to ${stage}` });
    loadOrders();
  }

  const columns = [
    { key: 'orderCode', label: 'Order' },
    { key: 'buyer', label: 'Buyer', render: (o) => o.buyer?.company || o.buyer?.name || '—' },
    { key: 'product', label: 'Product', render: (o) => o.product?.name || '—' },
    { key: 'quantity', label: 'Qty', render: (o) => o.quantity?.toLocaleString() },
    { key: 'agent', label: 'Agent', render: (o) => o.agent?.name || 'Unassigned' },
    {
      key: 'currentStage',
      label: 'Stage',
      render: (o) => (
        <select
          value={o.currentStage}
          onChange={(e) => handleStageChange(o._id, e.target.value)}
          style={{ fontSize: '0.82rem', padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--color-border)' }}
        >
          {STAGES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: 'estimatedShipDate',
      label: 'Est. Ship',
      render: (o) => (o.estimatedShipDate ? new Date(o.estimatedShipDate).toLocaleDateString() : '—'),
    },
  ];

  return (
    <>
      <DashboardTopbar title="Orders" />
      <div className="dash-layout__body">
        <DataTable columns={columns} rows={orders} loading={loading} emptyMessage="No orders yet." />
      </div>
    </>
  );
}
