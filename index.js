const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routers/auth.routers');
const nhanvienRoutes = require('./routers/nhanvien.routers');
const banRoutes = require('./routers/ban.routers');
const khachhangRoutes = require('./routers/khachhang.routers');
const phieudatbanRoutes = require('./routers/phieudatban.routers');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Đăng ký routes
app.use('/api', authRoutes);
app.use('/api', nhanvienRoutes);
app.use('/api', banRoutes);
app.use('/api', khachhangRoutes);
app.use('/api', phieudatbanRoutes);
// Route mặc định
app.get('/', (req, res) => {
  res.send('API đang hoạt động!');
});

app.listen(PORT, () => {
  console.log(`✅ Server chạy tại http://localhost:${PORT}`);
});