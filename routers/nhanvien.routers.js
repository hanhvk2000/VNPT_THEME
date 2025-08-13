const express = require('express');
const router = express.Router();
const nhanvienController = require('../controllers/nhanvien.controller');

router.get('/auth/nhanvien', nhanvienController.getAll);
router.get('/auth/max-maNV', nhanvienController.getMaxMaNV);
router.post('/auth/nhanvien', nhanvienController.add);
router.put('/auth/nhanvien/:MaNV', nhanvienController.edit);
router.delete('/auth/nhanvien/:MaNV', nhanvienController.del);

module.exports = router;