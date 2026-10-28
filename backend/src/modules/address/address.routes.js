const express = require('express');
const router = express.Router();
const controller = require('./address.controller');
const { authenticate } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');

router.use(authenticate);

router.get('/', (req, res) => controller.LayDanhSachDiaChi(req, res));
router.get('/:id', (req, res) => controller.LayChiTietDiaChi(req, res));
router.post('/', validateBody(['TenNguoiNhan', 'SoDienThoaiNhan', 'DiaChiChiTiet']), (req, res) => controller.TaoMoiDiaChi(req, res));
router.put('/:id', (req, res) => controller.CapNhatDiaChi(req, res));
router.delete('/:id', (req, res) => controller.XoaTheoMa(req, res));

module.exports = router;

