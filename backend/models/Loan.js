// Loan Model
// Purpose: Track loans issued to farmers by SACCOs/banks

const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer',
    required: true,
    index: true
  },
  
  // Loan Details
  loanAmount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'KES'
  },
  interestRate: {
    type: Number, // percentage
    required: true
  },
  duration: {
    value: Number, // number of months
    unit: {
      type: String,
      default: 'months'
    }
  },
  
  // Purpose
  purpose: {
    type: String,
    enum: ['seeds', 'fertilizer', 'equipment', 'labor', 'land_preparation', 'mixed', 'other'],
    required: true
  },
  purposeDescription: String,
  
  // Issuer
  saccoId: {
    type: String,
    required: true
  },
  saccoName: String,
  branchId: String,
  loanOfficer: {
    id: String,
    name: String
  },
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'disbursed', 'active', 'completed', 'defaulted'],
    default: 'pending',
    index: true
  },
  
  // Dates
  applicationDate: {
    type: Date,
    default: Date.now
  },
  approvalDate: Date,
  disbursementDate: Date,
  dueDate: Date,
  completionDate: Date,
  
  // Repayment
  repaymentSchedule: [{
    installmentNumber: Number,
    dueDate: Date,
    amount: Number,
    paidAmount: Number,
    paidDate: Date,
    status: {
      type: String,
      enum: ['pending', 'paid', 'overdue', 'partial']
    }
  }],
  
  totalRepaid: {
    type: Number,
    default: 0
  },
  
  outstandingBalance: Number,
  
  // Risk Assessment
  riskScore: {
    type: Number,
    min: 0,
    max: 100
  },
  aiRecommendation: {
    approve: Boolean,
    confidence: Number,
    reasons: [String],
    generatedAt: Date
  },
  
  // Collateral
  collateral: {
    type: {
      type: String,
      enum: ['land', 'equipment', 'harvest', 'guarantee', 'none']
    },
    description: String,
    estimatedValue: Number
  },
  
  // Decision Notes
  approvalNotes: String,
  rejectionReason: String,
  
  // Linked Farm Data
  linkedFarmData: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FarmData'
  }],
  
  // Alerts
  alerts: [{
    type: {
      type: String,
      enum: ['overdue', 'risk', 'default_warning', 'payment_received']
    },
    message: String,
    date: Date,
    acknowledged: Boolean
  }]
}, {
  timestamps: true
});

// Indexes
loanSchema.index({ farmerId: 1, status: 1 });
loanSchema.index({ saccoId: 1, status: 1 });
loanSchema.index({ applicationDate: -1 });
loanSchema.index({ dueDate: 1 });

// Calculate outstanding balance before save
loanSchema.pre('save', function(next) {
  if (this.loanAmount && this.totalRepaid !== undefined) {
    const totalInterest = (this.loanAmount * this.interestRate / 100);
    const totalAmount = this.loanAmount + totalInterest;
    this.outstandingBalance = totalAmount - this.totalRepaid;
  }
  next();
});

const Loan = mongoose.model('Loan', loanSchema);

module.exports = Loan;
