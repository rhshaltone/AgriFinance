# AgriFin AI Assister unified prediction script
# Usage: python predict.py '{"json_input": ...}'
# Reads single JSON arg from Node PythonShell, outputs one JSON line to stdout

import sys
import json
import os
import warnings
warnings.filterwarnings("ignore")

import numpy as np
import pandas as pd
import joblib

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# Prefer models placed in backend/ml/models; fallback to project-level ml/models
MODEL_DIR_PRIMARY = os.path.join(BASE_DIR, 'models', 'agrifin_ai_assister')
MODEL_DIR_FALLBACK = os.path.abspath(os.path.join(BASE_DIR, '..', '..', 'ml', 'models', 'agrifin_ai_assister'))
MODEL_DIR = MODEL_DIR_PRIMARY if os.path.exists(MODEL_DIR_PRIMARY) else MODEL_DIR_FALLBACK

# Lazy loaders
_preprocessor = None
_credit = None
_yield = None
_crop = None
_iso = None
_iso_scaler = None
_iso_columns = None
_price_baseline = None


def load_artifacts():
    global _preprocessor, _credit, _yield, _crop, _iso, _iso_scaler, _iso_columns, _price_baseline
    if _preprocessor is None:
        _preprocessor = joblib.load(os.path.join(MODEL_DIR, 'preprocessor.joblib'))
    if _credit is None:
        _credit = joblib.load(os.path.join(MODEL_DIR, 'agrifin_credit_model.pkl'))
    if _yield is None:
        _yield = joblib.load(os.path.join(MODEL_DIR, 'agrifin_yield_model.pkl'))
    if _crop is None:
        _crop = joblib.load(os.path.join(MODEL_DIR, 'agrifin_crop_model.pkl'))
    if _iso is None:
        _iso = joblib.load(os.path.join(MODEL_DIR, 'agrifin_anomaly_model.joblib'))
    if _iso_scaler is None:
        _iso_scaler = joblib.load(os.path.join(MODEL_DIR, 'iso_scaler.joblib'))
    if _iso_columns is None:
        try:
            with open(os.path.join(MODEL_DIR, 'iso_columns.json'), 'r') as f:
                _iso_columns = json.load(f)
        except FileNotFoundError:
            _iso_columns = []
    if _price_baseline is None:
        try:
            with open(os.path.join(MODEL_DIR, 'price_baseline.json'), 'r') as f:
                _price_baseline = json.load(f)
        except FileNotFoundError:
            _price_baseline = None


def map_node_input_to_features(d: dict) -> pd.DataFrame:
    """Map Node farmerData to model feature row with safe defaults."""
    # Defaults
    age = d.get('age', 35)
    gender = d.get('gender', 'M')
    farm_size_acres = float(d.get('farm_size', d.get('farm_size_acres', 1.0)) or 1.0)
    region = d.get('region', 'Rift')
    soil_ph = float(d.get('soil_ph', 6.5))
    irrigation = int(d.get('irrigation', 0))
    coop_member = int(d.get('sacco_member', d.get('coop_member', 0)) or 0)
    crop = d.get('crop_type', d.get('crop', 'maize'))
    annual_rainfall_mm = float(d.get('annual_rainfall_mm', 900))
    drought_risk = float(d.get('drought_risk', max(0.0, min(1.0, 1 - (annual_rainfall_mm/1200)))))
    num_prev_loans = int(d.get('total_loans', d.get('num_prev_loans', 0)))
    prev_repayment_rate = float(d.get('repayment_rate', d.get('prev_repayment_rate', 0.7)))
    collateral_type = 1 if int(d.get('is_verified', 0)) == 1 else 0

    # Try to compute yield & income from provided values
    avg_yield = float(d.get('average_yield', 1.0))  # assume kg/acre or a normalized value
    estimated_total_yield = float(d.get('estimated_total_yield', farm_size_acres * avg_yield))
    market_price = float(d.get('market_price', 30.0 * float(d.get('market_price_index', 1.0))))
    estimated_income = float(d.get('estimated_income', estimated_total_yield * market_price))

    row = {
        'age': age,
        'gender': gender,
        'farm_size_acres': farm_size_acres,
        'region': region,
        'soil_ph': soil_ph,
        'irrigation': irrigation,
        'coop_member': coop_member,
        'crop': crop,
        'annual_rainfall_mm': annual_rainfall_mm,
        'drought_risk': drought_risk,
        'num_prev_loans': num_prev_loans,
        'prev_repayment_rate': prev_repayment_rate,
        'collateral_type': collateral_type,
        'estimated_total_yield': estimated_total_yield,
        'estimated_income': estimated_income,
        'market_price': market_price,
    }
    return pd.DataFrame([row])


