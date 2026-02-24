import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, Database, Settings, LogOut } from 'lucide-react';

function AdminPanel() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-purple-600 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition cursor-pointer">
            <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900">User Management</h3>
            <p className="text-sm text-gray-600 mt-2">Manage farmers, SACCOs, and agents</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition cursor-pointer">
            <Database className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900">Data Verification</h3>
            <p className="text-sm text-gray-600 mt-2">Review and verify farm data</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition cursor-pointer">
            <Settings className="w-12 h-12 text-purple-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900">System Settings</h3>
            <p className="text-sm text-gray-600 mt-2">Configure platform parameters</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminPanel;
