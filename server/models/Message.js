const mongoose = require('mongoose');

// A lightweight thread model: one thread per order or per quote, with
// messages exchanged between a buyer and their assigned agent.
const messageSchema = new mongoose.Schema(
  {
    thread: {
      refType: { type: String, enum: ['Order', 'Quote'], required: true },
      refId: { type: mongoose.Schema.Types.ObjectId, required: true },
    },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    body: { type: String, required: true },
    readAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);
