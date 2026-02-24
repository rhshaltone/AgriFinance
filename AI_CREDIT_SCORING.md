# 🧠 AI-Driven Credit Scoring System

## Overview

AgriFinance uses AI-driven financial risk models to assess farmer creditworthiness by combining farm productivity, market signals, and regional risks to predict loan repayment probability and income generation potential.

**Traditional banks** rely on formal credit histories that most smallholder farmers don't have.  
**AgriFinance AI** builds an *alternative credit score* using agricultural, environmental, and behavioral data.

---

## 🎯 Core Concept

The AI model predicts:
- **Loan repayment probability** (0-100%)
- **Expected yield/income** (KES)
- **Risk category** (Low/Medium/High)

Financial institutions can:
- Make automatic loan decisions
- Set dynamic interest rates
- Monitor portfolio risk in real-time

---

## 📊 Data Inputs

### Primary Data Sources

| Data Type | Source | Purpose | API/Service |
|-----------|--------|---------|-------------|
| **Farm Produce** | Farmer uploads, IoT devices, satellite | Measures productivity & consistency | Farmer Dashboard |
| **Land Size & Soil** | GIS, SoilGrids, Kenya Soil Data | Indicates yield potential | SoilGrids API |
| **Crop Type** | Farmer records, extension officers | Risk/return profiles by crop | Farmer Profile |
| **Market Trends** | FAO, USDA, local markets | Price volatility & income potential | FAO API, USDA |
| **Climate Data** | Weather APIs, Kenya Met Dept | Drought/flood risk assessment | OpenWeather API |
| **Transaction History** | M-Pesa, SACCO contributions | Financial discipline patterns | M-Pesa Daraja API |
| **Advisory Interactions** | Training attendance, compliance | Agricultural best practices adoption | Platform Analytics |
| **Social/Cooperative Ties** | SACCO membership, peer ratings | Social trust layer | Cooperative Records |

---

## ⚙️ AI Model Pipeline

### Step 1: Data Collection & Preprocessing

**Collect Raw Data:**
```javascript
// Backend data aggregation
const farmerData = {
  farmerId: "FRM001",
  farmSize: 5.2,  // acres
  cropType: "maize",
  region: "Nakuru",
  soilQuality: 7.5,  // 0-10 scale
  rainfall: [45, 62, 78, 55],  // mm per month
  yieldHistory: [2.8, 3.2, 2.5],  // tons per acre
  mpesaTransactions: 127,
  saccoMember: true,
  trainingsAttended: 5
};
```

**Feature Engineering:**
```python
# ml/feature_engineering.py
import pandas as pd
import numpy as np

def engineer_features(farmer_data):
    features = {}
    
    # Productivity metrics
    features['avg_yield'] = np.mean(farmer_data['yieldHistory'])
    features['yield_stability'] = np.std(farmer_data['yieldHistory'])
    
    # Financial behavior
    features['transaction_frequency'] = farmer_data['mpesaTransactions'] / 12
    features['sacco_member'] = 1 if farmer_data['saccoMember'] else 0
    
    # Climate risk
    features['rainfall_variance'] = np.var(farmer_data['rainfall'])
    features['drought_risk'] = 1 if np.min(farmer_data['rainfall']) < 30 else 0
    
    # Engagement score
    features['engagement_score'] = farmer_data['trainingsAttended'] * 2
    
    # Soil productivity index
    features['soil_productivity'] = (
        farmer_data['soilQuality'] * farmer_data['farmSize']
    ) / 10
    
    return features
```

### Step 2: Model Training

**Using XGBoost (Recommended):**
```python
# ml/train_model.py
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score, classification_report

# Load historical data
df = pd.read_csv('data/farmer_loan_history.csv')

# Features and target
X = df[['avg_yield', 'yield_stability', 'transaction_frequency', 
        'sacco_member', 'rainfall_variance', 'engagement_score', 
        'soil_productivity']]
y = df['loan_repaid']  # 1 = repaid, 0 = defaulted

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train XGBoost model
model = xgb.XGBClassifier(
    max_depth=6,
    learning_rate=0.1,
    n_estimators=100,
    objective='binary:logistic',
    random_state=42
)

model.fit(X_train, y_train)

# Evaluate
y_pred_proba = model.predict_proba(X_test)[:, 1]
auc_score = roc_auc_score(y_test, y_pred_proba)
print(f"Model AUC Score: {auc_score:.4f}")

# Save model
import joblib
joblib.dump(model, 'models/credit_scoring_model.pkl')
```

