const express = require('express');
const router = express.Router();
const controller = require('./cart.controller');
const { authenticate } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');

router.use(authenticate);

router.get('/', (req, res) => controller.LayChiTietGioHang(req, res));
router.delete('/', (req, res) => controller.XoaSachGio(req, res));
router.post('/items', validateBody(['MaSanPham']), (req, res) => controller.ThemVaoGioHang(req, res));
router.patch('/items/:id', validateBody(['SoLuong']), (req, res) => controller.CapNhatSoLuong(req, res));
router.delete('/items/:id', (req, res) => controller.XoaMonKhoiGio(req, res));

module.exports = router;

