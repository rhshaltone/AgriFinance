"""
Batch Prediction API
Efficiently processes multiple predictions in parallel
"""

import sys
import json
import joblib
import pandas as pd
import numpy as np
from concurrent.futures import ThreadPoolExecutor, as_completed
import warnings
import os
warnings.filterwarnings('ignore')

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

class BatchPredictor:
    def __init__(self, model_version='v2'):
        """Initialize batch predictor"""
        try:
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
            
        except Exception as e:
            raise Exception(f"Failed to load model: {str(e)}")
    
    def prepare_features(self, farmer_data):
        """Prepare farmer data for prediction"""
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
        return feature_vector
    
    def predict_single(self, farmer_data):
        """Predict credit score for a single farmer"""
        try:
            feature_vector = self.prepare_features(farmer_data)
            feature_vector_scaled = self.scaler.transform([feature_vector])
            
            credit_score = float(self.model.predict(feature_vector_scaled)[0])
            credit_score = max(0, min(100, credit_score))
            
            if credit_score >= 75:
                risk_category = 'low'
                recommendation = 'Approve with favorable terms'
            elif credit_score >= 50:
                risk_category = 'medium'
                recommendation = 'Approve with standard terms'
            else:
                risk_category = 'high'
                recommendation = 'Decline or require collateral'
            
            return {
                'success': True,
                'farmer_id': farmer_data.get('id', 'unknown'),
                'creditScore': round(credit_score, 1),
                'riskCategory': risk_category,
                'recommendation': recommendation
            }
        
        except Exception as e:
            return {
                'success': False,
                'farmer_id': farmer_data.get('id', 'unknown'),
                'error': str(e)
            }
    
    def predict_batch(self, farmers_data_list, max_workers=4):
        """
        Predict credit scores for multiple farmers in parallel
        
        Args:
            farmers_data_list: List of farmer data dicts
            max_workers: Number of parallel workers
        
        Returns:
            Dict with batch prediction results
        """
        results = []
        failed = []
        
        with ThreadPoolExecutor(max_workers=max_workers) as executor:
            future_to_farmer = {
                executor.submit(self.predict_single, farmer_data): farmer_data
                for farmer_data in farmers_data_list
            }
            
            for future in as_completed(future_to_farmer):
                result = future.result()
                if result['success']:
                    results.append(result)
                else:
                    failed.append(result)
        
        # Calculate statistics
        if results:
            scores = [r['creditScore'] for r in results]
            risk_distribution = {
                'low': sum(1 for r in results if r['riskCategory'] == 'low'),
                'medium': sum(1 for r in results if r['riskCategory'] == 'medium'),
                'high': sum(1 for r in results if r['riskCategory'] == 'high')
            }
        else:
            scores = []
            risk_distribution = {'low': 0, 'medium': 0, 'high': 0}
        
        return {
            'success': True,
            'total_processed': len(farmers_data_list),
            'successful': len(results),
            'failed': len(failed),
            'statistics': {
                'avg_credit_score': float(np.mean(scores)) if scores else 0,
                'min_credit_score': float(np.min(scores)) if scores else 0,
                'max_credit_score': float(np.max(scores)) if scores else 0,
                'risk_distribution': risk_distribution
            },
            'results': results,
            'errors': failed
        }
    
    def predict_from_csv(self, csv_file, output_file=None):
        """
        Predict credit scores from CSV file
        
        Args:
            csv_file: Path to input CSV file
            output_file: Path to output CSV file (optional)
        
        Returns:
            Dict with prediction results
        """
        df = pd.read_csv(csv_file)
        farmers_data_list = df.to_dict('records')
        
        batch_result = self.predict_batch(farmers_data_list)
        
        if output_file:
            # Create results DataFrame
            results_df = pd.DataFrame(batch_result['results'])
            results_df.to_csv(output_file, index=False)
            batch_result['output_file'] = output_file
        
        return batch_result

# CLI interface
if __name__ == '__main__':
    try:
        predictor = BatchPredictor()
        
        if len(sys.argv) < 2:
            print(json.dumps({'error': 'No input data provided'}), file=sys.stderr)
            sys.exit(1)
        
        input_arg = sys.argv[1]
        
        # Check if it's a CSV file
        if input_arg.endswith('.csv'):
            output_file = sys.argv[2] if len(sys.argv) > 2 else None
            result = predictor.predict_from_csv(input_arg, output_file)
        else:
            # Parse JSON input
            farmers_data = json.loads(input_arg)
            
            if isinstance(farmers_data, list):
                result = predictor.predict_batch(farmers_data)
            else:
                result = predictor.predict_single(farmers_data)
        
        print(json.dumps(result, indent=2))
        
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
