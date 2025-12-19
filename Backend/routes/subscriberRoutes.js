const express = require('express');
const router = express.Router();
const { subscribeEmail, getSubscribers } = require('../controllers/subscriberController');

router.post('/', subscribeEmail);
router.get('/', getSubscribers);
console.log('Loaded subscriberRoutes');

module.exports = router;
