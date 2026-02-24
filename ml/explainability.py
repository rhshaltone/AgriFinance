"""
Model Explainability using SHAP (SHapley Additive exPlanations)
Provides detailed explanations for individual predictions
"""

import sys
import json
import joblib
import pandas as pd
import numpy as np
import shap
import warnings
import os
warnings.filterwarnings('ignore')

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

class CreditScoreExplainer:
    def __init__(self, model_version='v2'):
        """Initialize explainer with trained model"""
        try:
            # Load model artifacts
            self.model = joblib.load(os.path.join(SCRIPT_DIR, f'credit_scoring_model_{model_version}.pkl'))
            self.scaler = joblib.load(os.path.join(SCRIPT_DIR, f'feature_scaler_{model_version}.pkl'))
            self.label_encoders = joblib.load(os.path.join(SCRIPT_DIR, f'label_encoders_{model_version}.pkl'))
            
            with open(os.path.join(SCRIPT_DIR, 'features.json'), 'r') as f:
                self.features_meta = json.load(f)
            
            # Create feature columns list
            self.feature_columns = (
                self.features_meta['numeric_features'] +
                self.features_meta['binary_features'] +
                [col + '_encoded' for col in self.features_meta['categorical_features']]
            )
            
            # Load training data for background
            df = pd.read_csv(os.path.join(SCRIPT_DIR, 'training_data.csv'))
            
            # Prepare background dataset (sample for speed)
            for col in self.features_meta['categorical_features']:
                df[col + '_encoded'] = self.label_encoders[col].transform(df[col])
            
            X_background = df[self.feature_columns].sample(n=min(100, len(df)), random_state=42)
            self.X_background_scaled = self.scaler.transform(X_background)
            
            # Initialize SHAP explainer
            self.explainer = shap.TreeExplainer(self.model)
            
        except Exception as e:
            raise Exception(f"Failed to initialize explainer: {str(e)}")
    
    def prepare_features(self, farmer_data):
        """Prepare farmer data for prediction"""
        features = {}
        
        # Numeric features
        for feat in self.features_meta['numeric_features']:
            features[feat] = farmer_data.get(feat, 0)
        
        # Binary features
        for feat in self.features_meta['binary_features']:
            features[feat] = int(farmer_data.get(feat, 0))
        
        # Categorical features
        for feat in self.features_meta['categorical_features']:
            value = farmer_data.get(feat, 'Unknown')
            encoder = self.label_encoders[feat]
            if value not in encoder.classes_:
                value = encoder.classes_[0]
            features[feat + '_encoded'] = encoder.transform([value])[0]
        
        # Create feature vector
        feature_vector = [features[col] for col in self.feature_columns]
        return feature_vector, features
    
    def explain_prediction(self, farmer_data, detailed=True):
        """
        Provide detailed explanation for a prediction
        
        Args:
            farmer_data: Dict with farmer features
            detailed: If True, include SHAP values and waterfall data
        
        Returns:
            Dict with explanation
        """
        try:
            # Prepare features
            feature_vector, features_dict = self.prepare_features(farmer_data)
            feature_vector_scaled = self.scaler.transform([feature_vector])
            
            # Make prediction
            credit_score = float(self.model.predict(feature_vector_scaled)[0])
            credit_score = max(0, min(100, credit_score))
            
            # Calculate SHAP values
            shap_values = self.explainer.shap_values(feature_vector_scaled)
            base_value = self.explainer.expected_value
            
            # Get feature contributions
            contributions = []
            for i, col in enumerate(self.feature_columns):
                contributions.append({
                    'feature': col,
                    'value': feature_vector[i],
                    'shap_value': float(shap_values[0][i]),
                    'contribution': float(shap_values[0][i])
                })
            
            # Sort by absolute contribution
            contributions.sort(key=lambda x: abs(x['contribution']), reverse=True)
            
            # Top positive and negative contributors
            positive_factors = [c for c in contributions if c['contribution'] > 0][:5]
            negative_factors = [c for c in contributions if c['contribution'] < 0][:5]
            
            # Risk category
            if credit_score >= 75:
                risk_category = 'low'
                recommendation = 'Approve with favorable terms'
            elif credit_score >= 50:
                risk_category = 'medium'
                recommendation = 'Approve with standard terms'
            else:
                risk_category = 'high'
                recommendation = 'Decline or require collateral'
            
            # Build explanation
            explanation = {
                'success': True,
                'prediction': {
                    'creditScore': round(credit_score, 1),
                    'baselineScore': round(float(base_value), 1),
                    'riskCategory': risk_category,
                    'recommendation': recommendation
                },
                'topPositiveFactors': [
                    {
                        'feature': self._humanize_feature(f['feature']),
                        'value': f['value'],
                        'impact': round(f['contribution'], 2),
                        'impactPercent': round(abs(f['contribution'] / credit_score) * 100, 1)
                    }
                    for f in positive_factors
                ],
                'topNegativeFactors': [
                    {
                        'feature': self._humanize_feature(f['feature']),
                        'value': f['value'],
                        'impact': round(f['contribution'], 2),
                        'impactPercent': round(abs(f['contribution'] / credit_score) * 100, 1)
                    }
                    for f in negative_factors
                ],
                'improvementSuggestions': self._generate_suggestions(negative_factors, features_dict)
            }
            
            if detailed:
                explanation['allContributions'] = [
                    {
                        'feature': self._humanize_feature(c['feature']),
                        'value': c['value'],
                        'shapValue': round(c['shap_value'], 3)
                    }
                    for c in contributions
                ]
            
            return explanation
            
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }
    
    def _humanize_feature(self, feature_name):
        """Convert feature name to human-readable format"""
        humanized = {
            'farm_size': 'Farm Size (acres)',
            'crop_diversity': 'Crop Diversity',
            'average_yield': 'Average Yield',
            'total_loans': 'Total Loans Taken',
            'repaid_loans': 'Repaid Loans',
            'repayment_rate': 'Repayment Rate (%)',
            'transaction_count': 'Transaction Count',
            'training_count': 'Training Sessions Attended',
            'advisory_compliance': 'Advisory Compliance (%)',
            'account_age_months': 'Account Age (months)',
            'loan_defaults': 'Loan Defaults',
            'ndvi': 'Farm Health (NDVI)',
            'market_price_index': 'Market Price Index',
            'demand_score': 'Crop Demand Score',
            'sacco_member': 'SACCO Membership',
            'is_verified': 'Account Verified',
            'region_encoded': 'Region',
            'crop_type_encoded': 'Crop Type'
        }
        return humanized.get(feature_name, feature_name)
    
    def _generate_suggestions(self, negative_factors, features_dict):
        """Generate improvement suggestions based on negative factors"""
        suggestions = []
        
        for factor in negative_factors[:3]:
            feature = factor['feature']
            
            if feature == 'repayment_rate':
                suggestions.append({
                    'area': 'Loan Repayment',
                    'suggestion': 'Improve loan repayment rate by making timely payments',
                    'priority': 'high'
                })
            elif feature == 'loan_defaults':
                suggestions.append({
                    'area': 'Credit History',
                    'suggestion': 'Avoid loan defaults to build better credit history',
                    'priority': 'high'
                })
            elif feature == 'training_count':
                suggestions.append({
                    'area': 'Skills Development',
                    'suggestion': 'Attend more agricultural training sessions',
                    'priority': 'medium'
                })
            elif feature == 'advisory_compliance':
                suggestions.append({
                    'area': 'Advisory Compliance',
                    'suggestion': 'Follow agricultural advisory recommendations more consistently',
                    'priority': 'medium'
                })
            elif feature == 'crop_diversity':
                suggestions.append({
                    'area': 'Farm Diversification',
                    'suggestion': 'Consider diversifying crop portfolio to reduce risk',
                    'priority': 'medium'
                })
            elif feature == 'ndvi':
                suggestions.append({
                    'area': 'Farm Health',
                    'suggestion': 'Improve farm health through better agricultural practices',
                    'priority': 'medium'
                })
            elif feature == 'sacco_member':
                suggestions.append({
                    'area': 'Community Membership',
                    'suggestion': 'Join a SACCO to demonstrate financial responsibility',
                    'priority': 'low'
                })
        
        return suggestions
    
    def compare_scenarios(self, farmer_data, scenarios):
        """
        Compare credit scores under different scenarios
        
        Args:
            farmer_data: Base farmer data
            scenarios: List of dicts with scenario changes
        
        Returns:
            Comparison results
        """
        results = []
        
        # Base scenario
        base_explanation = self.explain_prediction(farmer_data, detailed=False)
        results.append({
            'scenario': 'Current',
            'creditScore': base_explanation['prediction']['creditScore'],
            'riskCategory': base_explanation['prediction']['riskCategory']
        })
        
        # Alternative scenarios
        for scenario in scenarios:
            modified_data = farmer_data.copy()
            modified_data.update(scenario['changes'])
            
            explanation = self.explain_prediction(modified_data, detailed=False)
            results.append({
                'scenario': scenario['name'],
                'creditScore': explanation['prediction']['creditScore'],
                'riskCategory': explanation['prediction']['riskCategory'],
                'improvement': explanation['prediction']['creditScore'] - base_explanation['prediction']['creditScore']
            })
        
        return {
            'success': True,
            'scenarios': results
        }

# CLI interface
if __name__ == '__main__':
    try:
        if len(sys.argv) < 2:
            print(json.dumps({'error': 'No input data provided'}), file=sys.stderr)
            sys.exit(1)
        
        input_data = json.loads(sys.argv[1])
        farmer_data = input_data.get('farmer_data', {})
        mode = input_data.get('mode', 'explain')
        
        explainer = CreditScoreExplainer()
        
        if mode == 'explain':
            result = explainer.explain_prediction(farmer_data, detailed=True)
        elif mode == 'compare':
            scenarios = input_data.get('scenarios', [])
            result = explainer.compare_scenarios(farmer_data, scenarios)
        else:
            result = {'error': f'Unknown mode: {mode}'}
        
        print(json.dumps(result))
        
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
