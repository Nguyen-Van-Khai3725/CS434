const optionService = require('./option.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienTuyChon {
  async LayDanhSachTuyChon(req, res) {
    try {
      const { MaNhomTuyChon } = req.query;
      const data = await optionService.layDanhSach(MaNhomTuyChon);
      return sendSuccess(res, 'Lấy danh sách tùy chọn chi tiết thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async TaoTuyChon(req, res) {
    try {
      const data = await optionService.taoTuyChon(req.body);
      return sendSuccess(res, 'Tạo tùy chọn chi tiết mới thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatTuyChon(req, res) {
    try {
      const { id } = req.params;
      const data = await optionService.capNhat(id, req.body);
      return sendSuccess(res, 'Cập nhật tùy chọn chi tiết thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaTuyChon(req, res) {
    try {
      const { id } = req.params;
      await optionService.xoa(id);
      return sendSuccess(res, 'Xóa tùy chọn chi tiết thành công!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienTuyChon();

