/**
 * Cooperative Model
 * Represents farmer cooperatives and SACCOs
 */

const mongoose = require('mongoose');

const cooperativeSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['cooperative', 'sacco', 'farmer_group', 'association'],
    required: true
  },
  
  // Location
  county: {
    type: String,
    required: true
  },
  subCounty: String,
  ward: String,
  physicalAddress: String,
  
  // Contact Information
  contactPerson: {
    name: String,
    title: String,
    phoneNumber: String,
    email: String
  },
  
  // Membership
  totalMembers: {
    type: Number,
    default: 0
  },
  activeMembers: {
    type: Number,
    default: 0
  },
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer'
  }],
  
  // Financial Information
  totalLoansIssued: {
    type: Number,
    default: 0
  },
  totalLoanAmount: {
    type: Number,
    default: 0
  },
  activeLoans: {
    type: Number,
    default: 0
  },
  defaultRate: {
    type: Number, // percentage
    default: 0
  },
  
  // Verification Status
  verified: {
    type: Boolean,
    default: false
  },
  verificationDate: Date,
  verificationDocuments: [{
    documentType: String,
    documentUrl: String,
    uploadedAt: Date
  }],
  
  // Status
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'pending'],
    default: 'pending'
  },
  
  // Partnership Details
  partnerSince: Date,
  partnershipTier: {
    type: String,
    enum: ['bronze', 'silver', 'gold', 'platinum'],
    default: 'bronze'
  },
  
  // Settings
  settings: {
    maxLoanAmount: Number,
    minLoanAmount: Number,
    interestRate: Number,
    loanDuration: Number
  }
}, {
  timestamps: true
});

// Indexes
cooperativeSchema.index({ name: 1 });
cooperativeSchema.index({ county: 1 });
cooperativeSchema.index({ status: 1 });
cooperativeSchema.index({ verified: 1 });

const Cooperative = mongoose.model('Cooperative', cooperativeSchema);

module.exports = Cooperative;
