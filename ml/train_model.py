"""
Train Machine Learning Model for Credit Scoring
Uses RandomForest Regressor to predict credit scores
"""

import pandas as pd
import numpy as np
import json
import joblib
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import warnings
warnings.filterwarnings('ignore')

print("🤖 Training Credit Scoring ML Model...\n")

# Load training data
print("📂 Loading training data...")
df = pd.read_csv('training_data.csv')
print(f"✓ Loaded {len(df)} farmer records")

# Load feature metadata
with open('features.json', 'r') as f:
    features_meta = json.load(f)

# Prepare features
print("\n🔧 Preparing features...")

# Encode categorical features
label_encoders = {}
for col in features_meta['categorical_features']:
    le = LabelEncoder()
    df[col + '_encoded'] = le.fit_transform(df[col])
    label_encoders[col] = le

# Feature list for model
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
print("\n📊 Splitting data...")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
print(f"✓ Training set: {len(X_train)} samples")
print(f"✓ Test set: {len(X_test)} samples")

# Scale features
print("\n⚖️  Scaling features...")
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)
print("✓ Features normalized")

# Train model
print("\n🌲 Training Random Forest model...")
print("   Hyperparameters:")
print("   - n_estimators: 100")
print("   - max_depth: 20")
print("   - min_samples_split: 5")
print("   - random_state: 42")

model = RandomForestRegressor(
    n_estimators=100,
    max_depth=20,
    min_samples_split=5,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=-1,  # Use all CPU cores
    verbose=0
)

model.fit(X_train_scaled, y_train)
print("✓ Model trained!")

# Evaluate model
print("\n📈 Evaluating model...")

# Training set performance
y_train_pred = model.predict(X_train_scaled)
train_mae = mean_absolute_error(y_train, y_train_pred)
train_rmse = np.sqrt(mean_squared_error(y_train, y_train_pred))
train_r2 = r2_score(y_train, y_train_pred)

# Test set performance
y_test_pred = model.predict(X_test_scaled)
test_mae = mean_absolute_error(y_test, y_test_pred)
test_rmse = np.sqrt(mean_squared_error(y_test, y_test_pred))
test_r2 = r2_score(y_test, y_test_pred)

print("\n📊 Performance Metrics:")
print("="*60)
print(f"{'Metric':<30} {'Training':<15} {'Test':<15}")
print("="*60)
print(f"{'Mean Absolute Error':<30} {train_mae:<15.2f} {test_mae:<15.2f}")
print(f"{'Root Mean Squared Error':<30} {train_rmse:<15.2f} {test_rmse:<15.2f}")
print(f"{'R² Score':<30} {train_r2:<15.3f} {test_r2:<15.3f}")
print("="*60)

# Cross-validation
print("\n🔄 Performing 5-fold cross-validation...")
cv_scores = cross_val_score(
    model, X_train_scaled, y_train,
    cv=5, scoring='neg_mean_absolute_error', n_jobs=-1
)
cv_mae = -cv_scores.mean()
cv_std = cv_scores.std()
print(f"✓ CV MAE: {cv_mae:.2f} ± {cv_std:.2f}")

# Feature importance
print("\n🎯 Top 10 Most Important Features:")
feature_importance = pd.DataFrame({
    'feature': feature_columns,
    'importance': model.feature_importances_
}).sort_values('importance', ascending=False)

print("="*60)
for idx, row in feature_importance.head(10).iterrows():
    bar = '█' * int(row['importance'] * 100)
    print(f"{row['feature']:<30} {row['importance']:>6.1%} {bar}")
print("="*60)

# Prediction examples
print("\n🧪 Example Predictions:")
print("="*60)
sample_indices = np.random.choice(len(X_test), 5, replace=False)
for idx in sample_indices:
    actual = y_test.iloc[idx]
    predicted = y_test_pred[idx]
    error = abs(actual - predicted)
    
    if predicted >= 75:
        risk = "LOW"
    elif predicted >= 50:
        risk = "MEDIUM"
    else:
        risk = "HIGH"
    
    print(f"Actual: {actual:>5.1f} | Predicted: {predicted:>5.1f} | Error: {error:>4.1f} | Risk: {risk}")
print("="*60)

# Save model artifacts
print("\n💾 Saving model artifacts...")

# Save model
joblib.dump(model, 'credit_scoring_model.pkl')
print("✓ Saved model: credit_scoring_model.pkl")

# Save scaler
joblib.dump(scaler, 'feature_scaler.pkl')
print("✓ Saved scaler: feature_scaler.pkl")

# Save label encoders
joblib.dump(label_encoders, 'label_encoders.pkl')
print("✓ Saved encoders: label_encoders.pkl")

# Save feature list
with open('model_features.json', 'w') as f:
    json.dump({
        'features': feature_columns,
        'feature_importance': feature_importance.to_dict('records')
    }, f, indent=2)
print("✓ Saved features: model_features.json")

# Save model metadata
metadata = {
    'model_type': 'RandomForestRegressor',
    'n_estimators': 100,
    'training_samples': len(X_train),
    'test_samples': len(X_test),
    'features_count': len(feature_columns),
    'metrics': {
        'test_mae': float(test_mae),
        'test_rmse': float(test_rmse),
        'test_r2': float(test_r2),
        'cv_mae': float(cv_mae),
        'cv_std': float(cv_std)
    },
    'trained_at': pd.Timestamp.now().isoformat(),
    'version': '1.0.0'
}

with open('model_metadata.json', 'w') as f:
    json.dump(metadata, f, indent=2)
print("✓ Saved metadata: model_metadata.json")

print("\n" + "="*60)
print("✅ MODEL TRAINING COMPLETE!")
print("="*60)
print(f"\n📊 Summary:")
print(f"   • Model Type: Random Forest (100 trees)")
print(f"   • Training Accuracy (R²): {train_r2:.1%}")
print(f"   • Test Accuracy (R²): {test_r2:.1%}")
print(f"   • Average Prediction Error: ±{test_mae:.1f} points")
print(f"   • Model Status: {'✅ GOOD' if test_r2 > 0.85 else '⚠️  FAIR' if test_r2 > 0.70 else '❌ POOR'}")

if test_r2 > 0.85:
    print("\n🎉 Excellent! Model is ready for production.")
elif test_r2 > 0.70:
    print("\n✅ Good! Model performance is acceptable.")
else:
    print("\n⚠️  Warning: Consider collecting more data or feature engineering.")

print("\n🎯 Next Steps:")
print("   1. Review feature importance above")
print("   2. Test predictions with test_model.py")
print("   3. Integrate with Node.js backend")
print("\n" + "="*60)
