const categoryService = require('./category.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienDanhMuc {
  async LayDanhSachDanhMuc(req, res) {
    try {
      const data = await categoryService.layDanhSach();
      return sendSuccess(res, 'Lấy danh sách danh mục thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayChiTietDanhMuc(req, res) {
    try {
      const { id } = req.params;
      const data = await categoryService.layChiTiet(id);
      if (!data) return sendError(res, 'Không tìm thấy danh mục', null, 404);
      return sendSuccess(res, 'Lấy chi tiết danh mục thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async TaoDanhMuc(req, res) {
    try {
      const { TenDanhMuc, MoTa, HinhAnh } = req.body;
      const data = await categoryService.taoMoi({ TenDanhMuc, MoTa, HinhAnh });
      return sendSuccess(res, 'Tạo danh mục mới thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatDanhMuc(req, res) {
    try {
      const { id } = req.params;
      const data = await categoryService.capNhat(id, req.body);
      return sendSuccess(res, 'Cập nhật danh mục thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaDanhMucTheoMa(req, res) {
    try {
      const { id } = req.params;
      await categoryService.xoa(id);
      return sendSuccess(res, 'Xóa danh mục thành công!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienDanhMuc();

