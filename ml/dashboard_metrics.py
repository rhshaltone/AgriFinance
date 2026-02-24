"""
Dashboard Metrics Generator
Generates comprehensive metrics for ML model dashboard
"""

import json
import joblib
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import warnings
import os
warnings.filterwarnings('ignore')

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

class DashboardMetrics:
    def __init__(self, model_version='v2'):
        """Initialize dashboard metrics generator"""
        self.model_version = model_version
        
        try:
            with open(os.path.join(SCRIPT_DIR, f'model_metadata_{model_version}.json'), 'r') as f:
                self.metadata = json.load(f)
        except FileNotFoundError:
            self.metadata = {}
    
    def get_model_performance_metrics(self):
        """Get current model performance metrics"""
        metrics = self.metadata.get('metrics', {})
        
        return {
            'test_accuracy': {
                'mae': round(metrics.get('test_mae', 0), 2),
                'rmse': round(metrics.get('test_rmse', 0), 2),
                'r2': round(metrics.get('test_r2', 0), 3),
                'r2_percentage': round(metrics.get('test_r2', 0) * 100, 1)
            },
            'cv_metrics': {
                'mae': round(metrics.get('cv_mae', 0), 2),
                'std': round(metrics.get('cv_std', 0), 2)
            },
            'model_info': {
                'type': self.metadata.get('model_type', 'Unknown'),
                'version': self.metadata.get('version', 'Unknown'),
                'trained_at': self.metadata.get('trained_at', 'Unknown'),
                'features_count': self.metadata.get('features_count', 0),
                'training_samples': self.metadata.get('training_samples', 0)
            }
        }
    
    def get_prediction_statistics(self, days=30):
        """Get statistics from recent predictions"""
        log_file = os.path.join(SCRIPT_DIR, 'predictions_log.json')
        
        try:
            with open(log_file, 'r') as f:
                logs = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            return {
                'total_predictions': 0,
                'daily_average': 0,
                'risk_distribution': {'low': 0, 'medium': 0, 'high': 0},
                'score_distribution': {}
            }
        
        # Filter recent logs
        cutoff_date = datetime.now() - timedelta(days=days)
        recent_logs = [
            log for log in logs
            if datetime.fromisoformat(log['timestamp']) > cutoff_date
        ]
        
        if not recent_logs:
            return {
                'total_predictions': 0,
                'daily_average': 0,
                'risk_distribution': {'low': 0, 'medium': 0, 'high': 0},
                'score_distribution': {}
            }
        
        # Extract predictions
        predictions = [log['prediction'] for log in recent_logs]
        
        # Risk distribution
        risk_counts = {'low': 0, 'medium': 0, 'high': 0}
        for pred in predictions:
            if pred >= 75:
                risk_counts['low'] += 1
            elif pred >= 50:
                risk_counts['medium'] += 1
            else:
                risk_counts['high'] += 1
        
        # Score distribution (binned)
        score_bins = {
            '0-20': 0, '20-40': 0, '40-60': 0,
            '60-80': 0, '80-100': 0
        }
        for pred in predictions:
            if pred < 20:
                score_bins['0-20'] += 1
            elif pred < 40:
                score_bins['20-40'] += 1
            elif pred < 60:
                score_bins['40-60'] += 1
            elif pred < 80:
                score_bins['60-80'] += 1
            else:
                score_bins['80-100'] += 1
        
        return {
            'total_predictions': len(recent_logs),
            'daily_average': round(len(recent_logs) / days, 1),
            'period_days': days,
            'risk_distribution': risk_counts,
            'risk_percentages': {
                k: round((v / len(recent_logs)) * 100, 1)
                for k, v in risk_counts.items()
            },
            'score_distribution': score_bins,
            'avg_score': round(np.mean(predictions), 1),
            'median_score': round(np.median(predictions), 1)
        }
    
    def get_feature_importance(self):
        """Get feature importance from model"""
        try:
            with open(os.path.join(SCRIPT_DIR, 'model_features.json'), 'r') as f:
                features_data = json.load(f)
            
            importance_data = features_data.get('feature_importance', [])
            
            # Get top 10 features
            top_features = sorted(
                importance_data,
                key=lambda x: x.get('importance', 0),
                reverse=True
            )[:10]
            
            return {
                'top_features': [
                    {
                        'name': feat['feature'],
                        'importance': round(feat['importance'] * 100, 2)
                    }
                    for feat in top_features
                ]
            }
        except (FileNotFoundError, json.JSONDecodeError):
            return {'top_features': []}
    
    def get_time_series_metrics(self, days=30):
        """Get time-series metrics for charts"""
        log_file = os.path.join(SCRIPT_DIR, 'predictions_log.json')
        
        try:
            with open(log_file, 'r') as f:
                logs = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            return {'daily_metrics': []}
        
        # Filter recent logs
        cutoff_date = datetime.now() - timedelta(days=days)
        recent_logs = [
            log for log in logs
            if datetime.fromisoformat(log['timestamp']) > cutoff_date
        ]
        
        # Group by date
        daily_data = {}
        for log in recent_logs:
            date = datetime.fromisoformat(log['timestamp']).date().isoformat()
            if date not in daily_data:
                daily_data[date] = {
                    'predictions': [],
                    'count': 0
                }
            daily_data[date]['predictions'].append(log['prediction'])
            daily_data[date]['count'] += 1
        
        # Calculate daily metrics
        daily_metrics = []
        for date, data in sorted(daily_data.items()):
            predictions = data['predictions']
            daily_metrics.append({
                'date': date,
                'count': data['count'],
                'avg_score': round(np.mean(predictions), 1),
                'low_risk': sum(1 for p in predictions if p >= 75),
                'medium_risk': sum(1 for p in predictions if 50 <= p < 75),
                'high_risk': sum(1 for p in predictions if p < 50)
            })
        
        return {
            'daily_metrics': daily_metrics,
            'total_days': len(daily_metrics)
        }
    
    def get_model_health(self):
        """Get overall model health status"""
        # Load performance metrics
        metrics = self.metadata.get('metrics', {})
        r2_score = metrics.get('test_r2', 0)
        mae = metrics.get('test_mae', 999)
        
        # Determine health status
        if r2_score >= 0.85 and mae < 5:
            status = 'excellent'
            color = 'green'
            message = 'Model is performing excellently'
        elif r2_score >= 0.75 and mae < 7:
            status = 'good'
            color = 'blue'
            message = 'Model performance is good'
        elif r2_score >= 0.65 and mae < 10:
            status = 'fair'
            color = 'yellow'
            message = 'Model performance is acceptable'
        else:
            status = 'poor'
            color = 'red'
            message = 'Model needs retraining'
        
        # Check if model is stale (trained > 90 days ago)
        try:
            trained_date = datetime.fromisoformat(self.metadata.get('trained_at', datetime.now().isoformat()))
            days_old = (datetime.now() - trained_date).days
            is_stale = days_old > 90
        except:
            days_old = 0
            is_stale = False
        
        return {
            'status': status,
            'color': color,
            'message': message,
            'r2_score': round(r2_score, 3),
            'mae': round(mae, 2),
            'model_age_days': days_old,
            'is_stale': is_stale,
            'recommendation': 'Consider retraining' if is_stale or status == 'poor' else 'Model is current'
        }
    
    def generate_complete_dashboard(self, days=30):
        """Generate complete dashboard data"""
        return {
            'generated_at': datetime.now().isoformat(),
            'period_days': days,
            'model_health': self.get_model_health(),
            'performance_metrics': self.get_model_performance_metrics(),
            'prediction_statistics': self.get_prediction_statistics(days),
            'feature_importance': self.get_feature_importance(),
            'time_series': self.get_time_series_metrics(days)
        }

# CLI interface
if __name__ == '__main__':
    import sys
    
    try:
        dashboard = DashboardMetrics()
        
        days = int(sys.argv[1]) if len(sys.argv) > 1 else 30
        
        metrics = dashboard.generate_complete_dashboard(days)
        print(json.dumps(metrics, indent=2))
        
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
