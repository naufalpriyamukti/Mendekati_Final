const AuthService = require('../services/AuthService');
const { successResponse, errorResponse } = require('../utils/response');

class AdminAuthController {
  static async login(req, res) {
    try {
      const result = await AuthService.adminLogin(req.body);
      successResponse(res, 'Login admin berhasil', result);
    } catch (error) {
      errorResponse(res, error.message, 400);
    }
  }

  static async register(req, res) {
    try {
      const result = await AuthService.adminRegister(req.body);
      successResponse(res, 'Registrasi admin berhasil', result, 201);
    } catch (error) {
      errorResponse(res, error.message, 400);
    }
  }

  static async getProfile(req, res) {
    try {
      const user = await AuthService.getUserProfile(req.user.id);
      
      // Ensure user is admin
      if (user.role !== 'admin') {
        return errorResponse(res, 'Access denied - Admin only', 403);
      }
      
      const userData = {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        profile_image: user.profile_image,
        created_at: user.created_at
      };
      
      successResponse(res, 'Data profil admin berhasil diambil', userData);
    } catch (error) {
      errorResponse(res, error.message, 400);
    }
  }

  static async updateProfile(req, res) {
    try {
      // Ensure user is admin
      if (req.user.role !== 'admin') {
        return errorResponse(res, 'Access denied - Admin only', 403);
      }

      const { username, email } = req.body;
      const profile_image = req.file ? req.file.filename : undefined;
      
      const result = await AuthService.updateProfile(req.user.id, {
        username,
        email,
        profile_image
      });
      
      successResponse(res, 'Profil admin berhasil diperbarui', result);
    } catch (error) {
      errorResponse(res, error.message, 400);
    }
  }
}

module.exports = AdminAuthController;