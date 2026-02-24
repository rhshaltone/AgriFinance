# train_agrifin_assister.py
# AgriFin AI Assister — unified training pipeline
# Run: python train_agrifin_assister.py
# Optional (Colab): pip install -r requirements.txt

import os
import json
import warnings
warnings.filterwarnings("ignore")

import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler, RobustScaler
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor, IsolationForest
from sklearn.metrics import (
    classification_report,
    roc_auc_score,
    accuracy_score,
    mean_absolute_error,
    r2_score,
)
from sklearn.linear_model import LogisticRegression
import xgboost as xgb
import joblib
import shap
import matplotlib.pyplot as plt

np.random.seed(42)

# -------------------------
# 1) Synthetic Data Generation (replace with real data when available)
# -------------------------

def generate_synthetic_data(n: int = 8000, random_state: int = 42) -> pd.DataFrame:
    rng = np.random.default_rng(random_state)
    df = pd.DataFrame()

    df['farmer_id'] = [f"F{100000+i}" for i in range(n)]
    df['age'] = rng.integers(20, 70, n)
    df['gender'] = rng.choice(['M', 'F'], n, p=[0.7, 0.3])
    df['farm_size_acres'] = np.round(rng.exponential(scale=3.0, size=n) + 0.5, 2)
    df['region'] = rng.choice(['Rift', 'Western', 'Central', 'Eastern', 'Coast'], n)
    df['soil_ph'] = np.round(rng.normal(6.5, 0.8, n), 2)
    df['irrigation'] = rng.choice([0, 1], n, p=[0.7, 0.3])
    df['coop_member'] = rng.choice([0, 1], n, p=[0.6, 0.4])

    df['crop'] = rng.choice(['maize', 'beans', 'coffee', 'tea', 'sorghum', 'rice'], n)

    base_yield = {
        'maize': 1500,
        'beans': 800,
        'coffee': 300,
        'tea': 250,
        'sorghum': 1100,
        'rice': 1800,
    }
    df['yield_per_acre'] = df['crop'].map(base_yield) * rng.uniform(0.6, 1.4, n) * (1 + 0.15 * (df['irrigation'])) * (1 + 0.1 * (df['coop_member']))

    market_base = {'maize': 30, 'beans': 45, 'coffee': 200, 'tea': 180, 'sorghum': 28, 'rice': 50}
    df['market_price'] = df['crop'].map(market_base) * rng.uniform(0.8, 1.3, n)

    df['annual_rainfall_mm'] = rng.normal(900, 200, n)
    df['drought_risk'] = np.clip(1 - (df['annual_rainfall_mm'] / 1200), 0, 1)

    df['num_prev_loans'] = rng.poisson(0.8, n)
    df['prev_repayment_rate'] = np.clip(rng.normal(0.7, 0.2, n), 0, 1)
    df['collateral_type'] = rng.choice([0, 1, 2, 3], n, p=[0.6, 0.2, 0.15, 0.05])

    df['estimated_total_yield'] = df['farm_size_acres'] * df['yield_per_acre']  # kg
    df['estimated_income'] = df['estimated_total_yield'] * df['market_price']    # KES

    score = (
        0.3 * (df['estimated_income'] / (df['estimated_income'].max() + 1)) +
        0.25 * df['prev_repayment_rate'] +
        0.15 * (df['coop_member']) +
        0.10 * (df['irrigation']) +
        0.10 * (df['soil_ph'].clip(4.0, 8.5) / 8.5) -
        0.20 * df['drought_risk'] +
        0.05 * (df['collateral_type'] > 0).astype(int)
    )
    score = score + rng.normal(0, 0.05, n)
    df['repayment_probability'] = np.clip(score, 0, 1)
    df['creditworthy'] = (df['repayment_probability'] > 0.6).astype(int)

    # Suspicious flag for anomaly intuition (tiny farm but massive income)
    df['suspicious_flag'] = (((df['estimated_income'] > 500_000) & (df['farm_size_acres'] < 1))).astype(int)
    return df

print("Generating synthetic data...")
df = generate_synthetic_data()
print("Data shape:", df.shape)
print(df.head().to_string(index=False))

# -------------------------
# 2) Preprocessing
# -------------------------
features_for_credit = [
    'age', 'gender', 'farm_size_acres', 'region', 'soil_ph', 'irrigation',
    'coop_member', 'crop', 'annual_rainfall_mm', 'drought_risk',
    'num_prev_loans', 'prev_repayment_rate', 'collateral_type',
    'estimated_total_yield', 'estimated_income', 'market_price'
]

X = df[features_for_credit].copy()
y_credit = df['creditworthy']
y_repayment_prob = df['repayment_probability']
y_yield = df['estimated_total_yield']
y_crop = df['crop']

X_train, X_test, y_credit_train, y_credit_test, y_yield_train, y_yield_test, y_crop_train, y_crop_test = train_test_split(
    X, y_credit, y_yield, y_crop, test_size=0.2, random_state=42, stratify=y_credit
)

numeric_cols = [
    'age', 'farm_size_acres', 'soil_ph', 'annual_rainfall_mm', 'drought_risk',
    'num_prev_loans', 'prev_repayment_rate', 'estimated_total_yield', 'estimated_income', 'market_price'
]
categorical_cols = ['gender', 'region', 'irrigation', 'coop_member', 'crop', 'collateral_type']

preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), numeric_cols),
        ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_cols),
    ],
    remainder='drop'
)

preprocessor.fit(X_train)
os.makedirs("models/agrifin_ai_assister", exist_ok=True)
joblib.dump(preprocessor, "models/agrifin_ai_assister/preprocessor.joblib")
print("Saved preprocessor")

X_train_trans = preprocessor.transform(X_train)
X_test_trans = preprocessor.transform(X_test)

