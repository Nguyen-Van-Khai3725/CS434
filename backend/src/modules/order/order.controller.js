const orderService = require('./order.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienDonHang {
  async LayTatCaDonHang(req, res) {
    try {
      const data = await orderService.layTatCaDonHang();
      return sendSuccess(res, 'Lấy toàn bộ đơn đặt hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayDonHangCuaToi(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await orderService.layDonHangCuaToi(MaNguoiDung);
      return sendSuccess(res, 'Lấy lịch sử đơn hàng của tôi thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayChiTietDonHang(req, res) {
    try {
      const { id } = req.params;
      const data = await orderService.layChiTietDonHang(id);
      if (!data) return sendError(res, 'Không tìm thấy đơn hàng', null, 404);
      return sendSuccess(res, 'Lấy chi tiết đơn hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayChiTietTheoNguoiDung(req, res) {
    try {
      const { id } = req.params;
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await orderService.layChiTietDonHang(id);
      if (!data) return sendError(res, 'Không tìm thấy đơn hàng', null, 404);
      if (data.MaNguoiDung !== MaNguoiDung && req.user.VaiTro === 'KhachHang') {
        return sendError(res, 'Bạn không có quyền xem đơn hàng này', null, 403);
      }
      return sendSuccess(res, 'Lấy chi tiết đơn hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async TaoDonHang(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await orderService.taoDonHang({ ...req.body, MaNguoiDung });
      return sendSuccess(res, 'Đặt món thành công! Đơn hàng của bạn đang được cửa hàng xử lý.', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async ThayDoiTrangThai(req, res) {
    try {
      const { id } = req.params;
      const { TrangThaiDonHang } = req.body;
      const MaNhanVien = req.user.MaNguoiDung;
      const data = await orderService.thayDoiTrangThai(id, TrangThaiDonHang, MaNhanVien);
      return sendSuccess(res, 'Cập nhật trạng thái đơn hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatGiaoHang(req, res) {
    try {
      const { id } = req.params;
      const data = await orderService.capNhatGiaoHang(id, req.body);
      return sendSuccess(res, 'Cập nhật điều phối giao hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async HuyDonHang(req, res) {
    try {
      const { id } = req.params;
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await orderService.huyDonHang(id, MaNguoiDung);
      return sendSuccess(res, 'Hủy đơn hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XemDonHang(req, res) {
    return this.LayChiTietTheoNguoiDung(req, res);
  }
}

module.exports = new DieuKhienDonHang();

