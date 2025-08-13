const { response } = require('express');
const db = require('../db');

async function getAllBan() {
    const [res] = await db.query('CALL sp_lay_danh_sach_ban()');
    if (res.length === 0) {
        return res.status(401).json({ code: 0, data: null, message: 'không có bàn' });
    } else
        return res[0];
}
async function getAllLoaiBan() {
    const [res] = await db.query('CALL sp_lay_danh_sach_loaiban()');
    if (res.length === 0) {
        return res.status(401).json({ code: 0, data: null, message: 'không có bàn' });
    } else
        return res[0];
}
async function getMax_MaBan() {
    await db.query('CALL sp_max_maBan(@maxMaBan)');
    const [rows] = await db.query('SELECT @maxMaBan AS MaBan');
     if (rows.length === 0) {
        return rows.status(401).json({ code: 0, data: null, message: 'không có bàn' });
    } else {
        let maBan = rows[0]?.MaBan || 'B0';
           
     const prefix = maBan.substring(0, 2); // "NV"
        const number = parseInt(maBan.substring(2)) + 1;
        const nextMaBan = prefix + number.toString().padStart(2, '0');
         return { maBan: nextMaBan };
    }
}
async function Add(data) {
    // console.log(data);
     const {
        maBan,
        tenBan,
        loaiBan,
        trangThai      
        
    } = data;
    const [res] = await db.query('CALL sp_xu_ly_ban(?,?, ?, ?, ?)', ['ADD', maBan,
        tenBan,
        loaiBan,
        trangThai
       ]);
    
        console.log('res',res)
        return res ;
   
}
async function Edit(data) {
    console.log(data);
    const {
        maBan,
        tenBan,
        loaiBan,
        trangThai 
       
    } = data;
     const [res] = await db.query('CALL sp_xu_ly_ban(?,?, ?, ?, ?)', ['UPDATE', maBan,
        tenBan,
        loaiBan,
        trangThai
        ]);
        return res;
   
}
async function Delete(maBan) {
      const [res] = await db.query('CALL sp_xu_ly_ban(?,?, ?, ?, ?)', ['DELETE', maBan,null,null,null,null]);
           return res;
    }


module.exports = {
    getAllBan,
    getMax_MaBan,
    Add,
    Edit,
    Delete,
    getAllLoaiBan
};