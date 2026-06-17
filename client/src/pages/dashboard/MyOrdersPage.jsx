import React, { useEffect, useState } from 'react';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import OrderTrackerCard from '../../components/dashboard/buyer/OrderTrackerCard.jsx';
import { ordersApi } from '../../api/index.js';
import { useAuth } from '../../context/AuthContext.jsx';
import '../../components/dashboard/DashboardLayout.css';

export default function MyOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ordersApi
      .byBuyer(user._id)
      .then((res) => setOrders(res.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [user._id]);

  return (
    <>
      <DashboardTopbar title="My Orders" />
      <div className="dash-layout__body">
        {loading && <p>Loading your orders…</p>}
        {!loading && orders.length === 0 && <p>You don't have any active orders yet.</p>}
        {orders.map((order) => (
          <OrderTrackerCard key={order._id} order={order} />
        ))}
      </div>
    </>
  );
}
