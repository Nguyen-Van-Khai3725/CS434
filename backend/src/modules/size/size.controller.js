const sizeService = require('./size.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienKichThuoc {
  async LayDanhSachKichThuoc(req, res) {
    try {
      const { MaSanPham } = req.query;
      const data = await sizeService.layDanhSach(MaSanPham);
      return sendSuccess(res, 'Lấy danh sách kích thước món thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async TaoKichThuoc(req, res) {
    try {
      const data = await sizeService.taoKichThuoc(req.body);
      return sendSuccess(res, 'Tạo kích thước mới thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatKichThuoc(req, res) {
    try {
      const { id } = req.params;
      const data = await sizeService.capNhat(id, req.body);
      return sendSuccess(res, 'Cập nhật kích thước thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaKichThuoc(req, res) {
    try {
      const { id } = req.params;
      await sizeService.xoa(id);
      return sendSuccess(res, 'Xóa kích thước món thành công!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienKichThuoc();