# -------------------------
# 3) Credit Scoring Model (XGBoost)
# -------------------------
print("Training credit model (XGBoost)...")
credit_model = xgb.XGBClassifier(
    n_estimators=220,
    max_depth=6,
    learning_rate=0.1,
    subsample=0.9,
    colsample_bytree=0.9,
    random_state=42,
    eval_metric='logloss'
)
credit_model.fit(X_train_trans, y_credit_train)

proba = credit_model.predict_proba(X_test_trans)[:, 1]
preds = (proba >= 0.5).astype(int)
print("Credit Accuracy:", accuracy_score(y_credit_test, preds))
print("Credit ROC-AUC:", roc_auc_score(y_credit_test, proba))
print(classification_report(y_credit_test, preds))

joblib.dump(credit_model, "models/agrifin_ai_assister/agrifin_credit_model.pkl")
print("Saved credit model")

# -------------------------
# 4) Yield Prediction (RandomForestRegressor)
# -------------------------
print("Training yield model (RandomForestRegressor)...")
yield_model = RandomForestRegressor(n_estimators=160, max_depth=12, random_state=42)
yield_model.fit(X_train_trans, y_yield_train)
yield_pred = yield_model.predict(X_test_trans)
print("Yield MAE:", mean_absolute_error(y_yield_test, yield_pred))
print("Yield R2:", r2_score(y_yield_test, yield_pred))
joblib.dump(yield_model, "models/agrifin_ai_assister/agrifin_yield_model.pkl")
print("Saved yield model")

# -------------------------
# 5) Crop Recommendation (baseline classifier)
# -------------------------
print("Training crop recommender (LogisticRegression baseline)...")
crop_model = LogisticRegression(max_iter=400, multi_class='multinomial')
crop_model.fit(X_train_trans, y_crop_train)
joblib.dump(crop_model, "models/agrifin_ai_assister/agrifin_crop_model.pkl")
print("Saved crop model")

# -------------------------
# 6) Anomaly / Fraud Detection (IsolationForest)
# -------------------------
print("Training anomaly model (IsolationForest)...")
X_iso = X.copy()
X_iso_enc = pd.get_dummies(X_iso, columns=categorical_cols, drop_first=True)
iso_scaler = RobustScaler()
X_iso_scaled = iso_scaler.fit_transform(X_iso_enc.fillna(0))
iso = IsolationForest(n_estimators=220, contamination=0.02, random_state=42)
iso.fit(X_iso_scaled)
joblib.dump(iso, "models/agrifin_ai_assister/agrifin_anomaly_model.joblib")
joblib.dump(iso_scaler, "models/agrifin_ai_assister/iso_scaler.joblib")
with open("models/agrifin_ai_assister/iso_columns.json", "w") as f:
    json.dump(list(X_iso_enc.columns), f)
print("Saved anomaly model, scaler, and columns")

# -------------------------
# 7) Price / Market Trend Baseline (stub)
# -------------------------
print("Creating simple price baseline (moving average stub)...")
# Synthetic monthly price series for maize over 36 months
months = pd.date_range(end=pd.Timestamp.today().normalize(), periods=36, freq='MS')
series = 30 + np.sin(np.linspace(0, 3*np.pi, 36)) * 2 + np.random.normal(0, 0.7, 36)
window = 3
ma = pd.Series(series).rolling(window=window).mean().bfill()
price_baseline = {
    "crop": "maize",
    "method": "moving_average",
    "window": window,
    "last_value": float(ma.iloc[-1]),
    "history": [float(v) for v in ma.tolist()],
    "months": [str(m.date()) for m in months]
}
with open("models/agrifin_ai_assister/price_baseline.json", "w") as f:
    json.dump(price_baseline, f, indent=2)
print("Saved price baseline stub")

# -------------------------
# 8) Explainability (SHAP) for credit model
# -------------------------
print("Computing SHAP values for credit model (sampled)...")
explainer = shap.TreeExplainer(credit_model)
# Sample first 200 rows to keep runtime reasonable
sample = X_train_trans[:200]
# Convert to dense if sparse
try:
    sample_arr = sample.toarray()
except Exception:
    sample_arr = np.array(sample)
shap_values = explainer.shap_values(sample_arr)
shap.summary_plot(shap_values, sample_arr, show=False)
plt.tight_layout()
plt.savefig("models/agrifin_ai_assister/shap_summary.png", dpi=150)
plt.close()
print("Saved SHAP summary plot")

# Save feature names mapping from preprocessor
try:
    ohe = preprocessor.named_transformers_['cat']
    cat_names = list(ohe.get_feature_names_out(categorical_cols))
except Exception:
    cat_names = []
feature_names = numeric_cols + cat_names
with open("models/agrifin_ai_assister/feature_names.json", "w") as f:
    json.dump(feature_names, f)
print("Saved feature names")

# -------------------------
# 9) Manifest
# -------------------------
manifest = {
    "name": "AgriFin AI Assister",
    "models": {
        "credit_model": "agrifin_credit_model.pkl",
        "yield_model": "agrifin_yield_model.pkl",
        "crop_model": "agrifin_crop_model.pkl",
        "anomaly_model": "agrifin_anomaly_model.joblib",
        "iso_scaler": "iso_scaler.joblib",
        "preprocessor": "preprocessor.joblib",
        "feature_names": "feature_names.json",
        "price_baseline": "price_baseline.json",
        "shap_summary": "shap_summary.png"
    }
}
with open("models/agrifin_ai_assister/manifest.json", "w") as f:
    json.dump(manifest, f, indent=2)

print("TRAINING FINISHED. Models saved in ./models/agrifin_ai_assister/")
print(os.listdir("models/agrifin_ai_assister"))
