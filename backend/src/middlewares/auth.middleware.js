const { verifyToken } = require('../config/jwt');
const { sendError } = require('../common/response');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendError(res, 'Vui lòng đăng nhập để thực hiện chức năng này', null, 401);
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    return sendError(res, 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn', null, 401);
  }

  req.user = decoded; // { MaNguoiDung, Email, VaiTro, HoVaTen }
  next();
}

function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return sendError(res, 'Chưa xác thực người dùng', null, 401);
    }

    if (!allowedRoles.includes(req.user.VaiTro)) {
      return sendError(res, 'Bạn không có quyền truy cập chức năng này', null, 403);
    }

    next();
  };
}

module.exports = {
  authenticate,
  authorize
};

