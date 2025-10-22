const express = require('express');
const { createProfile, getProfile, updateProfile } = require('../controllers/profileController');
const router = express.Router();


router.post('/users/:userId/profile', createProfile);
router.get('/users/:userId/profile', getProfile);
router.put('/users/:userId/profile', updateProfile);

module.exports = router;
