const productService = require('./product.service');
const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienSanPham {
  async LaySanPhamChoKhach(req, res) {
    try {
      const { MaDanhMuc, search } = req.query;
      const data = await productService.laySanPhamChoKhach({ MaDanhMuc, search });
      return sendSuccess(res, 'Lấy danh sách món ăn mở bán thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayChiTietMonChoKhach(req, res) {
    try {
      const { id } = req.params;
      const data = await productService.layChiTietMonChoKhach(id);
      if (!data) return sendError(res, 'Không tìm thấy món ăn', null, 404);
      return sendSuccess(res, 'Lấy chi tiết món ăn kèm Size & Topping thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async GoiYMonYeuThich(req, res) {
    try {
      const MaNguoiDung = req.user ? req.user.MaNguoiDung : 3;
      const data = await productService.goiYMonYeuThich(MaNguoiDung);
      return sendSuccess(res, 'Gợi ý món ăn yêu thích cá nhân hóa thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayTatCaSanPham(req, res) {
    try {
      const data = await productService.layTatCaSanPham();
      return sendSuccess(res, 'Lấy toàn bộ danh sách sản phẩm quản trị thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayChiTietSanPham(req, res) {
    return this.LayChiTietMonChoKhach(req, res);
  }

  async TaoSanPham(req, res) {
    try {
      const data = await productService.taoSanPham(req.body);
      return sendSuccess(res, 'Tạo sản phẩm mới thành công!', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatSanPham(req, res) {
    try {
      const { id } = req.params;
      const data = await productService.capNhatSanPham(id, req.body);
      return sendSuccess(res, 'Cập nhật thông tin sản phẩm thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async XoaSanPham(req, res) {
    try {
      const { id } = req.params;
      await productService.xoaSanPham(id);
      return sendSuccess(res, 'Xóa sản phẩm thành công!');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienSanPham();

