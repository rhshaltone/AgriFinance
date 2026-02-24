"""
Farmer Segmentation using Clustering
Groups farmers into segments for targeted services
"""

import json
import joblib
import pandas as pd
import numpy as np
from sklearn.cluster import KMeans, DBSCAN
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
import warnings
import os
warnings.filterwarnings('ignore')

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))

class FarmerSegmentation:
    def __init__(self, n_clusters=5):
        """Initialize segmentation model"""
        self.n_clusters = n_clusters
        self.scaler = StandardScaler()
        self.pca = PCA(n_components=0.95)  # Keep 95% variance
        self.kmeans = None
        self.segment_profiles = {}
        
        with open(os.path.join(SCRIPT_DIR, 'features.json'), 'r') as f:
            self.features_meta = json.load(f)
    
    def train(self, data_file='training_data.csv'):
        """Train clustering model"""
        df = pd.read_csv(os.path.join(SCRIPT_DIR, data_file))
        
        # Select features for clustering
        clustering_features = [
            'farm_size', 'crop_diversity', 'average_yield',
            'repayment_rate', 'transaction_count', 'training_count',
            'advisory_compliance', 'account_age_months', 'credit_score'
        ]
        
        X = df[clustering_features]
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Apply PCA
        X_pca = self.pca.fit_transform(X_scaled)
        
        # Train KMeans
        self.kmeans = KMeans(n_clusters=self.n_clusters, random_state=42, n_init=10)
        clusters = self.kmeans.fit_predict(X_pca)
        
        # Analyze segments
        df['segment'] = clusters
        
        for i in range(self.n_clusters):
            segment_data = df[df['segment'] == i]
            
            self.segment_profiles[i] = {
                'name': self._name_segment(segment_data),
                'size': len(segment_data),
                'characteristics': {
                    'avg_credit_score': float(segment_data['credit_score'].mean()),
                    'avg_farm_size': float(segment_data['farm_size'].mean()),
                    'avg_repayment_rate': float(segment_data['repayment_rate'].mean()),
                    'avg_yield': float(segment_data['average_yield'].mean()),
                    'risk_level': self._determine_risk_level(segment_data['credit_score'].mean())
                },
                'recommendations': self._generate_segment_recommendations(segment_data)
            }
        
        # Save models
        joblib.dump(self.scaler, os.path.join(SCRIPT_DIR, 'clustering_scaler.pkl'))
        joblib.dump(self.pca, os.path.join(SCRIPT_DIR, 'clustering_pca.pkl'))
        joblib.dump(self.kmeans, os.path.join(SCRIPT_DIR, 'clustering_model.pkl'))
        
        with open(os.path.join(SCRIPT_DIR, 'segment_profiles.json'), 'w') as f:
            json.dump(self.segment_profiles, f, indent=2)
        
        return {
            'success': True,
            'n_clusters': self.n_clusters,
            'segments': self.segment_profiles
        }
    
    def predict_segment(self, farmer_data):
        """Predict segment for a farmer"""
        # Load models if not loaded
        if self.kmeans is None:
            self.scaler = joblib.load(os.path.join(SCRIPT_DIR, 'clustering_scaler.pkl'))
            self.pca = joblib.load(os.path.join(SCRIPT_DIR, 'clustering_pca.pkl'))
            self.kmeans = joblib.load(os.path.join(SCRIPT_DIR, 'clustering_model.pkl'))
            
            with open(os.path.join(SCRIPT_DIR, 'segment_profiles.json'), 'r') as f:
                self.segment_profiles = json.load(f)
        
        # Prepare features
        clustering_features = [
            'farm_size', 'crop_diversity', 'average_yield',
            'repayment_rate', 'transaction_count', 'training_count',
            'advisory_compliance', 'account_age_months', 'credit_score'
        ]
        
        features = [farmer_data.get(feat, 0) for feat in clustering_features]
        
        # Scale and transform
        features_scaled = self.scaler.transform([features])
        features_pca = self.pca.transform(features_scaled)
        
        # Predict segment
        segment = int(self.kmeans.predict(features_pca)[0])
        
        return {
            'success': True,
            'segment': segment,
            'profile': self.segment_profiles.get(str(segment), {})
        }
    
    def _name_segment(self, segment_data):
        """Generate descriptive name for segment"""
        avg_score = segment_data['credit_score'].mean()
        avg_size = segment_data['farm_size'].mean()
        avg_repayment = segment_data['repayment_rate'].mean()
        
        # Determine primary characteristic
        if avg_score >= 75 and avg_repayment >= 90:
            return "Premium Farmers"
        elif avg_score >= 60 and avg_size >= 5:
            return "Established Farmers"
        elif avg_score < 50:
            return "High-Risk Farmers"
        elif segment_data['account_age_months'].mean() < 12:
            return "New Farmers"
        else:
            return "Standard Farmers"
    
    def _determine_risk_level(self, avg_credit_score):
        """Determine risk level based on average credit score"""
        if avg_credit_score >= 75:
            return "low"
        elif avg_credit_score >= 50:
            return "medium"
        else:
            return "high"
    
    def _generate_segment_recommendations(self, segment_data):
        """Generate recommendations for segment"""
        recommendations = []
        
        avg_score = segment_data['credit_score'].mean()
        avg_training = segment_data['training_count'].mean()
        avg_compliance = segment_data['advisory_compliance'].mean()
        
        if avg_score >= 75:
            recommendations.append({
                'type': 'financial',
                'message': 'Eligible for premium loan products with lower interest rates'
            })
        
        if avg_training < 3:
            recommendations.append({
                'type': 'education',
                'message': 'Target for training and capacity building programs'
            })
        
        if avg_compliance < 70:
            recommendations.append({
                'type': 'support',
                'message': 'Requires more frequent advisory support'
            })
        
        return recommendations

# CLI interface
if __name__ == '__main__':
    import sys
    
    try:
        segmentation = FarmerSegmentation(n_clusters=5)
        
        if len(sys.argv) > 1 and sys.argv[1] == 'train':
            result = segmentation.train()
            print(json.dumps(result, indent=2))
        else:
            # Predict mode
            if len(sys.argv) < 2:
                print(json.dumps({'error': 'No farmer data provided'}), file=sys.stderr)
                sys.exit(1)
            
            farmer_data = json.loads(sys.argv[1])
            result = segmentation.predict_segment(farmer_data)
            print(json.dumps(result, indent=2))
            
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
