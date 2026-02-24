# AgriFin AI Assister — Training Pipeline

This folder contains a ready-to-run training pipeline that builds a unified AI system for the AgriFinance platform.

Models trained:
- Credit Scoring (classification, probability)
- Yield Prediction (regression)
- Crop Recommendation (multiclass baseline)
- Anomaly/Fraud Detection (unsupervised)
- Price/Market Trend baseline (simple moving average stub)
- Explainability: SHAP summary for credit model

Artifacts saved under models/agrifin_ai_assister/:
- agrifin_credit_model.pkl
- agrifin_yield_model.pkl
- agrifin_crop_model.pkl
- agrifin_anomaly_model.joblib
- iso_scaler.joblib
- preprocessor.joblib
- feature_names.json
- shap_summary.png
- price_baseline.json (stub)
- manifest.json

## Quickstart

1) Install deps
   pip install -r requirements.txt

2) Run training
   python train_agrifin_assister.py

3) Inspect outputs
   ls models/agrifin_ai_assister

## Replace synthetic with real data
- Open train_agrifin_assister.py
- Replace the synthetic generator with a real DataFrame load, e.g.:
  df = pd.read_csv("/path/to/real_farmers.csv")
- Ensure the features in features_for_credit exist or adjust the list.

## Integrating into backend
- Copy models/agrifin_ai_assister to your backend server.
- Build inference endpoints (Flask/FastAPI) that:
  1) Load preprocessor.joblib
  2) Transform request JSON into DataFrame -> preprocessor.transform
  3) Call the respective model -> return prediction JSON

Example fields expected (subset):
- age (int)
- gender (M/F)
- farm_size_acres (float)
- region (string: e.g., Rift, Western, Central, Eastern, Coast)
- soil_ph (float ~ 4-8.5)
- irrigation (0/1)
- coop_member (0/1)
- crop (maize/beans/coffee/tea/sorghum/rice)
- annual_rainfall_mm (float)
- drought_risk (0-1)
- num_prev_loans (int)
- prev_repayment_rate (0-1)
- collateral_type (0 none, 1 title, 2 equipment, 3 coop guarantee)
- estimated_total_yield (kg)
- estimated_income (KES)
- market_price (KES/kg)

## Notes
- SHAP plotting is precomputed for a sample and saved as shap_summary.png.
- For production, compute SHAP values on-demand per prediction and return top factors.
- The price model is a placeholder; replace with Prophet/ARIMA on real series.
