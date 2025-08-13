const khachhangService = require('../services/khachhang.service');
const response = require('../utils/response');


async function getAll(req, res) {
  try {
    const results = await khachhangService.getAllKH();
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}
async function getMaxMaKH(req, res) {
  try {
    const results = await khachhangService.getMax_MaKH();
    response.success(res, results);
  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}
async function add(req, res) {
  const data = req.body;
  try {
    const results = await khachhangService.Add(data);
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    return response.error(res, 'Lỗi thêm Bàn', 0, 500);
  }
}
async function edit(req, res) {
  const data = req.body;
  // const maNV = req.params.MaNV;
  try {
    const results = await khachhangService.Edit(data);
    console.log('r', results)
    if (results.affectedRows === 0) {
      return response.notFound(res, 'Không tìm thấy khách hàng để cập nhật');
    }
    return response.success(res, results, 'Cập nhật khách hàng thành công');

  } catch (err) {
    console.error('Lỗi :', err);
    return response.error(res, 'Lỗi server khi cập nhật khách hàng', 0, 500);
  }
}
async function del(req, res) {
  const maKH = req.params.MaKH;
  
  try {
    const results = await khachhangService.Delete(maKH);
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    return response.error(res, 'Lỗi xóa khách hàng', 0, 500);
  }
}
// async function getAllLoai_Ban(req, res) {
//   try {
//     const results = await khachhangService.getAllLoaiBan();
//     response.success(res, results);

//   } catch (err) {
//     console.error('Lỗi login:', err);
//     res.status(500).json({ message: 'Lỗi server' });
//   }
// }

module.exports = {
  getAll,
  getMaxMaKH,
  add, edit, del
};