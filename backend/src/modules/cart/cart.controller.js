const cartService = require('./cart.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienGioHang {
  async LayChiTietGioHang(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await cartService.layChiTietGioHang(MaNguoiDung);
      return sendSuccess(res, 'Lấy chi tiết giỏ hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async ThemVaoGioHang(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await cartService.themVaoGioHang({ ...req.body, MaNguoiDung });
      return sendSuccess(res, 'Đã thêm món vào giỏ hàng thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatSoLuong(req, res) {
    try {
      const { id } = req.params;
      const { SoLuong } = req.body;
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await cartService.capNhatSoLuong(id, MaNguoiDung, SoLuong);
      return sendSuccess(res, 'Cập nhật số lượng món thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaMonKhoiGio(req, res) {
    try {
      const { id } = req.params;
      const MaNguoiDung = req.user.MaNguoiDung;
      await cartService.xoaMonKhoiGio(id, MaNguoiDung);
      return sendSuccess(res, 'Đã xóa món khỏi giỏ hàng!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaSachGio(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      await cartService.xoaSachGio(MaNguoiDung);
      return sendSuccess(res, 'Đã dọn sạch toàn bộ giỏ hàng trong cơ sở dữ liệu!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienGioHang();

