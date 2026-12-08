const express = require('express');
const router = express.Router();
const controller = require('./access.controller');
const { authenticate } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');

router.post('/register', validateBody(['HoVaTen', 'Email', 'MatKhau']), (req, res) => controller.DangKy(req, res));
router.post('/login', validateBody(['Email', 'MatKhau']), (req, res) => controller.DangNhap(req, res));
router.post('/verify-otp', validateBody(['Email', 'otp']), (req, res) => controller.XacThucTaiKhoan(req, res));
router.post('/forgot-password', validateBody(['Email']), (req, res) => controller.QuenMatKhau(req, res));
router.post('/reset-password', validateBody(['Email', 'otp', 'MatKhauMoi']), (req, res) => controller.DatLaiMatKhau(req, res));
router.post('/refresh-token', authenticate, (req, res) => controller.LamMoiMaXacThuc(req, res));
router.post('/logout', authenticate, (req, res) => controller.DangXuat(req, res));
router.get('/profile', authenticate, (req, res) => controller.LayThongTinCaNhan(req, res));
router.put('/profile', authenticate, (req, res) => controller.CapNhatThongTinCaNhan(req, res));

module.exports = router;

