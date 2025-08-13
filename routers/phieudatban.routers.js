const express = require('express');
const router = express.Router();
const datbanController = require('../controllers/phieudatban.controller');

router.post('/datban', datbanController.createBooking);
// router.post('/bookings', controller.createBooking);         // Gọi SP đặt bàn
router.post('/datban/reset', datbanController.resetExpired);  

module.exports = router;