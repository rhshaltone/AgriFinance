// Farmer Model
// Purpose: Define schema for farmer data including personal info, verification status, and credit score

const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
  // Personal Information
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  firstName: {
    type: String,
    trim: true
  },
  lastName: {
    type: String,
    trim: true
  },
  name: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phoneNumber: {
    type: String
  },
  phone: {
    type: String
  },
  nationalId: String,
  dateOfBirth: Date,
  gender: {
    type: String,
    enum: ['male', 'female', 'other']
  },
  
  // Location
  county: {
    type: String,
    required: true
  },
  subCounty: String,
  ward: String,
  village: String,
  gpsCoordinates: {
    latitude: Number,
    longitude: Number
  },
  
  // Farm Details
  farmDetails: {
    farmSize: Number,
    ownershipType: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    },
    mainCrops: [String],
    irrigationType: String
  },
  farmSize: {
    type: Number, // in acres
    required: true
  },
  cropTypes: [{
    type: String
  }],
  
  // Verification
  verified: {
    type: Boolean,
    default: false
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  verifiedBy: {
    agentId: String,
    agentName: String,
    verificationDate: Date,
    method: {
      type: String,
      enum: ['field_visit', 'satellite', 'document', 'hybrid']
    }
  },
  cooperativeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cooperative'
  },
  
  // Financial
  creditScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 50
  },
  creditScoreHistory: [{
    score: Number,
    calculatedAt: Date,
    factors: {
      yieldScore: Number,
      financialScore: Number,
      engagementScore: Number,
      riskScore: Number
    }
  }],
  riskCategory: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  totalLoansReceived: {
    type: Number,
    default: 0
  },
  totalLoansRepaid: {
    type: Number,
    default: 0
  },
  activeLoans: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Loan'
  }],
  repaymentRate: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  
  // AI Credit Scoring Data
  aiData: {
    yieldHistory: [{
      year: Number,
      season: String,
      crop: String,
      yieldPerAcre: Number,
      totalYield: Number
    }],
    trainingAttendance: {
      total: { type: Number, default: 0 },
      completed: { type: Number, default: 0 }
    },
    advisoryCompliance: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    transactionCount: {
      type: Number,
      default: 0
    },
    lastCreditScoreUpdate: Date
  },
  
  // Account Status
  accountStatus: {
    type: String,
    enum: ['active', 'suspended', 'pending', 'inactive'],
    default: 'pending'
  },
  
  // Metadata
  registrationDate: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for performance
farmerSchema.index({ email: 1 });
farmerSchema.index({ county: 1, ward: 1 });
farmerSchema.index({ verified: 1 });
farmerSchema.index({ creditScore: -1 });

// Update lastUpdated on save
farmerSchema.pre('save', function(next) {
  this.lastUpdated = Date.now();
  next();
});

// Method to calculate profile completeness
farmerSchema.methods.calculateProfileCompleteness = function() {
  // Simple implementation - just return 100 for now
  return 100;
};

const Farmer = mongoose.model('Farmer', farmerSchema);

module.exports = Farmer;
