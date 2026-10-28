const express = require('express');
const router = express.Router();
const controller = require('./option.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { ROLES } = require('../../common/constants');

router.get('/', (req, res) => controller.LayDanhSachTuyChon(req, res));
router.post('/', authenticate, authorize(ROLES.ADMIN), validateBody(['MaNhomTuyChon', 'TenTuyChon']), (req, res) => controller.TaoTuyChon(req, res));
router.put('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.CapNhatTuyChon(req, res));
router.delete('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.XoaTuyChon(req, res));

module.exports = router;

