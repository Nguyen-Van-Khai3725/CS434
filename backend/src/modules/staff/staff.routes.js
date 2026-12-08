const express = require('express');
const router = express.Router();
const controller = require('./staff.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { ROLES } = require('../../common/constants');

router.use(authenticate);

// Timesheet viewable by staff & admin
router.get('/timesheets', authorize(ROLES.ADMIN, ROLES.STAFF), (req, res) => controller.LayLichChamCong(req, res));
router.post('/timesheets', authorize(ROLES.ADMIN, ROLES.STAFF), validateBody(['MaNhanVien', 'NgayLamViec']), (req, res) => controller.ChamCong(req, res));

// Staff & Payroll management by Admin
router.get('/', authorize(ROLES.ADMIN), (req, res) => controller.LayDanhSachNhanVien(req, res));
router.put('/role', authorize(ROLES.ADMIN), validateBody(['MaNhanVien', 'MaVaiTro']), (req, res) => controller.TraoQuyen(req, res));
router.put('/salary', authorize(ROLES.ADMIN), validateBody(['MaNhanVien', 'LuongCoBan']), (req, res) => controller.ThietLapLuong(req, res));
router.get('/payrolls', authorize(ROLES.ADMIN, ROLES.STAFF), (req, res) => controller.LayBangLuong(req, res));
router.post('/payrolls/calculate', authorize(ROLES.ADMIN), validateBody(['MaNhanVien', 'Thang', 'Nam']), (req, res) => controller.TinhBangLuong(req, res));

module.exports = router;

