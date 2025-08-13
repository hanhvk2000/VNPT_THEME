const { response } = require('express');
const db = require('../db');

async function getAllNhanVien() {
    const [res] = await db.query('CALL sp_lay_danh_sach_nhanvien()');
    if (res.length === 0) {
        return res.status(401).json({ code: 0, data: null, message: 'không có nhân viên' });
    } else
        return res[0];
}
async function getMax_MaNV() {
    await db.query('CALL sp_max_maNV(@maxMaNV)');
    const [rows] = await db.query('SELECT @maxMaNV AS MaNV');
    // console.log('a', rows[0].MaNV);
    if (rows.length === 0) {
        return rows.status(401).json({ code: 0, data: null, message: 'không có nhân viên' });
    } else {
        let maNV = rows[0]?.MaNV || 'NV0';
       
    
     const prefix = maNV.substring(0, 2); // "NV"
        const number = parseInt(maNV.substring(2)) + 1;
        const nextMaNV = prefix + number.toString().padStart(2, '0');
         return { maNV: nextMaNV };
    }
}
async function Add(data) {
    // console.log(data);
     const {
        MaNV,
        tennv,
        Tuoi,
        phai,
        diachi,
        sdt,
        email,
        chucvu,
        trangthai
    } = data;
    const [res] = await db.query('CALL sp_xu_ly_nhanvien(?,?, ?, ?, ?, ?, ?, ?, ?, ?)', ['ADD', MaNV,
        tennv,
        Tuoi,
        phai,
        diachi,
        sdt,
        email,
        chucvu,
        trangthai]);
    // if (res.insertId === 0) {
    //     return res.status(401).json({ code: 0, data: null, message: 'không có nhân viên' });
    // } else {
        console.log('res',res)
        return res ;
    // }
}
async function Edit(data) {
    console.log(data);
    const {
        MaNV,
        tennv,
        Tuoi,
        phai,
        diachi,
        sdt,
        email,
        chucvu,
        trangthai
    } = data;
     const [res] = await db.query('CALL sp_xu_ly_nhanvien(?,?, ?, ?, ?, ?, ?, ?, ?, ?)', ['UPDATE', MaNV,
        tennv,
        Tuoi,
        phai,
        diachi,
        sdt,
        email,
        chucvu,
        trangthai]);
        return res;
   
}
async function Delete(MaNV) {
    
    const [res] = await db.query('CALL sp_xu_ly_nhanvien(?,?, ?, ?, ?, ?, ?, ?, ?, ?)', ['DELETE', MaNV,null,null,null,null,null,null,null,null]);

           return res;
    }


module.exports = {
    getAllNhanVien,
    getMax_MaNV,
    Add,
    Edit,
    Delete
};