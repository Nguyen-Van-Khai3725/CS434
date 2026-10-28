const dashboardService = require('./dashboard.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienBangDieuKhien {
  async DieuKhienChung(req, res) {
    try {
      const data = await dashboardService.dieuKhienChung();
      return sendSuccess(res, 'Thống kê bảng điều khiển tổng hợp thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienBangDieuKhien();

