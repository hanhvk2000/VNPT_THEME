const express = require('express');
const router = express.Router();
const banController = require('../controllers/ban.controller');

router.get('/auth/ban', banController.getAll);
router.get('/auth/max-maBan', banController.getMaxMaBan);
router.post('/auth/ban', banController.add);
router.put('/auth/ban/:MaBan', banController.edit);
router.delete('/auth/ban/:MaBan', banController.del);
router.get('/auth/loaiban', banController.getAllLoai_Ban);

module.exports = router;