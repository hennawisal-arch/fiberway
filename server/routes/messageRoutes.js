const express = require('express');
const Message = require('../models/Message');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/messages/:refType/:refId - get a thread's messages
router.get('/:refType/:refId', requireAuth, async (req, res) => {
  try {
    const { refType, refId } = req.params;
    const messages = await Message.find({ 'thread.refType': refType, 'thread.refId': refId })
      .populate('sender', 'name role')
      .sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/messages - send a message into a thread
router.post('/', requireAuth, async (req, res) => {
  try {
    const { refType, refId, body } = req.body;
    const message = await Message.create({
      thread: { refType, refId },
      sender: req.user.id, // sender is always the authenticated user, never client-supplied
      body,
    });
    const populated = await message.populate('sender', 'name role');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
