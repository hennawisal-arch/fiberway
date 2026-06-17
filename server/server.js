require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const quoteRoutes = require('./routes/quoteRoutes');
const orderRoutes = require('./routes/orderRoutes');
const messageRoutes = require('./routes/messageRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// In production, only allow requests from the deployed frontend's origin(s).
// Set CLIENT_ORIGIN to a comma-separated list, e.g.
// "https://fibreway.vercel.app,https://www.fibreway-apparel.com"
// In development (no CLIENT_ORIGIN set), allow any origin for convenience.
const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',').map((o) => o.trim())
  : null;

app.use(
  cors({
    origin: allowedOrigins || true,
  })
);
app.use(express.json());

// Fail loudly on boot if JWT_SECRET was left as the development placeholder
// in a production environment — a weak/known secret lets anyone forge
// tokens for any user, including admins.
if (process.env.NODE_ENV === 'production' && (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'dev_secret_change_me')) {
  console.error('FATAL: JWT_SECRET must be set to a strong, unique value in production. Refusing to start.');
  process.exit(1);
}

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/users', userRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Fibreway API running on port ${PORT}`));
});

module.exports = app;
