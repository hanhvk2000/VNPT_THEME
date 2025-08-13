const db = require('../db');

async function createBooking(data){
   
    const {
        maKH, ngayDat, gio, soNguoi, danhSachBan 
    } = data;
  //  const conn = await db.getConnection();
  
    const query = `CALL sp_DatBan(?, ?, ?, ?, ?)`;
    const jsonDanhSachBan = JSON.stringify(danhSachBan);

    const [rows] = await db.query(query, [
      maKH,
      ngayDat,
      gio,
      soNguoi,
      jsonDanhSachBan
    ]);

    // Nếu thủ tục SELECT v_MaPDB ở cuối, có thể trả lại mã phiếu
    return  rows;
 
};

const resetExpiredBookings = async () => {
  const conn = await db.getConnection();
  try {
    const query = `CALL sp_ResetBanHetHan()`;
    const [rows] = await conn.query(query);
    return  rows ;
  } catch (err) {
    throw err;
  } finally {
    conn.release();
  }
};

module.exports = { createBooking, resetExpiredBookings };