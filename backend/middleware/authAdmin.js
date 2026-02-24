/**
 * Admin Authentication Middleware
 * Purpose: Verify JWT tokens and enforce role-based access control
 */

const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

/**
 * Authenticate admin user via JWT
 */
exports.authAdmin = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.ADMIN_JWT_SECRET || 'agrifinance-admin-secret-2024');

    // Check if admin still exists
    const admin = await Admin.findById(decoded.id).select('-password');
    
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Admin user no longer exists.'
      });
    }

    // Check if admin is active
    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Contact system administrator.'
      });
    }

    // Check if account is locked
    if (admin.isAccountLocked()) {
      return res.status(403).json({
        success: false,
        message: 'Your account is temporarily locked due to multiple failed login attempts. Try again later.'
      });
    }

    // Check if password was changed after token was issued
    if (admin.changedPasswordAfter(decoded.iat)) {
      return res.status(401).json({
        success: false,
        message: 'Password recently changed. Please log in again.'
      });
    }

    // Attach admin to request
    req.admin = admin;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token. Please log in again.'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired. Please log in again.'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Authentication error',
      error: error.message
    });
  }
};

/**
 * Check if admin has specific permission
 */
exports.requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!req.admin.permissions[permission]) {
      return res.status(403).json({
        success: false,
        message: `Access denied. You don't have permission to ${permission.replace('can', '').toLowerCase()}`
      });
    }

    next();
  };
};

/**
 * Check if admin has specific role
 */
exports.requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!roles.includes(req.admin.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient role privileges.'
      });
    }

    next();
  };
};

/**
 * Optional auth - attaches admin if token is valid, but doesn't require it
 */
exports.optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.ADMIN_JWT_SECRET || 'agrifinance-admin-secret-2024');
    
    const admin = await Admin.findById(decoded.id).select('-password');
    
    if (admin && admin.isActive && !admin.isAccountLocked()) {
      req.admin = admin;
    }
    
    next();
  } catch (error) {
    // Silently fail for optional auth
    next();
  }
};

/**
 * Generate JWT token for admin
 */
exports.generateToken = (adminId) => {
  return jwt.sign(
    { id: adminId },
    process.env.ADMIN_JWT_SECRET || 'agrifinance-admin-secret-2024',
    { expiresIn: process.env.ADMIN_JWT_EXPIRES_IN || '24h' }
  );
};

/**
 * Get client IP address
 */
exports.getClientIP = (req) => {
  return req.headers['x-forwarded-for']?.split(',')[0].trim() ||
         req.headers['x-real-ip'] ||
         req.connection.remoteAddress ||
         req.socket.remoteAddress ||
         req.connection.socket?.remoteAddress ||
         'unknown';
};
