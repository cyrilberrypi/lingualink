const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { sendMessage, getMessages } = require('../controllers/messageController');

// @route   POST /messages
// @desc    Send a message
// @access  Private
router.post('/', auth, sendMessage);

// @route   GET /messages/:connectionId
// @desc    Get messages for a connection
// @access  Private
router.get('/:connectionId', auth, getMessages);

module.exports = router;
