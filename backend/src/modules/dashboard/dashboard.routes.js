const express = require('express');
const router = express.Router();
const controller = require('./dashboard.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { ROLES } = require('../../common/constants');

// Dashboard accessible by Admin and Staff
router.get('/overview', authenticate, authorize(ROLES.ADMIN, ROLES.STAFF), (req, res) => controller.DieuKhienChung(req, res));

module.exports = router;

