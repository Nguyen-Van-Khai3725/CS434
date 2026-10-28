const express = require('express');
const router = express.Router();
const controller = require('./size.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { ROLES } = require('../../common/constants');

router.get('/', (req, res) => controller.LayDanhSachKichThuoc(req, res));
router.post('/', authenticate, authorize(ROLES.ADMIN), validateBody(['MaSanPham', 'TenKichThuoc']), (req, res) => controller.TaoKichThuoc(req, res));
router.put('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.CapNhatKichThuoc(req, res));
router.delete('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.XoaKichThuoc(req, res));

module.exports = router;

