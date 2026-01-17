const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getPotentalMatches, sendRequest, acceptRequest, getConnections } = require('../controllers/matchController');

// @route   GET /matches
// @desc    Get potential matches (users)
// @access  Private
router.get('/', auth, getPotentalMatches);

// @route   POST /matches/request
// @desc    Send connection request
// @access  Private
router.post('/request', auth, sendRequest);

// @route   PUT /matches/accept
// @desc    Accept connection request
// @access  Private
router.put('/accept', auth, acceptRequest);

// @route   GET /matches/connections
// @desc    Get accepted connections
// @access  Private
router.get('/connections', auth, getConnections);

module.exports = router;
