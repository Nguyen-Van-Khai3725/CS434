const express = require('express');
const router = express.Router();
const controller = require('./order.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { ROLES } = require('../../common/constants');

router.use(authenticate);

// Customer routes
router.get('/my-orders', (req, res) => controller.LayDonHangCuaToi(req, res));
router.get('/my-orders/:id', (req, res) => controller.LayChiTietTheoNguoiDung(req, res));
router.post('/', validateBody(['MaDiaChi']), (req, res) => controller.TaoDonHang(req, res));
router.patch('/:id/cancel', (req, res) => controller.HuyDonHang(req, res));

// Staff & Admin routes
router.get('/', authorize(ROLES.ADMIN, ROLES.STAFF), (req, res) => controller.LayTatCaDonHang(req, res));
router.get('/:id', authorize(ROLES.ADMIN, ROLES.STAFF), (req, res) => controller.LayChiTietDonHang(req, res));
router.patch('/:id/status', authorize(ROLES.ADMIN, ROLES.STAFF), validateBody(['TrangThaiDonHang']), (req, res) => controller.ThayDoiTrangThai(req, res));
router.patch('/:id/delivery', authorize(ROLES.ADMIN, ROLES.STAFF), (req, res) => controller.CapNhatGiaoHang(req, res));

module.exports = router;