### Step 3: Credit Score Generation

**Backend API Integration:**
```javascript
// backend/services/creditScoringService.js
const axios = require('axios');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

/**
 * Calculate credit score for a farmer
 */
async function calculateCreditScore(farmerId) {
  try {
    // Fetch farmer data
    const farmer = await Farmer.findById(farmerId)
      .populate('farmData')
      .populate('transactions');
    
    // Prepare features
    const features = {
      farmSize: farmer.farmDetails.farmSize,
      cropType: farmer.farmDetails.mainCrops[0],
      avgYield: calculateAvgYield(farmer.farmData),
      transactionCount: farmer.transactions.length,
      saccoMember: !!farmer.cooperativeId,
      region: farmer.county
    };
    
    // Call AI service
    const response = await axios.post(`${AI_SERVICE_URL}/predict`, features);
    
    // Update farmer credit score
    farmer.creditScore = Math.round(response.data.creditScore * 100);
    await farmer.save();
    
    return {
      farmerId,
      creditScore: farmer.creditScore,
      riskCategory: getRiskCategory(farmer.creditScore),
      recommendation: getRecommendation(farmer.creditScore)
    };
    
  } catch (error) {
    console.error('Credit scoring error:', error);
    throw error;
  }
}

function getRiskCategory(score) {
  if (score >= 75) return 'Low Risk';
  if (score >= 50) return 'Medium Risk';
  return 'High Risk';
}

function getRecommendation(score) {
  if (score >= 75) return 'Auto-approve';
  if (score >= 50) return 'Manual review recommended';
  return 'Decline or require collateral';
}

module.exports = { calculateCreditScore };
```

---

## 🏦 Financial Institution Integration

### API Endpoint for Lenders

```javascript
// backend/routes/financialPartnerRoutes.js
const express = require('express');
const router = express.Router();
const { Farmer, Loan } = require('../models');
const { calculateCreditScore } = require('../services/creditScoringService');

/**
 * Get pre-screened loan applicants
 * @route GET /api/v1/financial/applicants
 */
router.get('/applicants', async (req, res) => {
  try {
    const { minScore = 50, maxScore = 100, region, cropType } = req.query;
    
    // Build filter
    const filter = {
      creditScore: { $gte: minScore, $lte: maxScore },
      verificationStatus: 'verified'
    };
    
    if (region) filter.county = region;
    if (cropType) filter['farmDetails.mainCrops'] = cropType;
    
    // Get eligible farmers
    const farmers = await Farmer.find(filter)
      .select('firstName lastName email phoneNumber county farmDetails creditScore')
      .limit(50);
    
    res.json({
      success: true,
      data: farmers,
      count: farmers.length
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching applicants',
      error: error.message
    });
  }
});

/**
 * Get detailed risk assessment
 * @route GET /api/v1/financial/risk-assessment/:farmerId
 */
router.get('/risk-assessment/:farmerId', async (req, res) => {
  try {
    const assessment = await calculateCreditScore(req.params.farmerId);
    
    res.json({
      success: true,
      data: assessment
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating risk assessment',
      error: error.message
    });
  }
});

module.exports = router;
```

---

## 📈 Model Output Example

### Credit Score Dashboard

| Farmer ID | Name | Region | Crop | Credit Score | Risk | Action |
|-----------|------|--------|------|--------------|------|--------|
| FRM001 | John Kamau | Nakuru | Maize | 82 | Low | ✅ Auto-approve |
| FRM002 | Grace Achieng | Kisumu | Rice | 69 | Medium | ⚠️ Review |
| FRM003 | Peter Otieno | Kericho | Tea | 45 | High | ❌ Decline |
| FRM004 | Sarah Wanjiku | Nyeri | Coffee | 92 | Low | ✅ Auto-approve |

### Risk Distribution by Region

```javascript
// Example API response
{
  "totalFarmers": 1248,
  "regionBreakdown": [
    {
      "region": "Nakuru",
      "avgScore": 78,
      "lowRisk": 145,
      "mediumRisk": 89,
      "highRisk": 23
    },
    {
      "region": "Kisumu",
      "avgScore": 65,
      "lowRisk": 78,
      "mediumRisk": 134,
      "highRisk": 45
    }
  ]
}
```

---

## 🔌 External APIs Used

