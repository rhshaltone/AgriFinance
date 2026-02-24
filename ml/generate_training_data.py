"""
Generate Synthetic Training Data for Credit Scoring Model
Creates realistic farmer data based on AgriFinance credit scoring rules
"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import json

# Set random seed for reproducibility
np.random.seed(42)

# Number of synthetic farmers to generate
NUM_FARMERS = 5000

print(f"🌾 Generating {NUM_FARMERS} synthetic farmer records...")

def generate_farmer_data():
    """Generate synthetic farmer data"""
    
    farmers = []
    
    regions = ['Nakuru', 'Nairobi', 'Eldoret', 'Mombasa', 'Kisumu', 'Meru', 'Kitale']
    crop_types = ['maize', 'beans', 'wheat', 'potatoes', 'rice', 'tea', 'coffee']
    
    for i in range(NUM_FARMERS):
        # Basic demographics
        region = np.random.choice(regions)
        crop_type = np.random.choice(crop_types)
        
        # Farm characteristics
        farm_size = np.random.exponential(5) + 0.5  # Most farmers have small farms
        farm_size = min(farm_size, 50)  # Cap at 50 acres
        
        # Crop diversity (0-5 different crops)
        crop_diversity = np.random.poisson(1.5)
        crop_diversity = min(crop_diversity, 5)
        
        # Yield history (tonnes per acre)
        base_yield = {
            'maize': 2.0, 'beans': 1.2, 'wheat': 1.8,
            'potatoes': 7.0, 'rice': 3.0, 'tea': 1.5, 'coffee': 1.0
        }
        
        avg_yield = base_yield[crop_type] * (0.7 + np.random.random() * 0.6)  # 70-130% of base
        yield_history = [avg_yield * (0.9 + np.random.random() * 0.2) for _ in range(3)]
        
        # Financial behavior
        total_loans = np.random.poisson(3)  # Average 3 loans
        repaid_loans = int(total_loans * (0.6 + np.random.random() * 0.4))  # 60-100% repaid
        repayment_rate = repaid_loans / total_loans if total_loans > 0 else 1.0
        
        # Transaction history
        transaction_count = np.random.poisson(20)  # Average 20 transactions
        
        # SACCO membership (correlated with good financial behavior)
        sacco_member = np.random.random() < (0.3 + repayment_rate * 0.3)
        
        # Training attendance (correlated with education and success)
        training_count = np.random.poisson(5)
        training_count = min(training_count, 20)
        
        # Advisory compliance (following agricultural advice)
        advisory_compliance = np.random.beta(3, 2)  # Skewed toward compliance
        
        # Account age (months)
        account_age = np.random.exponential(12)  # Average 12 months
        account_age = min(account_age, 60)  # Cap at 5 years
        
        # Verification status (more likely for established farmers)
        is_verified = np.random.random() < (0.3 + (account_age / 60) * 0.5)
        
        # Loan defaults (inversely correlated with good behavior)
        loan_defaults = 0
        if repayment_rate < 0.8 and np.random.random() < 0.3:
            loan_defaults = np.random.randint(1, 3)
        
        # NDVI (crop health) - correlated with yield
        ndvi = 0.3 + (avg_yield / 3) * 0.4 + np.random.normal(0, 0.1)
        ndvi = max(0.2, min(0.9, ndvi))  # Clamp between 0.2 and 0.9
        
        # Market price multiplier (affects expected revenue)
        market_price_index = 0.8 + np.random.random() * 0.4  # 80-120% of base
        
        # Regional demand
        demand_score = np.random.choice([0.5, 0.75, 1.0], p=[0.2, 0.5, 0.3])  # low, medium, high
        
        # Calculate "true" credit score using domain knowledge
        # This simulates what a good farmer profile looks like
        
        # Farm productivity component
        farm_score = (
            min(farm_size / 20, 1.0) * 20 +  # Farm size
            (avg_yield / 3) * 30 +  # Yield performance
            crop_diversity * 2  # Diversity
        )
        
        # Financial behavior component
        financial_score = (
            repayment_rate * 40 +  # Repayment history
            min(transaction_count / 50, 1.0) * 25 +  # Transaction activity
            (15 if sacco_member else 0) +  # SACCO membership
            (20 if loan_defaults == 0 else -10)  # No defaults
        )
        
        # Engagement component
        engagement_score = (
            min(training_count / 20, 1.0) * 50 +  # Training attendance
            advisory_compliance * 50  # Advisory compliance
        )
        
        # Risk factors component
        risk_score = (
            (30 if is_verified else 0) +  # Verification
            min(account_age / 60, 1.0) * 20 +  # Account age
            (30 if loan_defaults == 0 else 0)  # No defaults
        )
        
        # Market factors
        market_score = (
            ndvi * 50 +  # Crop health
            demand_score * 20 +  # Market demand
            market_price_index * 30  # Price conditions
        )
        
        # Weighted final score
        credit_score = (
            farm_score * 0.25 +
            financial_score * 0.30 +
            engagement_score * 0.15 +
            risk_score * 0.15 +
            market_score * 0.15
        )
        
        # Add some noise and clamp
        credit_score = credit_score + np.random.normal(0, 5)
        credit_score = max(20, min(100, credit_score))
        
        # Risk category
        if credit_score >= 75:
            risk_category = 'low'
        elif credit_score >= 50:
            risk_category = 'medium'
        else:
            risk_category = 'high'
        
        # Loan outcome (for validation)
        # Higher credit scores = lower default probability
        default_prob = 1 - (credit_score / 100) * 0.95
        loan_defaulted = np.random.random() < default_prob
        
        farmer = {
            # Features for ML model
            'farm_size': round(farm_size, 2),
            'crop_diversity': crop_diversity,
            'average_yield': round(avg_yield, 2),
            'total_loans': total_loans,
            'repaid_loans': repaid_loans,
            'repayment_rate': round(repayment_rate, 3),
            'transaction_count': transaction_count,
            'sacco_member': int(sacco_member),
            'training_count': training_count,
            'advisory_compliance': round(advisory_compliance, 3),
            'account_age_months': round(account_age, 1),
            'is_verified': int(is_verified),
            'loan_defaults': loan_defaults,
            'ndvi': round(ndvi, 3),
            'market_price_index': round(market_price_index, 3),
            'demand_score': demand_score,
            'region': region,
            'crop_type': crop_type,
            
            # Target variable
            'credit_score': round(credit_score, 1),
            'risk_category': risk_category,
            
            # Validation data
            'loan_defaulted': int(loan_defaulted)
        }
        
        farmers.append(farmer)
    
    return pd.DataFrame(farmers)

# Generate data
print("Generating farmer profiles...")
df = generate_farmer_data()

# Display statistics
print("\n📊 Dataset Statistics:")
print(f"Total records: {len(df)}")
print(f"\nCredit Score Distribution:")
print(df['credit_score'].describe())
print(f"\nRisk Categories:")
print(df['risk_category'].value_counts())
print(f"\nLoan Default Rate: {df['loan_defaulted'].mean():.1%}")

# Save to CSV
csv_path = 'training_data.csv'
df.to_csv(csv_path, index=False)
print(f"\n✅ Saved training data to: {csv_path}")

# Save feature info
features = {
    'numeric_features': [
        'farm_size', 'crop_diversity', 'average_yield', 'total_loans',
        'repaid_loans', 'repayment_rate', 'transaction_count', 'training_count',
        'advisory_compliance', 'account_age_months', 'loan_defaults',
        'ndvi', 'market_price_index', 'demand_score'
    ],
    'binary_features': ['sacco_member', 'is_verified'],
    'categorical_features': ['region', 'crop_type'],
    'target': 'credit_score',
    'target_categories': 'risk_category'
}

with open('features.json', 'w') as f:
    json.dump(features, f, indent=2)

print(f"✅ Saved feature metadata to: features.json")

print("\n🎯 Next Step: Run train_model.py to train the ML model")
