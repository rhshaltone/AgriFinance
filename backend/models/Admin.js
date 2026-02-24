/**
 * Admin Model
 * Purpose: Define schema for admin users with role-based access control
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const adminSchema = new mongoose.Schema({
  // Personal Information
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  phoneNumber: String,
  
  // Role-Based Access Control
  role: {
    type: String,
    enum: ['super_admin', 'data_analyst', 'loan_officer', 'sacco_manager', 'system_maintainer'],
    default: 'loan_officer',
    required: true
  },
  
  // Permissions
  permissions: {
    canManageUsers: { type: Boolean, default: false },
    canManageFarmers: { type: Boolean, default: true },
    canApproveLoans: { type: Boolean, default: false },
    canManageSaccos: { type: Boolean, default: false },
    canRetrainAI: { type: Boolean, default: false },
    canViewAnalytics: { type: Boolean, default: true },
    canManageProducts: { type: Boolean, default: false },
    canSendAlerts: { type: Boolean, default: false },
    canManageSystem: { type: Boolean, default: false }
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: Date,
  lastLoginIP: String,
  
  // Security
  twoFactorEnabled: {
    type: Boolean,
    default: false
  },
  twoFactorSecret: String,
  
  // Audit Trail
  loginAttempts: {
    type: Number,
    default: 0
  },
  accountLockedUntil: Date,
  passwordChangedAt: Date,
  
  // Metadata
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes
adminSchema.index({ email: 1 });
adminSchema.index({ role: 1 });
adminSchema.index({ isActive: 1 });

// Hash password before saving
adminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    this.passwordChangedAt = Date.now();
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
adminSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to set permissions based on role
adminSchema.methods.setRolePermissions = function() {
  switch(this.role) {
    case 'super_admin':
      this.permissions = {
        canManageUsers: true,
        canManageFarmers: true,
        canApproveLoans: true,
        canManageSaccos: true,
        canRetrainAI: true,
        canViewAnalytics: true,
        canManageProducts: true,
        canSendAlerts: true,
        canManageSystem: true
      };
      break;
    case 'data_analyst':
      this.permissions = {
        canManageUsers: false,
        canManageFarmers: false,
        canApproveLoans: false,
        canManageSaccos: false,
        canRetrainAI: true,
        canViewAnalytics: true,
        canManageProducts: false,
        canSendAlerts: false,
        canManageSystem: false
      };
      break;
    case 'loan_officer':
      this.permissions = {
        canManageUsers: false,
        canManageFarmers: true,
        canApproveLoans: true,
        canManageSaccos: false,
        canRetrainAI: false,
        canViewAnalytics: true,
        canManageProducts: false,
        canSendAlerts: false,
        canManageSystem: false
      };
      break;
    case 'sacco_manager':
      this.permissions = {
        canManageUsers: false,
        canManageFarmers: true,
        canApproveLoans: false,
        canManageSaccos: true,
        canRetrainAI: false,
        canViewAnalytics: true,
        canManageProducts: false,
        canSendAlerts: true,
        canManageSystem: false
      };
      break;
    case 'system_maintainer':
      this.permissions = {
        canManageUsers: false,
        canManageFarmers: false,
        canApproveLoans: false,
        canManageSaccos: false,
        canRetrainAI: false,
        canViewAnalytics: true,
        canManageProducts: false,
        canSendAlerts: false,
        canManageSystem: true
      };
      break;
  }
};

// Check if password was changed after JWT was issued
adminSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

// Method to handle failed login
adminSchema.methods.handleFailedLogin = async function() {
  this.loginAttempts += 1;
  
  // Lock account after 5 failed attempts
  if (this.loginAttempts >= 5) {
    this.accountLockedUntil = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
  }
  
  await this.save();
};

// Method to handle successful login
adminSchema.methods.handleSuccessfulLogin = async function(ipAddress) {
  this.loginAttempts = 0;
  this.lastLogin = new Date();
  this.lastLoginIP = ipAddress;
  this.accountLockedUntil = undefined;
  await this.save();
};

// Check if account is locked
adminSchema.methods.isAccountLocked = function() {
  return this.accountLockedUntil && this.accountLockedUntil > Date.now();
};

const Admin = mongoose.model('Admin', adminSchema);

module.exports = Admin;
