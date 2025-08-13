const express = require('express');
const router = express.Router();
const khachhangController = require('../controllers/khachhang.controller');

router.get('/auth/khachhang', khachhangController.getAll);
router.get('/auth/max-maKH', khachhangController.getMaxMaKH);
router.post('/auth/khachhang', khachhangController.add);
router.put('/auth/khachhang/:MaKH', khachhangController.edit);
router.delete('/auth/khachhang/:MaKH', khachhangController.del);
// router.get('/auth/loaiban', banController.getAllLoai_Ban);

module.exports = router;