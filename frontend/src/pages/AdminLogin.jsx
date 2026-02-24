import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, ArrowLeft, Key } from 'lucide-react';

function AdminLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    adminKey: ''
  });
  const [showKeyField, setShowKeyField] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (showKeyField && !formData.adminKey) {
      alert('Please enter the admin access key');
      return;
    }
    
    // Navigate to admin dashboard
    navigate('/admin-dashboard');
  };

  return (
    <div 
      className="flex items-center justify-center p-4"
      style={{
        minHeight: '100vh',
        backgroundImage: `linear-gradient(135deg, rgba(51, 65, 85, 0.95), rgba(30, 41, 59, 0.95)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-md w-full">
        <button
          onClick={() => navigate('/login')}
          className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to role selection</span>
        </button>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-4 rounded-2xl inline-flex mb-4">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Admin Login
            </h2>
            <p className="text-gray-600">
              Secure access for system administrators
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Mail className="w-4 h-4 inline mr-2" />
                Admin Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-600 focus:border-transparent"
                placeholder="admin@agrifinance.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Lock className="w-4 h-4 inline mr-2" />
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-600 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>

            {/* Admin Key Toggle */}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showKeyField}
                  onChange={(e) => setShowKeyField(e.target.checked)}
                  className="w-4 h-4 text-slate-600 border-gray-300 rounded focus:ring-slate-500"
                />
                <span className="ml-2 text-sm text-gray-700">Use admin access key</span>
              </label>
            </div>

            {showKeyField && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Key className="w-4 h-4 inline mr-2" />
                  Admin Access Key
                </label>
                <input
                  type="password"
                  name="adminKey"
                  value={formData.adminKey}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-600 focus:border-transparent"
                  placeholder="Enter admin key"
                  required={showKeyField}
                />
                <p className="mt-2 text-xs text-gray-500">
                  Required for first-time access or elevated privileges
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-slate-700 to-slate-900 text-white py-3 rounded-lg font-semibold hover:from-slate-800 hover:to-slate-950 transition shadow-lg"
            >
              Sign In as Admin
            </button>

            {/* Security Notice */}
            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Shield className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-semibold mb-1">Security Notice</p>
                  <p className="text-xs">
                    All admin login attempts are logged and monitored. 
                    Unauthorized access attempts will be reported.
                  </p>
                </div>
              </div>
            </div>

            {/* Support Link */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate('/admin-access')}
                className="text-sm text-slate-600 hover:text-slate-900 transition"
              >
                Need admin access? Contact support
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
