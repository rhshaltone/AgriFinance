# AgriFinance ML Engine - Credit Scoring & Fraud Detection System

## Overview
Hybrid Agri-Credit Intelligence Platform combining credit analytics, agricultural data science, and fraud detection for smallholder farmers in Kenya.

## Core Objectives

1. **Predict Creditworthiness** - Estimate probability of loan repayment
2. **Detect & Prevent Fraud** - Identify anomalies in farmer/agent behavior
3. **Operate in Data-Scarce Rural Environments** - Use synthetic, proxy, and alternative data
4. **Mobile-First & Offline Capable** - Field deployment with low connectivity

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA INGESTION LAYER                      │
├─────────────────────────────────────────────────────────────┤
│  • Mobile Money APIs (M-Pesa, Airtel Money)                 │
│  • Telco Data (Call/SMS patterns, airtime)                  │
│  • Satellite & Remote Sensing (Sentinel-2, NASA)            │
│  • Weather APIs (Meteostat, OpenWeatherMap)                 │
│  • Manual Entry (SMS, CSV, Mobile App)                      │
│  • Field Agent Data Collection (ODK/KoboToolbox)            │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  DATA LAKE & FEATURE STORE                   │
├─────────────────────────────────────────────────────────────┤
│  • PostgreSQL + PostGIS (Geo data)                          │
│  • MongoDB (Unstructured data)                              │
│  • Feast Feature Store (ML features)                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                       MODEL LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  CREDIT SCORING ENGINE         FRAUD DETECTION ENGINE       │
│  ├─ Logistic Regression        ├─ Isolation Forest          │
│  ├─ XGBoost                     ├─ DBSCAN Clustering        │
│  └─ Random Forest               ├─ Autoencoders             │
│                                 └─ Computer Vision (CV)      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                         │
├─────────────────────────────────────────────────────────────┤
│  • Web Dashboard (Credit Officers/Analysts)                 │
│  • Mobile App (Farmer Onboarding)                           │
│  • REST API (FastAPI)                                       │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                GOVERNANCE & AUDIT LAYER                      │
├─────────────────────────────────────────────────────────────┤
│  • MLflow (Model versioning & tracking)                     │
│  • Audit Logs (Timestamped actions)                         │
│  • RBAC (Role-based access control)                         │
│  • Automated Alerts (Anomaly detection)                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Foundation

### A. Farmer & Farm Data

| Category | Example Data | Sources/Methods |
|----------|-------------|-----------------|
| **Demographics** | Age, gender, education, household size | Registration forms, mobile KYC |
| **Farm Location** | GPS coordinates, parcel size | Field agent app, satellite |
| **Crop Type & Cycles** | Main crops, seasonality | Surveys, satellite imagery |
| **Farm Productivity** | Yield estimates, inputs used | Satellite NDVI, rainfall, soil data |
| **Livestock Assets** | Number/type/value | Field survey, mobile photos |
| **Farm History** | Years farming, past loans | Institution data, co-op records |

### B. Behavioral & Digital Footprint Data

| Data Type | Example Features | Sources |
|-----------|-----------------|---------|
| **Mobile Money** | Transaction volume, savings pattern | M-Pesa/Airtel Money APIs |
| **Telecom Data** | Call/SMS frequency, airtime top-ups | Safaricom/Airtel partnership |
| **Social Trust Networks** | References, group memberships | SACCOs, Chamas |
| **Input Purchases** | Seed/fertilizer timing & type | Agro-dealer partnerships |
| **Weather & Remote Sensing** | Rainfall, drought risk, NDVI | NASA, Sentinel-2, Cropin |
| **Market Access** | Distance to market, price volatility | Government/NGO databases |

---

## Model Architecture

### 1. Credit Scoring Engine

**Goal:** Predict Probability of Default (PD)

**Models to Test (80:20 Train-Test Split):**

#### A. Logistic Regression
- **Rationale:** Simple, transparent, best explainability
- **Use Case:** Regulatory compliance, audit requirements
- **Metrics:** AUC-ROC, Precision, Recall, F1-Score

#### B. XGBoost
- **Rationale:** Gradient boosting with self-correction, high accuracy
- **Use Case:** Production model if accuracy > explainability priority
- **Metrics:** AUC-ROC, Feature Importance, SHAP values

