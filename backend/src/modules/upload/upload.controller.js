const { sendSuccess, sendError } = require('../../common/response');

class DieuKhienTaiTep {
  async TaiHinhAnhLen(req, res) {
    try {
      if (!req.file) {
        return sendError(res, 'Vui lòng chọn tệp tin hình ảnh để tải lên', null, 400);
      }
      const fileUrl = `/uploads/${req.file.filename}`;
      return sendSuccess(res, 'Tải hình ảnh lên thành công!', {
        fileName: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        url: fileUrl
      }, 201);
    } catch (err) {
      return sendError(res, err.message, null, 400);
    }
  }
}

module.exports = new DieuKhienTaiTep();

