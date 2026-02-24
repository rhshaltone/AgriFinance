"""
Advanced ML Model Training with Ensemble Methods and Hyperparameter Tuning
Uses XGBoost, LightGBM, CatBoost, and ensemble techniques
"""

import pandas as pd
import numpy as np
import json
import joblib
from datetime import datetime
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestRegressor, VotingRegressor, StackingRegressor
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.linear_model import Ridge
import xgboost as xgb
import lightgbm as lgb
from catboost import CatBoostRegressor
import optuna
from optuna.samplers import TPESampler
import warnings
warnings.filterwarnings('ignore')

print("🚀 Advanced ML Model Training Pipeline\n")
print("="*70)

# Load training data
print("📂 Loading training data...")
df = pd.read_csv('training_data.csv')
print(f"✓ Loaded {len(df)} farmer records")

# Load feature metadata
with open('features.json', 'r') as f:
    features_meta = json.load(f)

# Prepare features
print("\n🔧 Preparing features...")
label_encoders = {}
for col in features_meta['categorical_features']:
    le = LabelEncoder()
    df[col + '_encoded'] = le.fit_transform(df[col])
    label_encoders[col] = le

feature_columns = (
    features_meta['numeric_features'] +
    features_meta['binary_features'] +
    [col + '_encoded' for col in features_meta['categorical_features']]
)

X = df[feature_columns]
y = df[features_meta['target']]

print(f"✓ Features: {len(feature_columns)}")
print(f"✓ Samples: {len(X)}")

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
X_train, X_val, y_train, y_val = train_test_split(
    X_train, y_train, test_size=0.15, random_state=42
)

print(f"\n📊 Data Split:")
print(f"   • Training: {len(X_train)} samples")
print(f"   • Validation: {len(X_val)} samples")
print(f"   • Test: {len(X_test)} samples")

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_val_scaled = scaler.transform(X_val)
X_test_scaled = scaler.transform(X_test)

print("\n" + "="*70)
print("🎯 HYPERPARAMETER OPTIMIZATION WITH OPTUNA")
print("="*70)

# XGBoost Optimization
print("\n🔍 Optimizing XGBoost...")
def objective_xgb(trial):
    params = {
        'n_estimators': trial.suggest_int('n_estimators', 100, 500),
        'max_depth': trial.suggest_int('max_depth', 3, 15),
        'learning_rate': trial.suggest_float('learning_rate', 0.01, 0.3),
        'subsample': trial.suggest_float('subsample', 0.6, 1.0),
        'colsample_bytree': trial.suggest_float('colsample_bytree', 0.6, 1.0),
        'min_child_weight': trial.suggest_int('min_child_weight', 1, 10),
        'random_state': 42,
        'n_jobs': -1
    }
    model = xgb.XGBRegressor(**params)
    model.fit(X_train_scaled, y_train, eval_set=[(X_val_scaled, y_val)], verbose=False)
    y_pred = model.predict(X_val_scaled)
    return mean_absolute_error(y_val, y_pred)

study_xgb = optuna.create_study(direction='minimize', sampler=TPESampler(seed=42))
study_xgb.optimize(objective_xgb, n_trials=50, show_progress_bar=True)
print(f"✓ Best XGBoost MAE: {study_xgb.best_value:.3f}")

# LightGBM Optimization
print("\n🔍 Optimizing LightGBM...")
def objective_lgb(trial):
    params = {
        'n_estimators': trial.suggest_int('n_estimators', 100, 500),
        'max_depth': trial.suggest_int('max_depth', 3, 15),
        'learning_rate': trial.suggest_float('learning_rate', 0.01, 0.3),
        'subsample': trial.suggest_float('subsample', 0.6, 1.0),
        'colsample_bytree': trial.suggest_float('colsample_bytree', 0.6, 1.0),
        'num_leaves': trial.suggest_int('num_leaves', 20, 150),
        'min_child_samples': trial.suggest_int('min_child_samples', 5, 50),
        'random_state': 42,
        'n_jobs': -1,
        'verbose': -1
    }
    model = lgb.LGBMRegressor(**params)
    model.fit(X_train_scaled, y_train, eval_set=[(X_val_scaled, y_val)])
    y_pred = model.predict(X_val_scaled)
    return mean_absolute_error(y_val, y_pred)

study_lgb = optuna.create_study(direction='minimize', sampler=TPESampler(seed=42))
study_lgb.optimize(objective_lgb, n_trials=50, show_progress_bar=True)
print(f"✓ Best LightGBM MAE: {study_lgb.best_value:.3f}")

# CatBoost Optimization
print("\n🔍 Optimizing CatBoost...")
def objective_cat(trial):
    params = {
        'iterations': trial.suggest_int('iterations', 100, 500),
        'depth': trial.suggest_int('depth', 3, 10),
        'learning_rate': trial.suggest_float('learning_rate', 0.01, 0.3),
        'l2_leaf_reg': trial.suggest_float('l2_leaf_reg', 1, 10),
        'random_state': 42,
        'verbose': False
    }
    model = CatBoostRegressor(**params)
    model.fit(X_train_scaled, y_train, eval_set=(X_val_scaled, y_val), verbose=False)
    y_pred = model.predict(X_val_scaled)
    return mean_absolute_error(y_val, y_pred)

