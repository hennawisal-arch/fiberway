const express = require('express');
const Quote = require('../models/Quote');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// POST /api/quotes - public quote request form submission (guest or buyer)
// Intentionally left open: this is the public lead-generation form.
router.post('/', async (req, res) => {
  try {
    const quote = await Quote.create(req.body);
    res.status(201).json(quote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/quotes - admin/agent view, optional ?status= and ?agent= filters
router.get('/', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.agent) filter.assignedAgent = req.query.agent;
    const quotes = await Quote.find(filter)
      .populate('buyer', 'name email company')
      .populate('assignedAgent', 'name email')
      .sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/quotes/buyer/:buyerId - a buyer's own quote requests
router.get('/buyer/:buyerId', requireAuth, async (req, res) => {
  try {
    const isOwner = req.user.id === req.params.buyerId;
    const isStaff = ['admin', 'agent'].includes(req.user.role);
    if (!isOwner && !isStaff) return res.status(403).json({ message: 'Not authorized to view these quotes' });

    const quotes = await Quote.find({ buyer: req.params.buyerId }).sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/quotes/:id - agent/admin updates status, price, notes, assignment
router.put('/:id', requireAuth, requireRole('admin', 'agent'), async (req, res) => {
  try {
    const quote = await Quote.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!quote) return res.status(404).json({ message: 'Quote not found' });
    res.json(quote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
