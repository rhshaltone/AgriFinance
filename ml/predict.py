"""
Make predictions using trained ML model
Called from Node.js backend
"""

import sys
import json
import joblib
import pandas as pd
import numpy as np
import warnings
import os
warnings.filterwarnings('ignore')

# Get the directory where this script is located
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

# Load model artifacts
try:
    model = joblib.load(os.path.join(SCRIPT_DIR, 'credit_scoring_model.pkl'))
    scaler = joblib.load(os.path.join(SCRIPT_DIR, 'feature_scaler.pkl'))
    label_encoders = joblib.load(os.path.join(SCRIPT_DIR, 'label_encoders.pkl'))
    
    with open(os.path.join(SCRIPT_DIR, 'features.json'), 'r') as f:
        features_meta = json.load(f)
except Exception as e:
    print(json.dumps({'error': f'Failed to load model: {str(e)}'}), file=sys.stderr)
    sys.exit(1)

def predict_credit_score(farmer_data):
    """
    Predict credit score for a farmer
    
    Args:
        farmer_data: Dict with farmer features
    
    Returns:
        Dict with prediction results
    """
    try:
        # Prepare features
        features = {}
        
        # Numeric features
        for feat in features_meta['numeric_features']:
            features[feat] = farmer_data.get(feat, 0)
        
        # Binary features
        for feat in features_meta['binary_features']:
            features[feat] = int(farmer_data.get(feat, 0))
        
        # Categorical features (encode)
        for feat in features_meta['categorical_features']:
            value = farmer_data.get(feat, 'Unknown')
            encoder = label_encoders[feat]
            
            # Handle unseen categories
            if value not in encoder.classes_:
                value = encoder.classes_[0]  # Use first class as default
            
            features[feat + '_encoded'] = encoder.transform([value])[0]
        
        # Create feature vector in correct order
        feature_columns = (
            features_meta['numeric_features'] +
            features_meta['binary_features'] +
            [col + '_encoded' for col in features_meta['categorical_features']]
        )
        
        feature_vector = [features[col] for col in feature_columns]
        
        # Scale features
        feature_vector_scaled = scaler.transform([feature_vector])
        
        # Make prediction
        credit_score = float(model.predict(feature_vector_scaled)[0])
        credit_score = max(0, min(100, credit_score))  # Clamp between 0-100
        
        # Determine risk category
        if credit_score >= 75:
            risk_category = 'low'
            recommendation = 'Approve with favorable terms'
        elif credit_score >= 50:
            risk_category = 'medium'
            recommendation = 'Approve with standard terms'
        else:
            risk_category = 'high'
            recommendation = 'Decline or require collateral'
        
        # Get feature importance
        feature_importance = {}
        for i, col in enumerate(feature_columns):
            feature_importance[col] = {
                'value': feature_vector[i],
                'importance': float(model.feature_importances_[i])
            }
        
        # Sort by importance
        top_features = sorted(
            feature_importance.items(),
            key=lambda x: x[1]['importance'],
            reverse=True
        )[:5]
        
        return {
            'success': True,
            'prediction': {
                'creditScore': round(credit_score, 1),
                'riskCategory': risk_category,
                'recommendation': recommendation,
                'confidence': 'high' if credit_score > 60 or credit_score < 40 else 'medium',
                'modelVersion': '1.0.0'
            },
            'topFactors': [
                {
                    'feature': item[0],
                    'value': item[1]['value'],
                    'importance': round(item[1]['importance'] * 100, 1)
                }
                for item in top_features
            ]
        }
        
    except Exception as e:
        return {
            'success': False,
            'error': str(e)
        }

# Main execution
if __name__ == '__main__':
    try:
        # Read input from command line argument or stdin
        if len(sys.argv) > 1:
            # From command line argument
            input_data = sys.argv[1]
        else:
            # From stdin
            input_data = sys.stdin.read()
        
        farmer_data = json.loads(input_data)
        
        # Make prediction
        result = predict_credit_score(farmer_data)
        
        # Output result as JSON
        print(json.dumps(result))
        
    except json.JSONDecodeError as e:
        print(json.dumps({'error': f'Invalid JSON input: {str(e)}'}), file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(json.dumps({'error': f'Prediction failed: {str(e)}'}), file=sys.stderr)
        sys.exit(1)