study_cat = optuna.create_study(direction='minimize', sampler=TPESampler(seed=42))
study_cat.optimize(objective_cat, n_trials=50, show_progress_bar=True)
print(f"✓ Best CatBoost MAE: {study_cat.best_value:.3f}")

print("\n" + "="*70)
print("🏗️  TRAINING OPTIMIZED MODELS")
print("="*70)

# Train best models
print("\n🌲 Training optimized Random Forest...")
rf_model = RandomForestRegressor(
    n_estimators=200,
    max_depth=20,
    min_samples_split=5,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=-1
)
rf_model.fit(X_train_scaled, y_train)

print("🚀 Training optimized XGBoost...")
xgb_model = xgb.XGBRegressor(**study_xgb.best_params, random_state=42, n_jobs=-1)
xgb_model.fit(X_train_scaled, y_train)

print("💡 Training optimized LightGBM...")
lgb_model = lgb.LGBMRegressor(**study_lgb.best_params, random_state=42, n_jobs=-1, verbose=-1)
lgb_model.fit(X_train_scaled, y_train)

print("🐱 Training optimized CatBoost...")
cat_model = CatBoostRegressor(**study_cat.best_params, random_state=42, verbose=False)
cat_model.fit(X_train_scaled, y_train)

# Ensemble Models
print("\n🎭 Creating Ensemble Models...")

# Voting Ensemble
voting_model = VotingRegressor([
    ('rf', rf_model),
    ('xgb', xgb_model),
    ('lgb', lgb_model),
    ('cat', cat_model)
])
voting_model.fit(X_train_scaled, y_train)
print("✓ Voting Ensemble trained")

# Stacking Ensemble
stacking_model = StackingRegressor(
    estimators=[
        ('rf', rf_model),
        ('xgb', xgb_model),
        ('lgb', lgb_model),
        ('cat', cat_model)
    ],
    final_estimator=Ridge(alpha=1.0),
    cv=5,
    n_jobs=-1
)
stacking_model.fit(X_train_scaled, y_train)
print("✓ Stacking Ensemble trained")

print("\n" + "="*70)
print("📊 MODEL EVALUATION")
print("="*70)

# Evaluate all models
models = {
    'Random Forest': rf_model,
    'XGBoost': xgb_model,
    'LightGBM': lgb_model,
    'CatBoost': cat_model,
    'Voting Ensemble': voting_model,
    'Stacking Ensemble': stacking_model
}

results = []
print(f"\n{'Model':<20} {'MAE':<10} {'RMSE':<10} {'R²':<10}")
print("="*70)

for name, model in models.items():
    y_pred = model.predict(X_test_scaled)
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    results.append({
        'model': name,
        'mae': mae,
        'rmse': rmse,
        'r2': r2
    })
    
    print(f"{name:<20} {mae:<10.3f} {rmse:<10.3f} {r2:<10.3f}")

print("="*70)

# Select best model
best_result = min(results, key=lambda x: x['mae'])
best_model_name = best_result['model']
best_model = models[best_model_name]

print(f"\n🏆 Best Model: {best_model_name}")
print(f"   • MAE: {best_result['mae']:.3f}")
print(f"   • RMSE: {best_result['rmse']:.3f}")
print(f"   • R²: {best_result['r2']:.3f}")

# Save models
print("\n💾 Saving models...")

# Save best model as main model
joblib.dump(best_model, 'credit_scoring_model_v2.pkl')
print(f"✓ Best model saved: credit_scoring_model_v2.pkl")

# Save all models
joblib.dump({
    'random_forest': rf_model,
    'xgboost': xgb_model,
    'lightgbm': lgb_model,
    'catboost': cat_model,
    'voting': voting_model,
    'stacking': stacking_model
}, 'ensemble_models.pkl')
print("✓ All models saved: ensemble_models.pkl")

# Save scaler and encoders
joblib.dump(scaler, 'feature_scaler_v2.pkl')
joblib.dump(label_encoders, 'label_encoders_v2.pkl')
print("✓ Preprocessors saved")

# Save metadata
metadata = {
    'version': '2.0.0',
    'trained_at': datetime.now().isoformat(),
    'best_model': best_model_name,
    'models': results,
    'feature_count': len(feature_columns),
    'training_samples': len(X_train),
    'test_samples': len(X_test),
    'hyperparameter_optimization': {
        'xgboost': study_xgb.best_params,
        'lightgbm': study_lgb.best_params,
        'catboost': study_cat.best_params
    }
}

with open('model_metadata_v2.json', 'w') as f:
    json.dump(metadata, f, indent=2)
print("✓ Metadata saved: model_metadata_v2.json")

print("\n" + "="*70)
print("✅ ADVANCED MODEL TRAINING COMPLETE!")
print("="*70)
print(f"\n📈 Performance Summary:")
print(f"   • Best Model: {best_model_name}")
print(f"   • Accuracy (R²): {best_result['r2']:.1%}")
print(f"   • Avg Error: ±{best_result['mae']:.2f} points")
print(f"   • Improvement over baseline: {((best_result['r2'] - 0.79) / 0.79 * 100):.1f}%")
print("\n🎯 Models ready for production!")
