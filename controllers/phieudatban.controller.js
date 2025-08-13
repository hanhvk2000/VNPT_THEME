
const bookingService = require("../services/phieudatban.service");

const createBooking = async (req, res) => {
  try {
    const result = await bookingService.createBooking(req.body);
    console.log('create', result)
    res.json(result);
  } catch (err) {
    console.error('Lỗi tạo phiếu:', err);
    res.status(500).json({ error: 'Tạo phiếu đặt bàn thất bại' });
  }
};

const resetExpired = async (req, res) => {
  try {
    const result = await bookingService.resetExpiredBookings();
    res.json(result);
  } catch (err) {
    console.error('Lỗi reset bàn:', err);
    res.status(500).json({ error: 'Reset bàn hết hạn thất bại' });
  }
};
module.exports = { createBooking, resetExpired };