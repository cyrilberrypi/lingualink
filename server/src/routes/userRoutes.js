const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getProfile, updateProfile, addLanguage } = require('../controllers/userController');

// @route   GET /users/me
// @desc    Get current user profile
// @access  Private
router.get('/me', auth, getProfile);

// @route   PUT /users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, updateProfile);

// @route   POST /users/languages
// @desc    Add language to profile
// @access  Private
router.post('/languages', auth, addLanguage);

module.exports = router;
