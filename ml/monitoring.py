"""
Model Monitoring and Drift Detection
Tracks model performance and detects data/concept drift
"""

import json
import joblib
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from scipy import stats
import warnings
import os
warnings.filterwarnings('ignore')

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

class ModelMonitor:
    def __init__(self, model_version='v2'):
        """Initialize model monitor"""
        self.model_version = model_version
        self.model = joblib.load(os.path.join(SCRIPT_DIR, f'credit_scoring_model_{model_version}.pkl'))
        self.scaler = joblib.load(os.path.join(SCRIPT_DIR, f'feature_scaler_{model_version}.pkl'))
        self.label_encoders = joblib.load(os.path.join(SCRIPT_DIR, f'label_encoders_{model_version}.pkl'))
        
        with open(os.path.join(SCRIPT_DIR, 'features.json'), 'r') as f:
            self.features_meta = json.load(f)
        
        # Load training data statistics
        df = pd.read_csv(os.path.join(SCRIPT_DIR, 'training_data.csv'))
        for col in self.features_meta['categorical_features']:
            df[col + '_encoded'] = self.label_encoders[col].transform(df[col])
        
        self.feature_columns = (
            self.features_meta['numeric_features'] +
            self.features_meta['binary_features'] +
            [col + '_encoded' for col in self.features_meta['categorical_features']]
        )
        
        self.training_stats = {
            'mean': df[self.feature_columns].mean().to_dict(),
            'std': df[self.feature_columns].std().to_dict(),
            'min': df[self.feature_columns].min().to_dict(),
            'max': df[self.feature_columns].max().to_dict()
        }
        
        self.predictions_log = []
    
    def log_prediction(self, farmer_data, prediction, actual_score=None):
        """Log a prediction for monitoring"""
        log_entry = {
            'timestamp': datetime.now().isoformat(),
            'farmer_data': farmer_data,
            'prediction': prediction,
            'actual_score': actual_score
        }
        self.predictions_log.append(log_entry)
        
        # Save to file
        log_file = os.path.join(SCRIPT_DIR, 'predictions_log.json')
        try:
            with open(log_file, 'r') as f:
                existing_logs = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            existing_logs = []
        
        existing_logs.append(log_entry)
        
        with open(log_file, 'w') as f:
            json.dump(existing_logs, f)
    
    def detect_data_drift(self, recent_data_df, threshold=0.05):
        """
        Detect data drift using statistical tests
        
        Args:
            recent_data_df: DataFrame with recent predictions
            threshold: P-value threshold for drift detection
        
        Returns:
            Dict with drift detection results
        """
        drift_results = {
            'has_drift': False,
            'drifted_features': [],
            'drift_scores': {}
        }
        
        for col in self.feature_columns:
            if col not in recent_data_df.columns:
                continue
            
            # Get training and recent distributions
            train_mean = self.training_stats['mean'][col]
            train_std = self.training_stats['std'][col]
            
            recent_values = recent_data_df[col].dropna()
            if len(recent_values) == 0:
                continue
            
            # Perform Kolmogorov-Smirnov test
            # Generate sample from training distribution
            train_sample = np.random.normal(train_mean, train_std, len(recent_values))
            ks_statistic, p_value = stats.ks_2samp(train_sample, recent_values)
            
            drift_results['drift_scores'][col] = {
                'ks_statistic': float(ks_statistic),
                'p_value': float(p_value),
                'has_drift': p_value < threshold
            }
            
            if p_value < threshold:
                drift_results['has_drift'] = True
                drift_results['drifted_features'].append({
                    'feature': col,
                    'ks_statistic': float(ks_statistic),
                    'p_value': float(p_value),
                    'train_mean': float(train_mean),
                    'recent_mean': float(recent_values.mean()),
                    'change_percent': float(((recent_values.mean() - train_mean) / train_mean) * 100)
                })
        
        return drift_results
    
    def detect_concept_drift(self, recent_predictions, recent_actuals):
        """
        Detect concept drift by comparing prediction accuracy
        
        Args:
            recent_predictions: List of recent predictions
            recent_actuals: List of actual outcomes
        
        Returns:
            Dict with concept drift analysis
        """
        if len(recent_predictions) < 10:
            return {
                'has_drift': False,
                'message': 'Insufficient data for concept drift detection'
            }
        
        # Calculate recent performance
        mae = mean_absolute_error(recent_actuals, recent_predictions)
        rmse = np.sqrt(mean_squared_error(recent_actuals, recent_predictions))
        r2 = r2_score(recent_actuals, recent_predictions)
        
        # Load baseline performance
        with open(os.path.join(SCRIPT_DIR, f'model_metadata_{self.model_version}.json'), 'r') as f:
            metadata = json.load(f)
        
        baseline_mae = metadata['metrics']['test_mae']
        baseline_rmse = metadata['metrics']['test_rmse']
        baseline_r2 = metadata['metrics']['test_r2']
        
        # Check for significant degradation (>20% worse)
        mae_degradation = ((mae - baseline_mae) / baseline_mae) * 100
        r2_degradation = ((baseline_r2 - r2) / baseline_r2) * 100
        
        has_drift = mae_degradation > 20 or r2_degradation > 20
        
        return {
            'has_drift': has_drift,
            'current_performance': {
                'mae': float(mae),
                'rmse': float(rmse),
                'r2': float(r2)
            },
            'baseline_performance': {
                'mae': float(baseline_mae),
                'rmse': float(baseline_rmse),
                'r2': float(baseline_r2)
            },
            'degradation': {
                'mae_percent': float(mae_degradation),
                'r2_percent': float(r2_degradation)
            },
            'recommendation': 'Retrain model' if has_drift else 'Model performing well'
        }
    
    def analyze_prediction_distribution(self, recent_predictions):
        """Analyze distribution of recent predictions"""
        predictions = np.array(recent_predictions)
        
        return {
            'count': len(predictions),
            'mean': float(predictions.mean()),
            'std': float(predictions.std()),
            'min': float(predictions.min()),
            'max': float(predictions.max()),
            'percentiles': {
                '25': float(np.percentile(predictions, 25)),
                '50': float(np.percentile(predictions, 50)),
                '75': float(np.percentile(predictions, 75)),
                '90': float(np.percentile(predictions, 90))
            },
            'risk_distribution': {
                'low': int(np.sum(predictions >= 75)),
                'medium': int(np.sum((predictions >= 50) & (predictions < 75))),
                'high': int(np.sum(predictions < 50))
            }
        }
    
    def generate_monitoring_report(self, days=30):
        """Generate comprehensive monitoring report"""
        log_file = os.path.join(SCRIPT_DIR, 'predictions_log.json')
        
        try:
            with open(log_file, 'r') as f:
                logs = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            return {
                'error': 'No prediction logs found',
                'recommendation': 'Start logging predictions'
            }
        
        # Filter recent logs
        cutoff_date = datetime.now() - timedelta(days=days)
        recent_logs = [
            log for log in logs
            if datetime.fromisoformat(log['timestamp']) > cutoff_date
        ]
        
        if len(recent_logs) == 0:
            return {
                'error': f'No predictions in the last {days} days',
                'total_predictions': len(logs)
            }
        
        # Extract predictions and actuals
        predictions = [log['prediction'] for log in recent_logs]
        actuals = [log['actual_score'] for log in recent_logs if log.get('actual_score') is not None]
        
        # Prediction distribution
        dist_analysis = self.analyze_prediction_distribution(predictions)
        
        # Concept drift (if actuals available)
        concept_drift = None
        if len(actuals) >= 10:
            matched_predictions = [
                log['prediction'] for log in recent_logs 
                if log.get('actual_score') is not None
            ]
            concept_drift = self.detect_concept_drift(matched_predictions, actuals)
        
        # Feature drift
        # Reconstruct feature data from logs
        feature_data = []
        for log in recent_logs:
            features = {}
            for feat in self.feature_columns:
                features[feat] = log['farmer_data'].get(feat, 0)
            feature_data.append(features)
        
        recent_df = pd.DataFrame(feature_data)
        data_drift = self.detect_data_drift(recent_df)
        
        return {
            'report_period_days': days,
            'total_predictions': len(recent_logs),
            'prediction_distribution': dist_analysis,
            'data_drift': data_drift,
            'concept_drift': concept_drift,
            'model_version': self.model_version,
            'generated_at': datetime.now().isoformat(),
            'health_status': self._determine_health_status(data_drift, concept_drift)
        }
    
    def _determine_health_status(self, data_drift, concept_drift):
        """Determine overall model health status"""
        if concept_drift and concept_drift.get('has_drift'):
            return {
                'status': 'critical',
                'message': 'Concept drift detected - model retraining required',
                'priority': 'high'
            }
        elif data_drift.get('has_drift'):
            return {
                'status': 'warning',
                'message': f"Data drift detected in {len(data_drift['drifted_features'])} features",
                'priority': 'medium'
            }
        else:
            return {
                'status': 'healthy',
                'message': 'Model performing within expected parameters',
                'priority': 'low'
            }

# CLI interface
if __name__ == '__main__':
    import sys
    
    try:
        monitor = ModelMonitor()
        
        if len(sys.argv) > 1:
            days = int(sys.argv[1])
        else:
            days = 30
        
        report = monitor.generate_monitoring_report(days=days)
        print(json.dumps(report, indent=2))
        
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
