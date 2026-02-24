"""
Model Registry and Versioning System
Manages multiple model versions and deployment
"""

import json
import joblib
import shutil
from datetime import datetime
from pathlib import Path
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REGISTRY_FILE = os.path.join(SCRIPT_DIR, 'model_registry.json')

class ModelRegistry:
    def __init__(self):
        """Initialize model registry"""
        self.load_registry()
    
    def load_registry(self):
        """Load registry from file"""
        try:
            with open(REGISTRY_FILE, 'r') as f:
                self.registry = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            self.registry = {
                'models': {},
                'active_version': None,
                'last_updated': None
            }
    
    def save_registry(self):
        """Save registry to file"""
        self.registry['last_updated'] = datetime.now().isoformat()
        with open(REGISTRY_FILE, 'w') as f:
            json.dump(self.registry, f, indent=2)
    
    def register_model(self, version, metadata, model_files):
        """
        Register a new model version
        
        Args:
            version: Version string (e.g., 'v2.1')
            metadata: Dict with model metadata
            model_files: List of model file paths
        """
        # Create version directory
        version_dir = os.path.join(SCRIPT_DIR, 'versions', version)
        Path(version_dir).mkdir(parents=True, exist_ok=True)
        
        # Copy model files to version directory
        for file_path in model_files:
            if os.path.exists(file_path):
                filename = os.path.basename(file_path)
                shutil.copy2(file_path, os.path.join(version_dir, filename))
        
        # Register in registry
        self.registry['models'][version] = {
            'registered_at': datetime.now().isoformat(),
            'metadata': metadata,
            'files': [os.path.basename(f) for f in model_files],
            'directory': version_dir,
            'status': 'registered'
        }
        
        # Set as active if first model
        if self.registry['active_version'] is None:
            self.set_active_version(version)
        
        self.save_registry()
        
        return {
            'success': True,
            'version': version,
            'message': f'Model {version} registered successfully'
        }
    
    def set_active_version(self, version):
        """Set a version as the active production model"""
        if version not in self.registry['models']:
            return {
                'success': False,
                'error': f'Version {version} not found in registry'
            }
        
        # Update previous active version status
        if self.registry['active_version']:
            prev_version = self.registry['active_version']
            self.registry['models'][prev_version]['status'] = 'inactive'
        
        # Set new active version
        self.registry['active_version'] = version
        self.registry['models'][version]['status'] = 'active'
        self.registry['models'][version]['activated_at'] = datetime.now().isoformat()
        
        self.save_registry()
        
        return {
            'success': True,
            'active_version': version,
            'message': f'Model {version} is now active'
        }
    
    def get_active_model(self):
        """Get the currently active model version"""
        active_version = self.registry['active_version']
        
        if not active_version:
            return {
                'success': False,
                'error': 'No active model version'
            }
        
        model_info = self.registry['models'][active_version]
        
        return {
            'success': True,
            'version': active_version,
            'model_info': model_info
        }
    
    def list_models(self):
        """List all registered models"""
        models = []
        
        for version, info in self.registry['models'].items():
            models.append({
                'version': version,
                'registered_at': info['registered_at'],
                'status': info['status'],
                'is_active': version == self.registry['active_version'],
                'metadata': info.get('metadata', {})
            })
        
        # Sort by registration date
        models.sort(key=lambda x: x['registered_at'], reverse=True)
        
        return {
            'success': True,
            'total_models': len(models),
            'active_version': self.registry['active_version'],
            'models': models
        }
    
    def compare_models(self, version1, version2):
        """Compare two model versions"""
        if version1 not in self.registry['models']:
            return {'success': False, 'error': f'Version {version1} not found'}
        if version2 not in self.registry['models']:
            return {'success': False, 'error': f'Version {version2} not found'}
        
        model1 = self.registry['models'][version1]
        model2 = self.registry['models'][version2]
        
        # Compare metrics
        metrics1 = model1.get('metadata', {}).get('metrics', {})
        metrics2 = model2.get('metadata', {}).get('metrics', {})
        
        comparison = {
            'version1': {
                'version': version1,
                'metrics': metrics1,
                'registered_at': model1['registered_at']
            },
            'version2': {
                'version': version2,
                'metrics': metrics2,
                'registered_at': model2['registered_at']
            },
            'improvements': {}
        }
        
        # Calculate improvements
        for metric in ['test_mae', 'test_r2']:
            if metric in metrics1 and metric in metrics2:
                if metric == 'test_mae':  # Lower is better
                    improvement = ((metrics1[metric] - metrics2[metric]) / metrics1[metric]) * 100
                else:  # Higher is better (R²)
                    improvement = ((metrics2[metric] - metrics1[metric]) / metrics1[metric]) * 100
                
                comparison['improvements'][metric] = {
                    'percent': round(improvement, 2),
                    'better_version': version2 if improvement > 0 else version1
                }
        
        return {
            'success': True,
            'comparison': comparison
        }
    
    def rollback_to_version(self, version):
        """Rollback to a previous model version"""
        if version not in self.registry['models']:
            return {
                'success': False,
                'error': f'Version {version} not found in registry'
            }
        
        current_active = self.registry['active_version']
        
        # Set the specified version as active
        result = self.set_active_version(version)
        
        if result['success']:
            result['message'] = f'Rolled back from {current_active} to {version}'
            result['previous_version'] = current_active
        
        return result
    
    def delete_version(self, version):
        """Delete a model version (cannot delete active version)"""
        if version not in self.registry['models']:
            return {
                'success': False,
                'error': f'Version {version} not found'
            }
        
        if version == self.registry['active_version']:
            return {
                'success': False,
                'error': 'Cannot delete active version. Set a different version as active first.'
            }
        
        # Delete version directory
        version_dir = self.registry['models'][version]['directory']
        if os.path.exists(version_dir):
            shutil.rmtree(version_dir)
        
        # Remove from registry
        del self.registry['models'][version]
        self.save_registry()
        
        return {
            'success': True,
            'message': f'Version {version} deleted successfully'
        }

# CLI interface
if __name__ == '__main__':
    import sys
    
    try:
        registry = ModelRegistry()
        
        if len(sys.argv) < 2:
            # Default: list all models
            result = registry.list_models()
        else:
            command = sys.argv[1]
            
            if command == 'list':
                result = registry.list_models()
            
            elif command == 'active':
                result = registry.get_active_model()
            
            elif command == 'set-active' and len(sys.argv) > 2:
                version = sys.argv[2]
                result = registry.set_active_version(version)
            
            elif command == 'compare' and len(sys.argv) > 3:
                version1 = sys.argv[2]
                version2 = sys.argv[3]
                result = registry.compare_models(version1, version2)
            
            elif command == 'rollback' and len(sys.argv) > 2:
                version = sys.argv[2]
                result = registry.rollback_to_version(version)
            
            elif command == 'delete' and len(sys.argv) > 2:
                version = sys.argv[2]
                result = registry.delete_version(version)
            
            else:
                result = {
                    'error': 'Invalid command',
                    'usage': 'python model_registry.py [list|active|set-active <version>|compare <v1> <v2>|rollback <version>|delete <version>]'
                }
        
        print(json.dumps(result, indent=2))
        
    except Exception as e:
        print(json.dumps({'error': str(e)}), file=sys.stderr)
        sys.exit(1)
