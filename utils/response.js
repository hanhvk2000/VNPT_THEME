exports.success = (res, data = null, message = 'Thành công', code = 1) => {
  return res.json({
    code,
    data,
    message
  });
};

exports.error = (res, message = 'Lỗi server', code = 0, status = 500) => {
  return res.status(status).json({
    code,
    data: null,
    message
  });
};
exports.badRequest = (res, message = 'Yêu cầu không hợp lệ', code = 0) => {
  return res.status(400).json({
    code,
    data: null,
    message
  });
};

// 401 - Unauthorized
exports.unauthorized = (res, message = 'Chưa xác thực', code = 0) => {
  return res.status(401).json({
    code,
    data: null,
    message
  });
};

// 403 - Forbidden
exports.forbidden = (res, message = 'Không có quyền truy cập', code = 0) => {
  return res.status(403).json({
    code,
    data: null,
    message
  });
  
};
exports.notFound = (res, message = 'Không tìm thấy tài nguyên', code = 0) => {
  return res.status(404).json({
    code,
    data: null,
    message
  });
};