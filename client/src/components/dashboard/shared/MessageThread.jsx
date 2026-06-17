import React, { useState } from 'react';
import './MessageThread.css';

export default function MessageThread({ messages, currentUserId, onSend, sending }) {
  const [draft, setDraft] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    onSend(draft.trim());
    setDraft('');
  }

  return (
    <div className="message-thread">
      <div className="message-thread__list">
        {messages.length === 0 && <p className="message-thread__empty">No messages yet. Start the conversation below.</p>}
        {messages.map((msg) => {
          const isMine = msg.sender?._id === currentUserId || msg.sender === currentUserId;
          return (
            <div key={msg._id} className={`message-thread__bubble ${isMine ? 'is-mine' : ''}`}>
              <span className="message-thread__sender">{msg.sender?.name || 'User'}</span>
              <p>{msg.body}</p>
              <span className="message-thread__time">
                {new Date(msg.createdAt).toLocaleString(undefined, { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })}
              </span>
            </div>
          );
        })}
      </div>

      <form className="message-thread__composer" onSubmit={handleSubmit}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message…"
        />
        <button type="submit" disabled={sending}>
          Send
        </button>
      </form>
    </div>
  );
}
