const mongoose = require('mongoose');

// Orders move through the real production journey used across the site's
// "stage tracker" signature element: Source -> Develop -> Produce -> Inspect -> Ship -> Delivered
const STAGES = ['Source', 'Develop', 'Produce', 'Inspect', 'Ship', 'Delivered'];

const orderSchema = new mongoose.Schema(
  {
    orderCode: { type: String, required: true, unique: true }, // e.g. FB-24091
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    unitPriceUSD: { type: Number, required: true },
    currentStage: { type: String, enum: STAGES, default: 'Source' },
    stageHistory: [
      {
        stage: { type: String, enum: STAGES },
        enteredAt: { type: Date, default: Date.now },
        note: { type: String },
      },
    ],
    estimatedShipDate: { type: Date },
    actualShipDate: { type: Date },
    documents: [
      {
        title: { type: String },
        type: { type: String, enum: ['Tech Pack', 'Invoice', 'Packing List', 'QC Report', 'Other'] },
        fileUrl: { type: String }, // mock path for this build
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

orderSchema.statics.STAGES = STAGES;

module.exports = mongoose.model('Order', orderSchema);
