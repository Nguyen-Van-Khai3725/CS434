const express = require('express');
const router = express.Router();
const controller = require('./category.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { ROLES } = require('../../common/constants');

// Public routes for customer browsing
router.get('/', (req, res) => controller.LayDanhSachDanhMuc(req, res));
router.get('/:id', (req, res) => controller.LayChiTietDanhMuc(req, res));

// Admin only routes
router.post('/', authenticate, authorize(ROLES.ADMIN), validateBody(['TenDanhMuc']), (req, res) => controller.TaoDanhMuc(req, res));
router.put('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.CapNhatDanhMuc(req, res));
router.delete('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.XoaDanhMucTheoMa(req, res));

module.exports = router;

