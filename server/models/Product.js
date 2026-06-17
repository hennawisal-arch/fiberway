const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'T-Shirts',
        'Polo Shirts',
        'Hoodies & Sweatshirts',
        'Knitwear',
        'Woven Garments',
        'Babywear & Childrenswear',
        'Private Label',
      ],
    },
    description: { type: String, required: true },
    minOrderQty: { type: Number, required: true, default: 500 },
    leadTimeDays: { type: Number, required: true, default: 45 },
    fabricOptions: [{ type: String }],
    imageUrl: { type: String, default: '' }, // placeholder/generated image path, never client photos
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
