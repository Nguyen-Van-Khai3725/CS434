const express = require('express');
const router = express.Router();
const controller = require('./upload.controller');
const upload = require('../../config/multer');
const { authenticate } = require('../../middlewares/auth.middleware');

router.post('/', authenticate, upload.single('image'), (req, res) => controller.TaiHinhAnhLen(req, res));

module.exports = router;

