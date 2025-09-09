const express = require('express');
const AdminAuthController = require('../controllers/AdminAuthController');
const { authenticateToken, requireAdmin } = require('../middlewares/auth');
const { validateAdminLogin, validateAdminRegister } = require('../middlewares/validation');

const router = express.Router();

// Admin authentication routes
router.post('/login', validateAdminLogin, AdminAuthController.login);
router.post('/register', validateAdminRegister, AdminAuthController.register);

// Admin profile routes (requires admin authentication)
router.get('/profile', authenticateToken, requireAdmin, AdminAuthController.getProfile);
router.put('/profile', 
  authenticateToken, 
  requireAdmin, 
  AdminAuthController.updateProfile
);

module.exports = router;