// FarmData Model
// Purpose: Store farm activities, planting data, and yield records

const mongoose = require('mongoose');

const farmDataSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Farmer',
    required: true,
    index: true
  },
  
  // Planting Information
  cropType: {
    type: String,
    required: true
  },
  cropVariety: String,
  plantingDate: {
    type: Date,
    required: true
  },
  expectedHarvestDate: Date,
  actualHarvestDate: Date,
  
  // Area
  acreagePlanted: {
    type: Number,
    required: true
  },
  
  // Inputs & Costs
  inputs: {
    seeds: {
      quantity: Number,
      cost: Number
    },
    fertilizer: {
      type: String,
      quantity: Number,
      cost: Number
    },
    pesticides: {
      type: String,
      quantity: Number,
      cost: Number
    },
    labor: {
      days: Number,
      cost: Number
    },
    irrigation: {
      type: Boolean,
      cost: Number
    }
  },
  
  totalInvestment: {
    type: Number,
    default: 0
  },
  
  // Yield Data
  expectedYield: {
    quantity: Number, // in kg or tons
    unit: {
      type: String,
      enum: ['kg', 'tons', 'bags'],
      default: 'kg'
    },
    source: {
      type: String,
      enum: ['ai_prediction', 'farmer_estimate', 'historical'],
      default: 'farmer_estimate'
    },
    confidence: Number // 0-100%
  },
  
  actualYield: {
    quantity: Number,
    unit: String,
    quality: {
      type: String,
      enum: ['excellent', 'good', 'fair', 'poor']
    }
  },
  
  // Market Data
  marketPrice: {
    pricePerUnit: Number,
    currency: {
      type: String,
      default: 'KES'
    },
    marketLocation: String
  },
  
  revenue: Number,
  profit: Number,
  
  // Data Source & Verification
  dataSource: {
    type: String,
    enum: ['farmer', 'agent', 'satellite', 'sensor', 'ussd'],
    default: 'farmer'
  },
  
  verified: {
    type: Boolean,
    default: false
  },
  
  verificationNotes: String,
  
  // Satellite/Sensor Data
  ndviData: [{
    date: Date,
    value: Number,
    source: String
  }],
  
  // Season
  season: {
    type: String,
    enum: ['long_rains', 'short_rains', 'dry'],
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  
  // Status
  status: {
    type: String,
    enum: ['planned', 'planted', 'growing', 'harvested', 'sold'],
    default: 'planned'
  }
}, {
  timestamps: true
});

// Indexes
farmDataSchema.index({ farmerId: 1, season: 1, year: -1 });
farmDataSchema.index({ cropType: 1 });
farmDataSchema.index({ status: 1 });
farmDataSchema.index({ plantingDate: -1 });

// Calculate total investment before save
farmDataSchema.pre('save', function(next) {
  if (this.inputs) {
    this.totalInvestment = 
      (this.inputs.seeds?.cost || 0) +
      (this.inputs.fertilizer?.cost || 0) +
      (this.inputs.pesticides?.cost || 0) +
      (this.inputs.labor?.cost || 0) +
      (this.inputs.irrigation?.cost || 0);
  }
  
  // Calculate profit if both revenue and investment exist
  if (this.revenue && this.totalInvestment) {
    this.profit = this.revenue - this.totalInvestment;
  }
  
  next();
});

const FarmData = mongoose.model('FarmData', farmDataSchema);

module.exports = FarmData;