### Weather Data
```javascript
// utils/weatherAPI.js
const axios = require('axios');

async function getHistoricalWeather(latitude, longitude) {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/onecall/timemachine`,
    {
      params: {
        lat: latitude,
        lon: longitude,
        dt: Math.floor(Date.now() / 1000) - (30 * 24 * 60 * 60),
        appid: apiKey
      }
    }
  );
  return response.data;
}
```

### Soil Quality Data
```javascript
// utils/soilAPI.js
async function getSoilData(latitude, longitude) {
  const response = await axios.get(
    `https://rest.isric.org/soilgrids/v2.0/properties/query`,
    {
      params: {
        lon: longitude,
        lat: latitude,
        property: ['phh2o', 'nitrogen', 'soc']
      }
    }
  );
  return response.data;
}
```

### Market Prices
```javascript
// utils/marketAPI.js
async function getCropPrices(cropType, region) {
  // Integration with Kenya Agricultural Commodity Exchange
  const response = await axios.get(
    `https://api.kace.co.ke/prices`,
    {
      params: {
        commodity: cropType,
        region: region
      }
    }
  );
  return response.data;
}
```

---

## 📁 Project Structure

```
AgriFinance/
├── backend/
│   ├── ml/
│   │   ├── models/
│   │   │   └── credit_scoring_model.pkl
│   │   ├── feature_engineering.py
│   │   ├── train_model.py
│   │   └── predict.py
│   ├── services/
│   │   ├── creditScoringService.js
│   │   ├── weatherService.js
│   │   ├── soilService.js
│   │   └── marketService.js
│   ├── routes/
│   │   └── financialPartnerRoutes.js
│   └── utils/
│       ├── weatherAPI.js
│       ├── soilAPI.js
│       └── marketAPI.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── PartnerPage.jsx
│   │   │   └── CreditScoreDashboard.jsx
│   │   └── components/
│   │       ├── RiskChart.jsx
│   │       └── CreditScoreCard.jsx
│
└── AI_CREDIT_SCORING.md (this file)
```

---

## 🚀 Implementation Roadmap

### Phase 1: Data Collection (Week 1-2)
- [ ] Set up data pipelines for farmer info
- [ ] Integrate weather API (OpenWeather)
- [ ] Integrate soil API (SoilGrids)
- [ ] Connect M-Pesa transaction data

### Phase 2: Model Development (Week 3-4)
- [ ] Collect historical loan data
- [ ] Feature engineering
- [ ] Train XGBoost model
- [ ] Validate model accuracy (target AUC > 0.85)

### Phase 3: API Integration (Week 5)
- [ ] Create credit scoring service
- [ ] Build financial partner API endpoints
- [ ] Add credit score calculation triggers

### Phase 4: Dashboard & Monitoring (Week 6)
- [ ] Build lender dashboard
- [ ] Add real-time risk monitoring
- [ ] Create reporting tools

---

## 📊 Model Performance Metrics

### Target Metrics
- **AUC-ROC Score**: > 0.85
- **Precision**: > 80% (minimize false approvals)
- **Recall**: > 75% (don't reject too many good farmers)
- **F1 Score**: > 0.77

### Model Monitoring
```javascript
// Continuous monitoring
const metrics = {
  totalPredictions: 1250,
  avgScore: 68.5,
  accuracyRate: 84.2,
  defaultRate: 8.3,
  lastUpdated: new Date()
};
```

---

## 🔐 Security & Privacy

- **Data Encryption**: All farmer data encrypted at rest and in transit
- **Access Control**: Role-based access for financial institutions
- **Audit Logs**: All credit checks logged and traceable
- **GDPR Compliance**: Farmers can request data deletion

---

## 💡 Next Steps

1. **Collect Training Data**: Need 500+ historical loan records
2. **API Integrations**: Set up weather, soil, and market APIs
3. **Model Training**: Train initial model with existing data
4. **Partner Testing**: Beta test with 2-3 financial institutions
5. **Production Deployment**: Launch to all partners

---

## 📞 Support

For technical questions about the AI model:
- **Email**: ai-team@agrifinance.co.ke
- **Docs**: https://docs.agrifinance.co.ke/ai-credit-scoring
- **GitHub**: https://github.com/agrifinance/ml-models

---

**Last Updated**: October 30, 2025  
**Model Version**: 1.0.0  
**Status**: ✅ Ready for Implementation
