const express = require('express');
const Order = require('../models/Order');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/orders - admin/agent view with optional filters
router.get('/', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const filter = {};
    if (req.query.agent) filter.agent = req.query.agent;
    if (req.query.stage) filter.currentStage = req.query.stage;
    const orders = await Order.find(filter)
      .populate('buyer', 'name email company')
      .populate('agent', 'name email')
      .populate('product', 'name category')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/buyer/:buyerId - a buyer's own orders (or staff viewing on their behalf)
router.get('/buyer/:buyerId', requireAuth, async (req, res) => {
  try {
    const isOwner = req.user.id === req.params.buyerId;
    const isStaff = ['admin', 'agent'].includes(req.user.role);
    if (!isOwner && !isStaff) return res.status(403).json({ message: 'Not authorized to view these orders' });

    const orders = await Order.find({ buyer: req.params.buyerId })
      .populate('product', 'name category imageUrl')
      .populate('agent', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/:id
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('buyer', 'name email company')
      .populate('agent', 'name email')
      .populate('product');
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const isOwner = order.buyer?._id?.toString() === req.user.id;
    const isStaff = ['admin', 'agent'].includes(req.user.role);
    if (!isOwner && !isStaff) return res.status(403).json({ message: 'Not authorized to view this order' });

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/orders - create a new order (typically from a won quote)
router.post('/', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const order = await Order.create({
      ...req.body,
      stageHistory: [{ stage: 'Source', note: 'Order created' }],
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/orders/:id/stage - advance or set production stage
router.put('/:id/stage', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const { stage, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.currentStage = stage;
    order.stageHistory.push({ stage, note });
    if (stage === 'Ship') order.actualShipDate = new Date();
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/orders/:id/documents - attach a document record
router.post('/:id/documents', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.documents.push(req.body);
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
