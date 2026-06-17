const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Three roles exist in this system: admin (full control), agent (sales agent
// managing a set of buyers/orders), and buyer (client placing inquiries/orders).
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: ['admin', 'agent', 'buyer'],
      default: 'buyer',
    },
    company: { type: String, trim: true },
    phone: { type: String, trim: true },
    country: { type: String, trim: true },
    avatarColor: { type: String, default: '#3D4A30' }, // fallback avatar, no image needed
    // For buyers: which agent is assigned to them. For agents: nothing.
    assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
