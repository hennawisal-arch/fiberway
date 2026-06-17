import React, { useEffect, useState } from 'react';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import DataTable from '../../components/dashboard/shared/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { quotesApi } from '../../api/index.js';
import { useAuth } from '../../context/AuthContext.jsx';
import '../../components/dashboard/DashboardLayout.css';

export default function MyQuotesPage() {
  const { user } = useAuth();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    quotesApi
      .byBuyer(user._id)
      .then((res) => setQuotes(res.data))
      .catch(() => setQuotes([]))
      .finally(() => setLoading(false));
  }, [user._id]);

  const columns = [
    { key: 'productCategory', label: 'Category' },
    { key: 'targetQuantity', label: 'Qty', render: (q) => q.targetQuantity?.toLocaleString() },
    { key: 'status', label: 'Status', render: (q) => <Badge>{q.status}</Badge> },
    { key: 'quotedPriceUSD', label: 'Quoted Price', render: (q) => (q.quotedPriceUSD ? `$${q.quotedPriceUSD}/pc` : 'Pending') },
    { key: 'createdAt', label: 'Submitted', render: (q) => new Date(q.createdAt).toLocaleDateString() },
  ];

  return (
    <>
      <DashboardTopbar title="My Quote Requests" />
      <div className="dash-layout__body">
        <DataTable columns={columns} rows={quotes} loading={loading} emptyMessage="You haven't submitted a quote request yet." />
      </div>
    </>
  );
}
