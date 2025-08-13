const nhanvienService = require('../services/nhanvien.service');
const response = require('../utils/response');


async function getAll(req, res) {
  try {
    const results = await nhanvienService.getAllNhanVien();
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}
async function getMaxMaNV(req, res) {
  try {
    const results = await nhanvienService.getMax_MaNV();
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    res.status(500).json({ message: 'Lỗi server' });
  }
}
async function add(req, res) {
  const data = req.body;
  try {
    const results = await nhanvienService.Add(data);
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    return response.error(res, 'Lỗi thêm nhân viên', 0, 500);
  }
}
async function edit(req, res) {
  const data = req.body;
  // const maNV = req.params.MaNV;
  try {
    const results = await nhanvienService.Edit(data);
    console.log('r', results)
    if (results.affectedRows === 0) {
      return response.notFound(res, 'Không tìm thấy nhân viên để cập nhật');
    }

    // if (results.changedRows === 0) {
    //   return response.success(res, null, 'Không có thay đổi nào');
    // }

    return response.success(res, results, 'Cập nhật nhân viên thành công');

  } catch (err) {
    console.error('Lỗi :', err);
    return response.error(res, 'Lỗi server khi cập nhật nhân viên', 0, 500);
  }
}
async function del(req, res) {
  const maNV = req.params.MaNV;
  
  try {
    const results = await nhanvienService.Delete(maNV);
    response.success(res, results);

  } catch (err) {
    console.error('Lỗi login:', err);
    return response.error(res, 'Lỗi xóa nhân viên', 0, 500);
  }
}


module.exports = {
  getAll,
  getMaxMaNV,
  add, edit, del
};