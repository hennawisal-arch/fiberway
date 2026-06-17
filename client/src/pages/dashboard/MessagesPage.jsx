import React, { useEffect, useState, useCallback } from 'react';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import MessageThread from '../../components/dashboard/shared/MessageThread.jsx';
import { ordersApi, messagesApi } from '../../api/index.js';
import { useAuth } from '../../context/AuthContext.jsx';
import '../../components/dashboard/DashboardLayout.css';
import './MessagesPage.css';

export default function MessagesPage() {
  const { user, role } = useAuth();
  const [orders, setOrders] = useState([]);
  const [activeOrderId, setActiveOrderId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    // Agents see every order they're assigned to via the full list endpoint;
    // buyers only ever see their own orders, matching backend permissions.
    const request = role === 'buyer' ? ordersApi.byBuyer(user._id) : ordersApi.list();
    request
      .then((res) => {
        setOrders(res.data);
        if (res.data.length) setActiveOrderId(res.data[0]._id);
      })
      .catch(() => setOrders([]));
  }, [role, user._id]);

  const loadMessages = useCallback(() => {
    if (!activeOrderId) return;
    messagesApi
      .thread('Order', activeOrderId)
      .then((res) => setMessages(res.data))
      .catch(() => setMessages([]));
  }, [activeOrderId]);

  useEffect(loadMessages, [loadMessages]);

  async function handleSend(body) {
    setSending(true);
    try {
      // sender is determined server-side from the verified JWT, not sent here
      await messagesApi.send({ refType: 'Order', refId: activeOrderId, body });
      loadMessages();
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <DashboardTopbar title="Messages" />
      <div className="dash-layout__body messages-page">
        <div className="messages-page__sidebar">
          <h4>Order Threads</h4>
          {orders.length === 0 && <p className="messages-page__empty">No orders to message about yet.</p>}
          {orders.map((order) => (
            <button
              key={order._id}
              className={`messages-page__thread-btn ${activeOrderId === order._id ? 'is-active' : ''}`}
              onClick={() => setActiveOrderId(order._id)}
            >
              <strong>{order.orderCode}</strong>
              <span>{order.buyer?.company || order.buyer?.name}</span>
            </button>
          ))}
        </div>
        <div className="messages-page__main">
          {activeOrderId ? (
            <MessageThread messages={messages} currentUserId={user._id} onSend={handleSend} sending={sending} />
          ) : (
            <p>Select an order thread to view messages.</p>
          )}
        </div>
      </div>
    </>
  );
}
