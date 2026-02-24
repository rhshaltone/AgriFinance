"""
Anomaly Detection for Fraud Prevention
Uses Isolation Forest to detect fraudulent loan applications
"""

import json
import joblib
import pandas as pd
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import warnings
import os
warnings.filterwarnings('ignore')

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

class FraudDetector:
    def __init__(self, contamination=0.05):
        """
        Initialize fraud detector
        
        Args:
            contamination: Expected proportion of anomalies (default 5%)
        """
        self.contamination = contamination
        self.scaler = StandardScaler()
        self.isolation_forest = None
        self.feature_columns = None
        
        with open(os.path.join(SCRIPT_DIR, 'features.json'), 'r') as f:
            self.features_meta = json.load(f)
    
    def train(self, data_file='training_data.csv'):
        """Train anomaly detection model"""
        df = pd.read_csv(os.path.join(SCRIPT_DIR, data_file))
        
        # Select features for anomaly detection
        self.feature_columns = [
            'farm_size', 'crop_diversity', 'average_yield',
            'total_loans', 'repaid_loans', 'repayment_rate',
            'transaction_count', 'training_count', 'advisory_compliance',
            'account_age_months', 'loan_defaults', 'ndvi',
            'market_price_index', 'demand_score'
        ]
        
        X = df[self.feature_columns]
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Train Isolation Forest
        self.isolation_forest = IsolationForest(
            contamination=self.contamination,
            random_state=42,
            n_estimators=100,
            max_samples='auto',
            n_jobs=-1
        )
        
        self.isolation_forest.fit(X_scaled)
        
        # Analyze anomalies in training data
        predictions = self.isolation_forest.predict(X_scaled)
        scores = self.isolation_forest.score_samples(X_scaled)
        
        df['is_anomaly'] = predictions == -1
        df['anomaly_score'] = scores
        
        anomalies = df[df['is_anomaly']]
        
        # Save models
        joblib.dump(self.scaler, os.path.join(SCRIPT_DIR, 'fraud_scaler.pkl'))
        joblib.dump(self.isolation_forest, os.path.join(SCRIPT_DIR, 'fraud_detector.pkl'))
        
        with open(os.path.join(SCRIPT_DIR, 'fraud_detection_config.json'), 'w') as f:
            json.dump({
                'contamination': self.contamination,
                'feature_columns': self.feature_columns,
                'n_estimators': 100,
                'anomalies_detected': len(anomalies),
                'anomaly_percentage': float((len(anomalies) / len(df)) * 100)
            }, f, indent=2)
        
        return {
            'success': True,
            'total_samples': len(df),
            'anomalies_detected': len(anomalies),
            'anomaly_percentage': float((len(anomalies) / len(df)) * 100)
        }
    
    def detect(self, farmer_data, return_score=True):
        """
        Detect if farmer application is potentially fraudulent
        
        Args:
            farmer_data: Dict with farmer features
            return_score: If True, return anomaly score
        
        Returns:
            Dict with detection results
        """
        # Load models if not loaded
        if self.isolation_forest is None:
            self.scaler = joblib.load(os.path.join(SCRIPT_DIR, 'fraud_scaler.pkl'))
            self.isolation_forest = joblib.load(os.path.join(SCRIPT_DIR, 'fraud_detector.pkl'))
            
            with open(os.path.join(SCRIPT_DIR, 'fraud_detection_config.json'), 'r') as f:
                config = json.load(f)
                self.feature_columns = config['feature_columns']
        
        # Prepare features
        features = [farmer_data.get(feat, 0) for feat in self.feature_columns]
        features_scaled = self.scaler.transform([features])
        
        # Predict
        prediction = self.isolation_forest.predict(features_scaled)[0]
        is_fraud = prediction == -1
        
        result = {
            'success': True,
            'is_anomaly': bool(is_fraud),
            'risk_level': 'high' if is_fraud else 'normal'
        }
        
        if return_score:
            score = self.isolation_forest.score_samples(features_scaled)[0]
            result['anomaly_score'] = float(score)
            result['confidence'] = self._calculate_confidence(score)
        
        # Add fraud indicators if anomaly detected
        if is_fraud:
            result['fraud_indicators'] = self._identify_fraud_indicators(farmer_data)
            result['recommendation'] = 'Manual review required - potential fraud detected'
        else:
            result['recommendation'] = 'Application appears legitimate'
        
        return result
    
    def _calculate_confidence(self, score):
        """Calculate confidence level based on anomaly score"""
        # Isolation Forest scores are typically between -0.5 and 0.5
        # Lower scores indicate higher anomaly
        if score < -0.3:
            return 'very_high'
        elif score < -0.1:
            return 'high'
        elif score < 0.1:
            return 'medium'
        else:
            return 'low'
    
    def _identify_fraud_indicators(self, farmer_data):
        """Identify specific indicators that suggest fraud"""
        indicators = []
        
        # Check for suspicious patterns
        if farmer_data.get('repayment_rate', 100) == 100 and farmer_data.get('total_loans', 0) > 5:
            indicators.append({
                'type': 'suspicious_pattern',
                'description': 'Perfect repayment rate with high loan count is unusual',
                'severity': 'medium'
            })
        
        if farmer_data.get('account_age_months', 0) < 3 and farmer_data.get('total_loans', 0) > 2:
            indicators.append({
                'type': 'rapid_activity',
                'description': 'New account with high loan activity',
                'severity': 'high'
            })
        
        if farmer_data.get('training_count', 0) == 0 and farmer_data.get('advisory_compliance', 0) > 80:
            indicators.append({
                'type': 'inconsistent_data',
                'description': 'High compliance without training attendance',
                'severity': 'medium'
            })
        
        if farmer_data.get('ndvi', 0.5) < 0.2 and farmer_data.get('average_yield', 0) > 8:
            indicators.append({
                'type': 'data_mismatch',
                'description': 'Low farm health (NDVI) but high yield reported',
                'severity': 'high'
            })
        
        if farmer_data.get('loan_defaults', 0) > 0 and farmer_data.get('repayment_rate', 0) > 90:
            indicators.append({
                'type': 'conflicting_history',
                'description': 'Loan defaults exist but repayment rate is high',
                'severity': 'medium'
            })
        
        return indicators
    
    def batch_detect(self, farmers_data_list):
        """Detect anomalies in batch"""
        results = []
        
        for farmer_data in farmers_data_list:
            farmer_id = farmer_data.get('id', 'unknown')
            detection = self.detect(farmer_data, return_score=True)
            detection['farmer_id'] = farmer_id
            results.append(detection)
        
        # Summary statistics
        anomalies_count = sum(1 for r in results if r['is_anomaly'])
        
        return {
            'success': True,
            'total_checked': len(results),
            'anomalies_detected': anomalies_count,
            'anomaly_rate': float((anomalies_count / len(results)) * 100) if results else 0,
            'results': results
        }

# CLI interface
if __name__ == '__main__':
    import sys
    
    try:
        detector = FraudDetector()
        
        if len(sys.argv) > 1 and sys.argv[1] == 'train':
            result = detector.train()
            print(json.dumps(result, indent=2))
        else:
            # Detect mode
            if len(sys.argv) < 2:
                print(json.dumps({'error': 'No farmer data provided'}), file=sys.stderr)
                sys.exit(1)
            
            input_data = json.loads(sys.argv[1])
            
            if isinstance(input_data, list):
                result = detector.batch_detect(input_data)
            else:
                result = detector.detect(input_data)
            
            print(json.dumps(result, indent=2))
            
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
