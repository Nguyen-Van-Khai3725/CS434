const express = require('express');
const router = express.Router();
const controller = require('./optionGroup.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { ROLES } = require('../../common/constants');

router.get('/', (req, res) => controller.LayDanhSachNhom(req, res));
router.post('/', authenticate, authorize(ROLES.ADMIN), validateBody(['MaSanPham', 'TenNhom']), (req, res) => controller.TaoNhomTuyChon(req, res));
router.put('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.CapNhatNhom(req, res));
router.delete('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.XoaNhom(req, res));

module.exports = router;

