const db = require('../db');

async function findUserByUsername(username) {
  const [rows] = await db.query('SELECT * FROM taikhoan WHERE tendn = ?', [username]);
   if (rows.length === 0) {
    return res.status(401).json({ code: 0, data: null, message: 'Tài khoản không tồn tại' });
  }else
    return rows[0];
}

module.exports = {
  findUserByUsername
};