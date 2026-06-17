const mongoose = require('mongoose');

// A Quote is the first touchpoint: a buyer (or guest visitor) asks about
// sourcing a product line before any order exists.
const quoteSchema = new mongoose.Schema(
  {
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, // null if guest/public form
    guestName: { type: String, trim: true },
    guestEmail: { type: String, trim: true },
    guestCompany: { type: String, trim: true },
    productCategory: { type: String, required: true },
    targetQuantity: { type: Number, required: true },
    targetPriceUSD: { type: Number },
    details: { type: String, required: true },
    status: {
      type: String,
      enum: ['new', 'reviewing', 'quoted', 'won', 'declined'],
      default: 'new',
    },
    assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    quotedPriceUSD: { type: Number },
    agentNotes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Quote', quoteSchema);
