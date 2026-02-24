/**
 * Transaction Model
 * Tracks all financial transactions (loan disbursements, repayments, etc.)
 */

const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  // Transaction Details
  transactionId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  type: {
    type: String,
    enum: ['disbursement', 'repayment', 'fee', 'penalty', 'refund', 'transfer'],
    required: true,
    index: true
  },
  
  // Parties Involved
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer',
    required: true,
    index: true
  },
  loanId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Loan',
    index: true
  },
  saccoId: String,
  
  // Amount
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'KES'
  },
  
  // Payment Method
  paymentMethod: {
    type: String,
    enum: ['mpesa', 'bank_transfer', 'cash', 'mobile_money', 'card'],
    required: true
  },
  
  // MPesa/Mobile Money Details
  mobileMoneyDetails: {
    transactionCode: String,
    phoneNumber: String,
    provider: String,
    receiptNumber: String
  },
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'reversed', 'cancelled'],
    default: 'pending',
    index: true
  },
  
  // Dates
  initiatedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: Date,
  
  // Descriptions
  description: String,
  notes: String,
  
  // Error Handling
  errorMessage: String,
  retryCount: {
    type: Number,
    default: 0
  },
  
  // Callback/Response
  callbackData: mongoose.Schema.Types.Mixed,
  
  // Metadata
  initiatedBy: {
    userId: String,
    userType: String, // 'farmer', 'admin', 'system'
    ipAddress: String
  }
}, {
  timestamps: true
});

// Indexes
transactionSchema.index({ farmerId: 1, createdAt: -1 });
transactionSchema.index({ loanId: 1, type: 1 });
transactionSchema.index({ status: 1, createdAt: -1 });
transactionSchema.index({ 'mobileMoneyDetails.transactionCode': 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;