#### C. Random Forest
- **Rationale:** Robust ensemble method, handles non-linear relationships
- **Use Case:** Baseline comparison, feature selection
- **Metrics:** AUC-ROC, Feature Importance, Out-of-Bag Error

**Explainability Tools:**
- SHAP (SHapley Additive exPlanations)
- LIME (Local Interpretable Model-agnostic Explanations)

**Label:** Default (1) vs Non-default (0)

---

### 2. Fraud Detection Engine

**Goal:** Identify anomalies in farmer behavior, field officers, loan records

**Techniques:**

#### A. Unsupervised ML
- **Isolation Forest** - Anomaly detection in high-dimensional data
- **DBSCAN** - Density-based clustering for outliers
- **Autoencoders** - Neural network-based anomaly detection

#### B. Behavioral Profiling
- Compare farmer vs group norms (e.g., loan size, input usage)
- Time-series analysis of transaction patterns

#### C. Computer Vision
- Validate uploaded photos (farm plots, inputs)
- Check image metadata (GPS, timestamp) for authenticity

#### D. Geo-Verification
- Cross-check declared farm GPS vs satellite imagery
- Verify plot exists and has active cultivation (NDVI)

#### E. Temporal Consistency
- Compare claimed planting times vs NDVI vegetation signals
- Seasonal pattern matching

**Fraud Scenarios Detected:**
1. Fake farmer registrations
2. Non-existent farms
3. Multiple loans on same parcel
4. Input resale (credit not used for production)
5. Collusion by field agents/lending staff

---

## Institutional Fraud Detection

**Internal Controls:**

| Control Type | Implementation |
|-------------|----------------|
| **Digital Audit Trails** | Timestamped actions per user |
| **Access Control** | Least-privilege RBAC |
| **Dual Verification** | Field officer data validated by satellite |
| **Automated Alerts** | Statistical deviations in approvals |
| **Loan Approval Reasons** | Mandatory justification for approve/reject |
| **Document Access Logs** | Track who viewed farmer private documents |

---

## Data Pipeline

### Ingestion Sources
```python
# Mobile Money (M-Pesa)
mpesa_api → Transactions → Feature: monthly_transaction_volume

# Satellite (Sentinel-2)
sentinel_hub → NDVI → Feature: vegetation_health_score

# Weather (Meteostat)
weather_api → Rainfall → Feature: drought_risk_index

# Telco (Safaricom)
telco_api → Call patterns → Feature: social_network_stability
```

### Feature Engineering
```python
# Example features
features = {
    'farmer_age': int,
    'farm_size_acres': float,
    'years_farming': int,
    'crop_type': categorical,
    'ndvi_avg_last_season': float,
    'rainfall_mm_last_3months': float,
    'mobile_money_balance_avg': float,
    'sacco_membership': bool,
    'distance_to_market_km': float,
    'credit_score_synthetic': float  # Calculated from proxy data
}
```

---

## Evaluation Metrics

| Metric | Purpose | Target |
|--------|---------|--------|
| **AUC-ROC** | Credit model accuracy | > 0.75 |
| **Precision/Recall** | Fraud detection balance | > 0.80 |
| **Feature Explainability** | Regulatory compliance | SHAP top-10 |
| **Farmer Inclusion Rate** | Previously excluded farmers | > 60% |
| **False Positive Rate** | Avoid excluding good farmers | < 15% |
| **Field Verification Cost** | Operational ROI | < $5/farmer |

---

## Technology Stack

| Component | Technology |
|-----------|-----------|
| **Data Storage** | PostgreSQL + PostGIS, MongoDB |
| **Data Pipeline** | Apache Airflow / Prefect |
| **ML Modeling** | Python, scikit-learn, XGBoost, PyTorch |
| **Geospatial** | GeoPandas, Google Earth Engine, Sentinel Hub |
| **Fraud Detection** | PyOD, TensorFlow, Isolation Forest |
| **Mobile Collection** | KoboToolbox, ODK, Flutter |
| **Dashboard** | Streamlit / Superset / React |
| **MLOps** | MLflow, DVC, Feast |
| **API** | FastAPI, PostgreSQL |

