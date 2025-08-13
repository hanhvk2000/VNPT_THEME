const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authService = require('../services/auth.service');

const SECRET_KEY = process.env.SECRET_KEY;// 'my-secret-key'; // có thể tách ra .env

async function login(req, res) {
  const { username, password } = req.body;

  try {
    const user = await authService.findUserByUsername(username);
    // const isMatch = bcrypt.compareSync(password, user.mat_khau);
    console.log('Client password:', password);
    console.log('DB password:', user.mat_khau);
    const isMatch = password.trim() === String(user.mat_khau).trim();

    if (!isMatch) res.status(401).json({ code: 0, data: null, message: 'Sai mật khẩu' });

    const token = jwt.sign(
      { id: user.matk, username: user.tendn, manv: user.manv },
      SECRET_KEY,
      { expiresIn: '1h' }
    );

    // res.json({ token });
     res.json({
      code: 1,
      data: {
        token: token,
        user: {
          id: user.matk,
          username: user.tendn,
          manv: user.manv
        }
      },
      message: 'thành công'
    });
  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}

module.exports = {
  login
};