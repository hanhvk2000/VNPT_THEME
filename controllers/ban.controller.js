const banService = require('../services/ban.service');
const response = require('../utils/response');


async function getAll(req, res) {
  try {
    const results = await banService.getAllBan();
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}
async function getMaxMaBan(req, res) {
  try {
    const results = await banService.getMax_MaBan();
    response.success(res, results);
  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}
async function add(req, res) {
  const data = req.body;
  try {
    const results = await banService.Add(data);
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
    const results = await banService.Edit(data);
    console.log('r', results)
    if (results.affectedRows === 0) {
      return response.notFound(res, 'Không tìm thấy bàn để cập nhật');
    }
    return response.success(res, results, 'Cập nhật bàn thành công');

  } catch (err) {
    console.error('Lỗi :', err);
    return response.error(res, 'Lỗi server khi cập nhật bàn', 0, 500);
  }
}
async function del(req, res) {
  const maBan = req.params.MaBan;
  
  try {
    const results = await banService.Delete(maBan);
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    return response.error(res, 'Lỗi xóa bàn', 0, 500);
  }
}
async function getAllLoai_Ban(req, res) {
  try {
    const results = await banService.getAllLoaiBan();
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}

module.exports = {
  getAll,
  getMaxMaBan,
  add, edit, del,getAllLoai_Ban
};