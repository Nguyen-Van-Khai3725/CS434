const addressService = require('./address.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienDiaChi {
  async TaoMoiDiaChi(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await addressService.taoMoi({ ...req.body, MaNguoiDung });
      return sendSuccess(res, 'Thêm địa chỉ nhận hàng mới thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayDanhSachDiaChi(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await addressService.layDanhSach(MaNguoiDung);
      return sendSuccess(res, 'Lấy danh sách địa chỉ thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayChiTietDiaChi(req, res) {
    try {
      const { id } = req.params;
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await addressService.layChiTiet(id, MaNguoiDung);
      if (!data) return sendError(res, 'Không tìm thấy địa chỉ', null, 404);
      return sendSuccess(res, 'Lấy chi tiết địa chỉ thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatDiaChi(req, res) {
    try {
      const { id } = req.params;
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await addressService.capNhat(id, MaNguoiDung, req.body);
      return sendSuccess(res, 'Cập nhật địa chỉ nhận hàng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaTheoMa(req, res) {
    try {
      const { id } = req.params;
      const MaNguoiDung = req.user.MaNguoiDung;
      await addressService.xoa(id, MaNguoiDung);
      return sendSuccess(res, 'Xóa địa chỉ nhận hàng thành công!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienDiaChi();

