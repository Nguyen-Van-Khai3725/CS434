const accessService = require('./access.service');
const { sendSuccess, sendError } = require('../../common/response');
const { signToken } = require('../../config/jwt');

class DieuKhienTruyCap {
  async DangKy(req, res) {
    try {
      const { HoVaTen, Email, MatKhau, SoDienThoai } = req.body;
      const data = await accessService.dangKy({ HoVaTen, Email, MatKhau, SoDienThoai });
      return sendSuccess(res, 'Đăng ký tài khoản thành công! Vui lòng xác thực tài khoản.', data, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async DangNhap(req, res) {
    try {
      const { Email, MatKhau } = req.body;
      const data = await accessService.dangNhap({ Email, MatKhau });
      return sendSuccess(res, 'Đăng nhập thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 401);
    }
  }

  async XacThucTaiKhoan(req, res) {
    try {
      const { Email, otp } = req.body;
      const data = await accessService.xacThucOTP({ Email, otp });
      return sendSuccess(res, 'Xác thực tài khoản thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LamMoiMaXacThuc(req, res) {
    try {
      if (!req.user) {
        return sendError(res, 'Chưa đăng nhập', null, 401);
      }
      const newToken = signToken({
        MaNguoiDung: req.user.MaNguoiDung,
        Email: req.user.Email,
        HoVaTen: req.user.HoVaTen,
        VaiTro: req.user.VaiTro
      });
      return sendSuccess(res, 'Làm mới token xác thực thành công!', { token: newToken });
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async DangXuat(req, res) {
    return sendSuccess(res, 'Đăng xuất tài khoản thành công!');
  }

  async QuenMatKhau(req, res) {
    try {
      const { Email } = req.body;
      const data = await accessService.quenMatKhau({ Email });
      return sendSuccess(res, data.message, data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async DatLaiMatKhau(req, res) {
    try {
      const { Email, otp, MatKhauMoi } = req.body;
      await accessService.datLaiMatKhau({ Email, otp, MatKhauMoi });
      return sendSuccess(res, 'Đặt lại mật khẩu mới thành công! Vui lòng đăng nhập lại.');
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async LayThongTinCaNhan(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await accessService.layThongTinCaNhan(MaNguoiDung);
      return sendSuccess(res, 'Lấy thông tin tài khoản thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }

  async CapNhatThongTinCaNhan(req, res) {
    try {
      const MaNguoiDung = req.user.MaNguoiDung;
      const data = await accessService.capNhatThongTinCaNhan(MaNguoiDung, req.body);
      return sendSuccess(res, 'Cập nhật thông tin tài khoản thành công!', data);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienTruyCap();

