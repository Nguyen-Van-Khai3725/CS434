const optionGroupService = require('./optionGroup.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienNhomTuyChon {
  async LayDanhSachNhom(req, res) {
    try {
      const { MaSanPham } = req.query;
      const data = await optionGroupService.layDanhSach(MaSanPham);
      return sendSuccess(res, 'Lấy danh sách nhóm tùy chọn thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async TaoNhomTuyChon(req, res) {
    try {
      const data = await optionGroupService.taoNhom(req.body);
      return sendSuccess(res, 'Tạo nhóm tùy chọn mới thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatNhom(req, res) {
    try {
      const { id } = req.params;
      const data = await optionGroupService.capNhat(id, req.body);
      return sendSuccess(res, 'Cập nhật nhóm tùy chọn thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaNhom(req, res) {
    try {
      const { id } = req.params;
      await optionGroupService.xoa(id);
      return sendSuccess(res, 'Xóa nhóm tùy chọn thành công!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienNhomTuyChon();

