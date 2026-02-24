"""
Loan Optimization Engine
Recommends optimal loan amounts based on farmer profile and risk
"""

import json
import joblib
import pandas as pd
import numpy as np
import warnings
import os
warnings.filterwarnings('ignore')

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

class LoanOptimizer:
    def __init__(self, model_version='v2'):
        """Initialize loan optimizer"""
        self.model = joblib.load(os.path.join(SCRIPT_DIR, f'credit_scoring_model_{model_version}.pkl'))
        self.scaler = joblib.load(os.path.join(SCRIPT_DIR, f'feature_scaler_{model_version}.pkl'))
        self.label_encoders = joblib.load(os.path.join(SCRIPT_DIR, f'label_encoders_{model_version}.pkl'))
        
        with open(os.path.join(SCRIPT_DIR, 'features.json'), 'r') as f:
            self.features_meta = json.load(f)
        
        self.feature_columns = (
            self.features_meta['numeric_features'] +
            self.features_meta['binary_features'] +
            [col + '_encoded' for col in self.features_meta['categorical_features']]
        )
        
        # Loan parameters
        self.base_interest_rates = {
            'low': 0.08,      # 8% for low risk
            'medium': 0.12,   # 12% for medium risk
            'high': 0.18      # 18% for high risk
        }
        
        self.max_loan_multipliers = {
            'low': 5.0,       # 5x annual income
            'medium': 3.0,    # 3x annual income
            'high': 1.5       # 1.5x annual income
        }
    
    def predict_credit_score(self, farmer_data):
        """Get credit score for farmer"""
        features = {}
        
        for feat in self.features_meta['numeric_features']:
            features[feat] = farmer_data.get(feat, 0)
        
        for feat in self.features_meta['binary_features']:
            features[feat] = int(farmer_data.get(feat, 0))
        
        for feat in self.features_meta['categorical_features']:
            value = farmer_data.get(feat, 'Unknown')
            encoder = self.label_encoders[feat]
            if value not in encoder.classes_:
                value = encoder.classes_[0]
            features[feat + '_encoded'] = encoder.transform([value])[0]
        
        feature_vector = [features[col] for col in self.feature_columns]
        feature_vector_scaled = self.scaler.transform([feature_vector])
        
        credit_score = float(self.model.predict(feature_vector_scaled)[0])
        credit_score = max(0, min(100, credit_score))
        
        if credit_score >= 75:
            risk_category = 'low'
        elif credit_score >= 50:
            risk_category = 'medium'
        else:
            risk_category = 'high'
        
        return credit_score, risk_category
    
    def calculate_optimal_loan(self, farmer_data, requested_amount=None):
        """
        Calculate optimal loan amount and terms
        
        Args:
            farmer_data: Dict with farmer information
            requested_amount: Optional requested loan amount
        
        Returns:
            Dict with loan recommendations
        """
        # Get credit score
        credit_score, risk_category = self.predict_credit_score(farmer_data)
        
        # Estimate annual income
        farm_size = farmer_data.get('farm_size', 0)
        average_yield = farmer_data.get('average_yield', 0)
        market_price_index = farmer_data.get('market_price_index', 1.0)
        
        # Simplified income estimation
        estimated_annual_income = farm_size * average_yield * market_price_index * 500  # $500 per unit
        
        # Calculate maximum loan
        multiplier = self.max_loan_multipliers[risk_category]
        max_loan_amount = estimated_annual_income * multiplier
        
        # Adjust based on repayment history
        repayment_rate = farmer_data.get('repayment_rate', 0)
        if repayment_rate < 80:
            max_loan_amount *= 0.7  # Reduce by 30%
        elif repayment_rate >= 95:
            max_loan_amount *= 1.1  # Increase by 10%
        
        # Consider existing loans
        total_loans = farmer_data.get('total_loans', 0)
        if total_loans > 3:
            max_loan_amount *= 0.8  # Reduce if many existing loans
        
        # Determine recommended amount
        if requested_amount:
            if requested_amount <= max_loan_amount:
                recommended_amount = requested_amount
                approval_status = 'approved'
            elif requested_amount <= max_loan_amount * 1.2:
                recommended_amount = max_loan_amount
                approval_status = 'approved_with_adjustment'
            else:
                recommended_amount = max_loan_amount
                approval_status = 'declined'
        else:
            # Recommend 60% of maximum as optimal
            recommended_amount = max_loan_amount * 0.6
            approval_status = 'recommended'
        
        # Calculate interest rate
        base_rate = self.base_interest_rates[risk_category]
        
        # Adjust rate based on score within category
        if risk_category == 'low' and credit_score >= 85:
            interest_rate = base_rate * 0.9
        elif risk_category == 'high' and credit_score < 40:
            interest_rate = base_rate * 1.2
        else:
            interest_rate = base_rate
        
        # Calculate loan terms
        loan_terms = self._calculate_loan_terms(
            recommended_amount,
            interest_rate,
            risk_category
        )
        
        return {
            'success': True,
            'credit_score': round(credit_score, 1),
            'risk_category': risk_category,
            'estimated_annual_income': round(estimated_annual_income, 2),
            'max_loan_amount': round(max_loan_amount, 2),
            'recommended_amount': round(recommended_amount, 2),
            'requested_amount': requested_amount,
            'approval_status': approval_status,
            'interest_rate': round(interest_rate * 100, 2),  # As percentage
            'loan_terms': loan_terms,
            'conditions': self._generate_conditions(farmer_data, risk_category)
        }
    
    def _calculate_loan_terms(self, amount, interest_rate, risk_category):
        """Calculate loan payment terms"""
        # Recommended terms based on risk
        terms_months = {
            'low': [12, 24, 36],
            'medium': [12, 18, 24],
            'high': [6, 12]
        }
        
        available_terms = terms_months[risk_category]
        payment_options = []
        
        for months in available_terms:
            # Calculate monthly payment (simple interest)
            total_with_interest = amount * (1 + interest_rate * (months / 12))
            monthly_payment = total_with_interest / months
            
            payment_options.append({
                'duration_months': months,
                'monthly_payment': round(monthly_payment, 2),
                'total_payment': round(total_with_interest, 2),
                'total_interest': round(total_with_interest - amount, 2)
            })
        
        return payment_options
    
    def _generate_conditions(self, farmer_data, risk_category):
        """Generate loan conditions based on profile"""
        conditions = []
        
        if risk_category == 'high':
            conditions.append({
                'type': 'collateral',
                'description': 'Collateral required (farm equipment or land)'
            })
        
        if farmer_data.get('sacco_member', 0) == 0:
            conditions.append({
                'type': 'membership',
                'description': 'SACCO membership required'
            })
        
        if farmer_data.get('is_verified', 0) == 0:
            conditions.append({
                'type': 'verification',
                'description': 'Account verification required'
            })
        
        if farmer_data.get('training_count', 0) < 2:
            conditions.append({
                'type': 'training',
                'description': 'Complete at least one agricultural training session'
            })
        
        return conditions
    
    def compare_loan_options(self, farmer_data, amounts):
        """Compare multiple loan amount options"""
        results = []
        
        for amount in amounts:
            recommendation = self.calculate_optimal_loan(farmer_data, amount)
            results.append({
                'amount': amount,
                'approved': recommendation['approval_status'] in ['approved', 'recommended'],
                'interest_rate': recommendation['interest_rate'],
                'monthly_payment_12m': recommendation['loan_terms'][0]['monthly_payment'] if recommendation['loan_terms'] else 0
            })
        
        return {
            'success': True,
            'comparisons': results,
            'best_option': min(results, key=lambda x: x['monthly_payment_12m']) if results else None
        }

# CLI interface
if __name__ == '__main__':
    import sys
    
    try:
        optimizer = LoanOptimizer()
        
        if len(sys.argv) < 2:
            print(json.dumps({'error': 'No farmer data provided'}), file=sys.stderr)
            sys.exit(1)
        
        input_data = json.loads(sys.argv[1])
        farmer_data = input_data.get('farmer_data', input_data)
        
        if 'compare_amounts' in input_data:
            result = optimizer.compare_loan_options(farmer_data, input_data['compare_amounts'])
        else:
            requested_amount = input_data.get('requested_amount')
            result = optimizer.calculate_optimal_loan(farmer_data, requested_amount)
        
        print(json.dumps(result, indent=2))
        
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
