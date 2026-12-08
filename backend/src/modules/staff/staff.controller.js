const staffService = require('./staff.service');
const { sendSuccess, sendError } = require('../../common/response');

class StaffController {
  async LayDanhSachNhanVien(req, res) {
    try {
      const data = await staffService.layDanhSachNhanVien();
      return sendSuccess(res, 'Lấy danh sách nhân viên thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayLichChamCong(req, res) {
    try {
      const { MaNhanVien } = req.query;
      const data = await staffService.layLichChamCong(MaNhanVien);
      return sendSuccess(res, 'Lấy lịch chấm công thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async ChamCong(req, res) {
    try {
      const data = await staffService.chamCong(req.body);
      return sendSuccess(res, 'Chấm công thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayBangLuong(req, res) {
    try {
      const { MaNhanVien } = req.query;
      const data = await staffService.layBangLuong(MaNhanVien);
      return sendSuccess(res, 'Lấy bảng lương nhân sự thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async TinhBangLuong(req, res) {
    try {
      const data = await staffService.tinhBangLuong(req.body);
      return sendSuccess(res, 'Tính bảng lương thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async TraoQuyen(req, res) {
    try {
      const data = await staffService.traoQuyen(req.body);
      return sendSuccess(res, 'Trao quyền người dùng thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async ThietLapLuong(req, res) {
    try {
      const data = await staffService.thietLapLuong(req.body);
      return sendSuccess(res, 'Thiết lập lương nhân viên thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new StaffController();

