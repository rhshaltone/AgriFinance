# AgriFinance ML - Quick Start Guide

## 🚀 5-Minute Setup

### Step 1: Install Dependencies (2 min)
```bash
cd /home/immanuel/Documents/AgriFinance/ml
pip install -r requirements.txt
```

### Step 2: Train Models (3 min)
```bash
# Train advanced ensemble models
python train_advanced_model.py

# Train clustering (optional)
python clustering.py train

# Train fraud detector (optional)
python anomaly_detection.py train
```

## 💡 Common Use Cases

### 1. Predict Credit Score
```bash
python predict.py '{
  "farm_size": 10,
  "crop_diversity": 3,
  "average_yield": 8.5,
  "total_loans": 2,
  "repaid_loans": 2,
  "repayment_rate": 100,
  "transaction_count": 45,
  "training_count": 3,
  "advisory_compliance": 85,
  "account_age_months": 24,
  "loan_defaults": 0,
  "ndvi": 0.75,
  "market_price_index": 1.2,
  "demand_score": 8,
  "sacco_member": 1,
  "is_verified": 1,
  "region": "Central",
  "crop_type": "Maize"
}'
```

### 2. Explain Prediction
```bash
python explainability.py '{
  "farmer_data": {
    "farm_size": 10,
    "repayment_rate": 85,
    ...
  },
  "mode": "explain"
}'
```

### 3. Detect Fraud
```bash
python anomaly_detection.py '{
  "farm_size": 10,
  "total_loans": 5,
  "repayment_rate": 100,
  ...
}'
```

### 4. Optimize Loan Amount
```bash
python loan_optimizer.py '{
  "farmer_data": {
    "farm_size": 10,
    "average_yield": 8,
    "repayment_rate": 95,
    ...
  },
  "requested_amount": 5000
}'
```

### 5. Batch Process
```bash
# From JSON array
python batch_predict.py '[
  {"id": "F001", "farm_size": 10, ...},
  {"id": "F002", "farm_size": 15, ...}
]'

# From CSV
python batch_predict.py farmers.csv predictions.csv
```

### 6. Monitor Model Health
```bash
# Last 30 days
python monitoring.py 30

# Dashboard metrics
python dashboard_metrics.py 30
```

## 📊 Understanding Results

### Credit Score Ranges
- **75-100**: Low Risk → Approve with favorable terms
- **50-74**: Medium Risk → Approve with standard terms
- **0-49**: High Risk → Decline or require collateral

### Risk Categories
```
Low Risk:    Green  ✅ (Score ≥ 75)
Medium Risk: Yellow ⚠️  (Score 50-74)
High Risk:   Red    ❌ (Score < 50)
```

## 🔍 Key Features Impact

1. **Repayment Rate** (18% importance)
   - Most critical factor
   - Target: >90%

2. **Account Age** (14% importance)
   - Longer = better
   - Minimum: 6 months

3. **Farm Size** (12% importance)
   - Larger farms = higher capacity
   - Optimal: 5-20 acres

4. **Loan History** (11% importance)
   - Track record matters
   - Zero defaults ideal

5. **Advisory Compliance** (9% importance)
   - Follow recommendations
   - Target: >80%

## 🛠️ Troubleshooting

### Issue: Model files not found
```bash
# Solution: Train models first
python train_advanced_model.py
```

### Issue: Import errors
```bash
# Solution: Install dependencies
pip install -r requirements.txt
```

### Issue: Low credit scores
- Check repayment_rate (should be high)
- Verify account_age_months (>6)
- Ensure no loan_defaults
- Check is_verified = 1

### Issue: Fraud detected
- Review fraud_indicators in response
- Check for data inconsistencies
- Verify all fields accurate

## 📈 Next Steps

1. **Integration**: Connect to your backend
2. **Monitoring**: Set up daily health checks
3. **Retraining**: Schedule monthly model updates
4. **Optimization**: Fine-tune parameters for your data

## 🎯 Performance Tips

- Use batch processing for >10 predictions
- Cache model loading for high-volume
- Monitor drift weekly
- Retrain when R² drops below 0.75

## 📞 Getting Help

- Check README.md for detailed docs
- Review model_metadata_v2.json for stats
- Run monitoring.py for health status
- Check predictions_log.json for history

## 🎉 Success Checklist

- [ ] Dependencies installed
- [ ] Models trained
- [ ] Test prediction works
- [ ] Explainability running
- [ ] Monitoring setup
- [ ] Dashboard accessible

You're all set! 🚀
