import React from 'react';
import StageTracker from '../../common/StageTracker.jsx';
import Badge from '../../common/Badge.jsx';
import './OrderTrackerCard.css';

export default function OrderTrackerCard({ order }) {
  return (
    <div className="order-tracker-card">
      <div className="order-tracker-card__header">
        <div>
          <span className="order-tracker-card__code">{order.orderCode}</span>
          <h3>{order.product?.name || 'Product'}</h3>
        </div>
        <Badge tone={order.currentStage === 'Delivered' ? 'success' : 'sage'}>{order.currentStage}</Badge>
      </div>

      <StageTracker currentStage={order.currentStage} compact />

      <div className="order-tracker-card__meta">
        <div>
          <span>Quantity</span>
          <strong>{order.quantity?.toLocaleString()} pcs</strong>
        </div>
        <div>
          <span>Unit Price</span>
          <strong>${order.unitPriceUSD?.toFixed(2)}</strong>
        </div>
        <div>
          <span>Est. Ship Date</span>
          <strong>{order.estimatedShipDate ? new Date(order.estimatedShipDate).toLocaleDateString() : '—'}</strong>
        </div>
      </div>

      {order.documents?.length > 0 && (
        <div className="order-tracker-card__docs">
          <span>Documents</span>
          <div className="order-tracker-card__doc-list">
            {order.documents.map((doc, i) => (
              <a key={i} href={doc.fileUrl} className="order-tracker-card__doc">
                {doc.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
