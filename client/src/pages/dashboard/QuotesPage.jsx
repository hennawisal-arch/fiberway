import React, { useEffect, useState } from 'react';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import DataTable from '../../components/dashboard/shared/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { quotesApi } from '../../api/index.js';
import '../../components/dashboard/DashboardLayout.css';

const STATUS_OPTIONS = ['new', 'reviewing', 'quoted', 'won', 'declined'];

export default function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadQuotes() {
    setLoading(true);
    quotesApi
      .list()
      .then((res) => setQuotes(res.data))
      .catch(() => setQuotes([]))
      .finally(() => setLoading(false));
  }

  useEffect(loadQuotes, []);

  async function handleStatusChange(id, status) {
    await quotesApi.update(id, { status });
    loadQuotes();
  }

  const columns = [
    { key: 'company', label: 'Company', render: (q) => q.buyer?.company || q.guestCompany || '—' },
    { key: 'productCategory', label: 'Category' },
    { key: 'targetQuantity', label: 'Qty', render: (q) => q.targetQuantity?.toLocaleString() },
    { key: 'agent', label: 'Agent', render: (q) => q.assignedAgent?.name || 'Unassigned' },
    {
      key: 'status',
      label: 'Status',
      render: (q) => (
        <select
          value={q.status}
          onChange={(e) => handleStatusChange(q._id, e.target.value)}
          style={{ fontSize: '0.82rem', padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--color-border)' }}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: 'createdAt',
      label: 'Received',
      render: (q) => new Date(q.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <>
      <DashboardTopbar title="Quotes & Leads" />
      <div className="dash-layout__body">
        <DataTable columns={columns} rows={quotes} loading={loading} emptyMessage="No quote requests yet." />
      </div>
    </>
  );
}
