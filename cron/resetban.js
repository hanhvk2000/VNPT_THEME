const db = require('../db');
const cron = require('node-cron');

cron.schedule('0 * * * *', async () => {
  const [rows] = await db.query(`
    SELECT b.id FROM ban b
    JOIN phieudatban_nhieuban pnb ON b.id = pnb.ban_id
    JOIN phieudatban pd ON pnb.phieudatban_id = pd.id
    WHERE b.trang_thai = 'cho' 
      AND TIMESTAMPDIFF(DAY, pd.ngay_dat, NOW()) >= pd.thoi_han
  `);

  for (let row of rows) {
    await db.query(`UPDATE ban SET trang_thai = 'chua_dat' WHERE id = ?`, [row.id]);
  }

  console.log(`[CRON] Đã reset ${rows.length} bàn quá hạn.`);
});