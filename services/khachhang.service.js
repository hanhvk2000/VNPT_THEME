// const { response } = require('express');
const db = require('../db');

async function getAllKH() {
    const [res] = await db.query('CALL sp_lay_danh_sach_KH()');
    if (res.length === 0) {
        return res.status(401).json({ code: 0, data: null, message: 'không có khách hàng' });
    } else
        return res[0];
}
// async function getAllLoaiBan() {
//     const [res] = await db.query('CALL sp_lay_danh_sach_loaiban()');
//     if (res.length === 0) {
//         return res.status(401).json({ code: 0, data: null, message: 'không có khách hàng' });
//     } else
//         return res[0];
// }
async function getMax_MaKH() {
    await db.query('CALL sp_max_maKH(@maxMaKH)');
    const [rows] = await db.query('SELECT @maxMaKH AS MaKH');
    if (rows.length === 0) {
        return rows.status(401).json({ code: 0, data: null, message: 'không có khách hàng' });
    } else {
        let maKH = rows[0]?.MaKH || 'KH0';
        const prefix = maKH.substring(0, 2); // "NV"
        const number = parseInt(maKH.substring(2)) + 1;
        const nextMaKH = prefix + number.toString().padStart(2, '0');
        return { maKH: nextMaKH };
    }
}
async function Add(data) {
    // console.log(data);
    const {
        maKH,
        tenKH,
        soDT,
        diaChi,
        email
    } = data;
    const [res] = await db.query('CALL sp_xu_ly_khachhang(?,?, ?, ?, ?,?)', ['ADD', maKH,
        tenKH,
        soDT,
        diaChi,
        email
    ]);

    console.log('res', res)
    return res;

}
async function Edit(data) {
    console.log(data);
    const {
        maKH,
        tenKH,
        soDT,
        diaChi,
        email

    } = data;
    const [res] = await db.query('CALL sp_xu_ly_khachhang(?,?,?, ?, ?, ?)', ['UPDATE', maKH,
        tenKH,
        soDT,
        diaChi,
        email
    ]);
    return res;

}
async function Delete(maKH) {
    const [res] = await db.query('CALL sp_xu_ly_khachhang(?,?, ?,?, ?, ?)', ['DELETE', maKH, null, null, null, null], null);
    return res;
}


module.exports = {
    getAllKH,
    getMax_MaKH,
    Add,
    Edit,
    Delete

};