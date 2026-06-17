import React from 'react';
import './Badge.css';

const TONE_MAP = {
  new: 'info',
  reviewing: 'warning',
  quoted: 'sage',
  won: 'success',
  declined: 'danger',
  active: 'success',
  inactive: 'danger',
};

export default function Badge({ children, tone }) {
  const resolvedTone = tone || TONE_MAP[String(children).toLowerCase()] || 'neutral';
  return <span className={`badge badge--${resolvedTone}`}>{children}</span>;
}