def anomaly_vector(d: dict) -> np.ndarray:
    """Build vector for IsolationForest using saved iso_columns (one-hot)."""
    # Base numeric mirrors of features
    base = {
        'age': d.get('age', 35),
        'farm_size_acres': d.get('farm_size', d.get('farm_size_acres', 1.0)),
        'soil_ph': d.get('soil_ph', 6.5),
        'annual_rainfall_mm': d.get('annual_rainfall_mm', 900),
        'drought_risk': d.get('drought_risk', 0.25),
        'num_prev_loans': d.get('total_loans', d.get('num_prev_loans', 0)),
        'prev_repayment_rate': d.get('repayment_rate', d.get('prev_repayment_rate', 0.7)),
        'estimated_total_yield': d.get('estimated_total_yield', 1000),
        'estimated_income': d.get('estimated_income', 30000),
        'market_price': d.get('market_price', 30.0),
    }
    # One-hot keys like gender_F, region_Coast, irrigation_1, etc. We'll synthesize minimal set.
    cat_vals = {
        'gender': d.get('gender', 'M'),
        'region': d.get('region', 'Rift'),
        'irrigation': int(d.get('irrigation', 0)),
        'coop_member': int(d.get('sacco_member', d.get('coop_member', 0)) or 0),
        'crop': d.get('crop_type', d.get('crop', 'maize')),
        'collateral_type': 1 if int(d.get('is_verified', 0)) == 1 else 0,
    }
    vec = {c: 0.0 for c in (_iso_columns or [])}
    # Fill numeric direct if present in columns
    for k, v in base.items():
        if k in vec:
            vec[k] = float(v)
    # Simple one-hot: match patterns like gender_F, gender_M etc.
    def set_one_hot(prefix, val):
        key = f"{prefix}_{val}"
        if key in vec:
            vec[key] = 1.0
    set_one_hot('gender', cat_vals['gender'])
    set_one_hot('region', cat_vals['region'])
    set_one_hot('irrigation', cat_vals['irrigation'])
    set_one_hot('coop_member', cat_vals['coop_member'])
    set_one_hot('crop', cat_vals['crop'])
    set_one_hot('collateral_type', cat_vals['collateral_type'])

    X = pd.DataFrame([vec])
    Xs = _iso_scaler.transform(X.fillna(0))
    return Xs


def main():
    try:
        load_artifacts()
        if len(sys.argv) < 2:
            raise ValueError('Missing JSON argument')
        payload = json.loads(sys.argv[1]) if isinstance(sys.argv[1], str) else sys.argv[1]
        if isinstance(payload, dict) and 'farmer' in payload:
            data = payload['farmer']
        else:
            data = payload

        X = map_node_input_to_features(data)
        Xt = _preprocessor.transform(X)

        # Credit
        proba = float(_credit.predict_proba(Xt)[:, 1][0])
        credit_score = int(round(proba * 100))
        risk = 'low' if credit_score >= 75 else ('medium' if credit_score >= 50 else 'high')
        if credit_score >= 75:
            rec = 'Auto-approve - Low risk'
        elif credit_score >= 60:
            rec = 'Approve with standard terms'
        elif credit_score >= 50:
            rec = 'Manual review recommended'
        elif credit_score >= 35:
            rec = 'Approve with higher interest rate'
        else:
            rec = 'Decline or require collateral'

        # Yield
        y_total = float(_yield.predict(Xt)[0])

        # Crop recommendation
        rec_crop = str(_crop.predict(Xt)[0])

        # Anomaly
        try:
            Xiso = anomaly_vector(data)
            anomaly = int(_iso.predict(Xiso)[0] == -1)
        except Exception:
            anomaly = 0

        # Price baseline
        price_info = _price_baseline if _price_baseline else None

        # Simple top factors (placeholder based on values we have)
        top_factors = [
            {"feature": "estimated_income", "value": round(X.iloc[0]['estimated_income'], 2), "importance": 34},
            {"feature": "prev_repayment_rate", "value": round(X.iloc[0]['prev_repayment_rate'], 2), "importance": 22},
            {"feature": "drought_risk", "value": round(X.iloc[0]['drought_risk'], 2), "importance": 18},
            {"feature": "farm_size_acres", "value": round(X.iloc[0]['farm_size_acres'], 2), "importance": 14},
            {"feature": "market_price", "value": round(X.iloc[0]['market_price'], 2), "importance": 12},
        ]

        out = {
            "success": True,
            "prediction": {
                "creditScore": credit_score,
                "riskCategory": risk,
                "recommendation": rec,
                "confidence": round(proba, 3),
                "modelVersion": "agrifin-ai-assister-v1"
            },
            "topFactors": top_factors,
            "yield": {
                "estimatedTotal": y_total
            },
            "crop": {
                "recommended": rec_crop
            },
            "anomaly": {
                "flag": anomaly
            },
            "price": price_info
        }
        print(json.dumps(out))
    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))


if __name__ == '__main__':
    main()