---

## Required Partnerships

1. **Telcos:** Safaricom, Airtel (mobile money & call data)
2. **AgriTech:** Cropin, Apollo Agriculture, PowerAgri (satellite feeds)
3. **Financial:** Local SACCOs, MFIs (loan repayment history)
4. **Government:** KALRO, NCPB (soil, weather, farm registration)
5. **Satellite:** Sentinel Hub, Google Earth Engine, Planet Labs

---

## Project Structure

```
ml-engine/
├── data/
│   ├── raw/                    # Raw datasets
│   ├── processed/              # Cleaned data
│   ├── features/               # Feature store
│   └── synthetic/              # Generated synthetic data
├── models/
│   ├── credit_scoring/
│   │   ├── logistic_regression.py
│   │   ├── xgboost_model.py
│   │   └── random_forest.py
│   ├── fraud_detection/
│   │   ├── isolation_forest.py
│   │   ├── autoencoder.py
│   │   └── geo_verification.py
│   └── explainability/
│       ├── shap_explainer.py
│       └── lime_explainer.py
├── api/
│   ├── main.py                 # FastAPI application
│   ├── endpoints/
│   │   ├── credit_score.py
│   │   ├── fraud_check.py
│   │   └── farmer_profile.py
│   └── schemas.py
├── fraud_detection/
│   ├── behavioral_analysis.py
│   ├── image_verification.py
│   ├── geo_validation.py
│   └── agent_monitoring.py
├── utils/
│   ├── data_loader.py
│   ├── feature_engineering.py
│   ├── satellite_api.py
│   ├── mpesa_connector.py
│   └── audit_logger.py
├── notebooks/
│   ├── 01_data_exploration.ipynb
│   ├── 02_feature_engineering.ipynb
│   ├── 03_model_training.ipynb
│   └── 04_fraud_detection_analysis.ipynb
├── config/
│   ├── config.yaml
│   └── secrets.env
├── tests/
│   ├── test_credit_model.py
│   └── test_fraud_detection.py
├── requirements.txt
├── setup.py
└── README.md
```

---

## Quick Start

### 1. Setup Environment
```bash
cd ml-engine
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Configure Secrets
```bash
cp config/secrets.env.example config/secrets.env
# Edit secrets.env with your API keys
```

### 3. Run Data Pipeline
```bash
python utils/data_loader.py
python utils/feature_engineering.py
```

### 4. Train Models
```bash
# Logistic Regression
python models/credit_scoring/logistic_regression.py

# XGBoost
python models/credit_scoring/xgboost_model.py

# Random Forest
python models/credit_scoring/random_forest.py
```

### 5. Start API Server
```bash
uvicorn api.main:app --reload --port 8000
```

### 6. Run Fraud Detection
```bash
python fraud_detection/behavioral_analysis.py
python fraud_detection/geo_validation.py
```

---

## API Endpoints

### Credit Scoring
```bash
POST /api/v1/credit-score
{
  "farmer_id": "F12345",
  "farm_size": 5.0,
  "crop_type": "maize",
  "years_farming": 12,
  ...
}

Response:
{
  "credit_score": 750,
  "probability_default": 0.15,
  "risk_category": "low",
  "top_factors": ["years_farming", "ndvi_score", "mobile_money_balance"]
}
```

### Fraud Detection
```bash
POST /api/v1/fraud-check
{
  "farmer_id": "F12345",
  "application_id": "A67890"
}

Response:
{
  "fraud_score": 0.05,
  "is_suspicious": false,
  "anomalies_detected": [],
  "verification_required": false
}
```

---

## Deployment Checklist

- [ ] Data partnerships established (telcos, satellite)
- [ ] Field agent mobile app deployed
- [ ] Audit logging enabled
- [ ] RBAC configured for all users
- [ ] Model monitoring dashboard live
- [ ] Fraud alert system active
- [ ] Farmer consent management in place
- [ ] Regulatory compliance documented
- [ ] Disaster recovery plan tested
- [ ] User training completed

---

## License
MIT License - See LICENSE file

## Contact
AgriFinance Platform Team
Email: ml-team@agrifinance.co.ke
