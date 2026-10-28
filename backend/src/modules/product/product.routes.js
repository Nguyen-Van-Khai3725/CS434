const express = require('express');
const router = express.Router();
const controller = require('./product.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { ROLES } = require('../../common/constants');

// Public customer routes
router.get('/', (req, res) => controller.LaySanPhamChoKhach(req, res));
router.get('/recommendations', (req, res, next) => {
  // Optional auth: if token present, attach req.user
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authenticate(req, res, () => controller.GoiYMonYeuThich(req, res));
  }
  return controller.GoiYMonYeuThich(req, res);
});
router.get('/:id', (req, res) => controller.LayChiTietMonChoKhach(req, res));

// Admin routes
router.get('/admin/all', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.LayTatCaSanPham(req, res));
router.post('/', authenticate, authorize(ROLES.ADMIN), validateBody(['MaDanhMuc', 'TenSanPham', 'GiaGoc']), (req, res) => controller.TaoSanPham(req, res));
router.put('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.CapNhatSanPham(req, res));
router.delete('/:id', authenticate, authorize(ROLES.ADMIN), (req, res) => controller.XoaSanPham(req, res));

module.exports = router;

